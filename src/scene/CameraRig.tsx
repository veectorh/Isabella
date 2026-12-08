import { ComponentRef, useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import {
  CAMERA_PRESETS,
  EXPLODED_OVERVIEW_CAMERA,
  getFloorById,
  getRoomById,
} from '../data/architecture';
import { useResidenceStore } from '../store/useResidenceStore';

const TMP_POS = new THREE.Vector3();
const TMP_TARGET = new THREE.Vector3();
const TMP_MAT = new THREE.Matrix4();
const TMP_QUAT = new THREE.Quaternion();
const TMP_EULER = new THREE.Euler(0, 0, 0, 'YXZ');
const UP_VEC = new THREE.Vector3(0, 1, 0);

function lerpAngle(current: number, target: number, alpha: number): number {
  let diff = ((target - current + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return current + diff * alpha;
}

export function CameraRig() {
  const orbitRef = useRef<ComponentRef<typeof OrbitControls>>(null);
  const { camera, gl } = useThree();

  const stage = useResidenceStore((s) => s.stage);
  const cameraPreset = useResidenceStore((s) => s.cameraPreset);
  const selectedFloorId = useResidenceStore((s) => s.selectedFloorId);
  const activeRoomId = useResidenceStore((s) => s.activeRoomId);
  const transitionId = useResidenceStore((s) => s.transitionId);
  const setCustomCamera = useResidenceStore((s) => s.setCustomCamera);

  // Orbit glide state
  const isGlidingRef = useRef(true);
  const desiredPosRef = useRef(new THREE.Vector3(...CAMERA_PRESETS[0].pos));
  const desiredTargetRef = useRef(new THREE.Vector3(...CAMERA_PRESETS[0].target));

  // POV 360 drag-to-look state
  const povPosRef = useRef(new THREE.Vector3());
  const targetYawRef = useRef(0);
  const targetPitchRef = useRef(0);
  const currentYawRef = useRef(0);
  const currentPitchRef = useRef(0);
  const isDraggingPovRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  // Sync destination whenever stage / preset / floor / room / transitionId updates
  useEffect(() => {
    if (stage === 'exterior') {
      if (cameraPreset === 'custom') return;
      const preset =
        CAMERA_PRESETS.find((p) => p.id === cameraPreset) ?? CAMERA_PRESETS[0];
      desiredPosRef.current.set(...preset.pos);
      desiredTargetRef.current.set(...preset.target);
      isGlidingRef.current = true;
    } else if (stage === 'exploded') {
      if (selectedFloorId) {
        const floor = getFloorById(selectedFloorId);
        desiredPosRef.current.set(...floor.focusCam.pos);
        desiredTargetRef.current.set(...floor.focusCam.target);
      } else {
        desiredPosRef.current.set(...EXPLODED_OVERVIEW_CAMERA.pos);
        desiredTargetRef.current.set(...EXPLODED_OVERVIEW_CAMERA.target);
      }
      isGlidingRef.current = true;
    } else if (stage === 'pov' && activeRoomId) {
      const room = getRoomById(activeRoomId);
      povPosRef.current.set(...room.povPos);

      TMP_POS.set(...room.povPos);
      TMP_TARGET.set(...room.povLookAt);
      TMP_MAT.lookAt(TMP_POS, TMP_TARGET, UP_VEC);
      TMP_QUAT.setFromRotationMatrix(TMP_MAT);
      TMP_EULER.setFromQuaternion(TMP_QUAT, 'YXZ');

      // Seed current angles smoothly from active camera orientation
      const camEuler = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
      currentYawRef.current = camEuler.y;
      currentPitchRef.current = THREE.MathUtils.clamp(camEuler.x, -0.85, 0.92);

      targetYawRef.current = TMP_EULER.y;
      targetPitchRef.current = THREE.MathUtils.clamp(TMP_EULER.x, -0.85, 0.92);
      isGlidingRef.current = false;
    }
  }, [stage, cameraPreset, selectedFloorId, activeRoomId, transitionId, camera]);

  // Attach silky pointer/touch drag-to-look listeners only during Stage 3 POV
  useEffect(() => {
    if (stage !== 'pov') return;
    const dom = gl.domElement;
    dom.style.cursor = 'grab';

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      isDraggingPovRef.current = true;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };
      dom.style.cursor = 'grabbing';
      dom.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDraggingPovRef.current) return;
      const dx = e.clientX - lastPointerRef.current.x;
      const dy = e.clientY - lastPointerRef.current.y;
      lastPointerRef.current = { x: e.clientX, y: e.clientY };

      targetYawRef.current += dx * 0.0042;
      targetPitchRef.current = THREE.MathUtils.clamp(
        targetPitchRef.current + dy * 0.0036,
        -0.82,
        0.92
      );
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDraggingPovRef.current) return;
      isDraggingPovRef.current = false;
      dom.style.cursor = 'grab';
      if (dom.hasPointerCapture(e.pointerId)) {
        dom.releasePointerCapture(e.pointerId);
      }
    };

    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointercancel', onPointerUp);

    return () => {
      dom.style.cursor = 'auto';
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointercancel', onPointerUp);
    };
  }, [stage, gl]);

  useFrame((_, delta) => {
    const persp = camera as THREE.PerspectiveCamera;
    const targetFov = stage === 'pov' ? 58 : 38;
    if (Math.abs(persp.fov - targetFov) > 0.05) {
      persp.fov = THREE.MathUtils.damp(persp.fov, targetFov, 5.5, delta);
      persp.updateProjectionMatrix();
    }

    if (stage === 'pov') {
      const posAlpha = 1 - Math.exp(-5.0 * delta);
      const lookAlpha = 1 - Math.exp(-8.5 * delta);

      camera.position.lerp(povPosRef.current, posAlpha);
      currentYawRef.current = lerpAngle(
        currentYawRef.current,
        targetYawRef.current,
        lookAlpha
      );
      currentPitchRef.current = THREE.MathUtils.lerp(
        currentPitchRef.current,
        targetPitchRef.current,
        lookAlpha
      );

      camera.rotation.order = 'YXZ';
      camera.rotation.set(currentPitchRef.current, currentYawRef.current, 0);
      return;
    }

    // Orbit glide mode (Stages 1 & 2)
    const controls = orbitRef.current;
    if (!controls || !isGlidingRef.current) return;

    const glideAlpha = 1 - Math.exp(-4.8 * delta);
    camera.position.lerp(desiredPosRef.current, glideAlpha);
    controls.target.lerp(desiredTargetRef.current, glideAlpha);
    controls.update();

    if (
      camera.position.distanceTo(desiredPosRef.current) < 0.04 &&
      controls.target.distanceTo(desiredTargetRef.current) < 0.04
    ) {
      camera.position.copy(desiredPosRef.current);
      controls.target.copy(desiredTargetRef.current);
      controls.update();
      isGlidingRef.current = false;
    }
  });

  if (stage === 'pov') {
    return null;
  }

  return (
    <OrbitControls
      ref={orbitRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      minPolarAngle={0.14}
      maxPolarAngle={Math.PI / 2 - 0.03}
      minDistance={6.5}
      maxDistance={34}
      panSpeed={0.75}
      rotateSpeed={0.72}
      onStart={() => {
        isGlidingRef.current = false;
        if (useResidenceStore.getState().stage === 'exterior') {
          setCustomCamera();
        }
      }}
    />
  );
}

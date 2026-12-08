import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getCedarWoodTexture } from '../materials/textures';

interface FlutedTimberSpanProps {
  position?: [number, number, number];
  width: number;
  height: number;
  slatWidth?: number;
  slatDepth?: number;
  pitch?: number;
  orientation?: 'front' | 'side-left' | 'side-right';
  castShadow?: boolean;
  receiveShadow?: boolean;
}

/**
 * Renders crisp 3D vertical fluted cedar slats using InstancedMesh
 * with subtle per-slat natural timber warmth variation.
 */
export function FlutedTimberSpan({
  position = [0, 0, 0],
  width,
  height,
  slatWidth = 0.052,
  slatDepth = 0.068,
  pitch = 0.074,
  orientation = 'front',
  castShadow = true,
  receiveShadow = true,
}: FlutedTimberSpanProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const cedarMap = useMemo(() => getCedarWoodTexture(), []);
  const count = Math.max(1, Math.floor(width / pitch));

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const start = -((count - 1) * pitch) / 2;

    for (let i = 0; i < count; i++) {
      const offset = start + i * pitch;
      if (orientation === 'front') {
        dummy.position.set(offset, 0, 0);
        dummy.rotation.set(0, 0, 0);
      } else if (orientation === 'side-left') {
        dummy.position.set(0, 0, offset);
        dummy.rotation.set(0, Math.PI / 2, 0);
      } else {
        dummy.position.set(0, 0, offset);
        dummy.rotation.set(0, -Math.PI / 2, 0);
      }
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      // Subtle deterministic wood plank tonal variance
      const v = Math.sin(i * 17.3) * 0.06;
      color.setRGB(0.86 + v, 0.72 + v * 0.85, 0.56 + v * 0.65);
      mesh.setColorAt(i, color);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [count, pitch, orientation]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, count]}
      position={position}
      castShadow={castShadow}
      receiveShadow={receiveShadow}
    >
      <boxGeometry args={[slatWidth, height, slatDepth]} />
      <meshStandardMaterial
        map={cedarMap}
        roughness={0.62}
        metalness={0.04}
      />
    </instancedMesh>
  );
}

interface FlutedTimberCurveProps {
  /** Center of the quarter-cylinder corner at bottom/mid height */
  position: [number, number, number];
  height: number;
  radius?: number;
  slatCount?: number;
  /** Starting angle in radians around Y (0 = +Z front-right quadrant) */
  startAngle?: number;
  arcAngle?: number;
}

/**
 * Curved 90-degree vertical fluted timber corner wrap matching the iconic
 * rounded right edge of the projecting modern volume in the reference image.
 */
export function FlutedTimberCurve({
  position,
  height,
  radius = 0.25,
  slatCount = 9,
  startAngle = 0,
  arcAngle = Math.PI / 2,
}: FlutedTimberCurveProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const cedarMap = useMemo(() => getCedarWoodTexture(), []);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();

    for (let i = 0; i < slatCount; i++) {
      const t = slatCount > 1 ? i / (slatCount - 1) : 0;
      const theta = startAngle + t * arcAngle;
      const x = Math.sin(theta) * radius;
      const z = Math.cos(theta) * radius;
      dummy.position.set(x, 0, z);
      dummy.rotation.set(0, theta, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      const v = Math.cos(i * 11.7) * 0.05;
      color.setRGB(0.86 + v, 0.72 + v * 0.85, 0.56 + v * 0.65);
      mesh.setColorAt(i, color);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [slatCount, radius, startAngle, arcAngle]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, slatCount]}
      position={position}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[0.048, height, 0.062]} />
      <meshStandardMaterial map={cedarMap} roughness={0.62} metalness={0.04} />
    </instancedMesh>
  );
}

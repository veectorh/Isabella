import { ReactNode, useMemo, useRef } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  BUILDING_DEPTH,
  BUILDING_WIDTH,
  FLOORS,
  FloorId,
  getFloorById,
} from '../../data/architecture';
import { useResidenceStore } from '../../store/useResidenceStore';

export interface FloorRenderContext {
  isCutawayOpen: boolean;
  isFrontCutaway: boolean;
  isHovered: boolean;
  isFocused: boolean;
  isAssembled: boolean;
  interiorGlow: number;
}

interface FloorAssemblyProps {
  floorId: FloorId;
  children: (ctx: FloorRenderContext) => ReactNode;
}

const FLOOR_INDEX: Record<FloorId, number> = {
  ground: 0,
  first: 1,
  second: 2,
  roof: 3,
};

export function FloorAssembly({ floorId, children }: FloorAssemblyProps) {
  const floor = useMemo(() => getFloorById(floorId), [floorId]);
  const groupRef = useRef<THREE.Group>(null);

  const stage = useResidenceStore((s) => s.stage);
  const hoveredFloorId = useResidenceStore((s) => s.hoveredFloorId);
  const selectedFloorId = useResidenceStore((s) => s.selectedFloorId);
  const setHoveredFloor = useResidenceStore((s) => s.setHoveredFloor);
  const enterExploded = useResidenceStore((s) => s.enterExploded);
  const focusFloor = useResidenceStore((s) => s.focusFloor);

  const isHovered = stage === 'exterior' && hoveredFloorId === floorId;
  const isFocused = stage === 'exploded' && selectedFloorId === floorId;
  const isAssembled = stage === 'exterior' || stage === 'pov';
  const isCutawayOpen = stage === 'exploded';
  const isFrontCutaway = stage === 'exploded' && selectedFloorId === floorId;

  // Target vertical offset calculation
  const myIndex = FLOOR_INDEX[floorId];
  const selectedIndex = selectedFloorId ? FLOOR_INDEX[selectedFloorId] : -1;

  let targetY = floor.baseY;
  let shouldHide = false;
  if (stage === 'exploded') {
    if (!selectedFloorId) {
      targetY = floor.baseY + floor.explodeY;
    } else if (myIndex === selectedIndex) {
      targetY = floor.baseY + floor.explodeY;
    } else if (myIndex > selectedIndex) {
      targetY = floor.baseY + floor.explodeY + 11.5;
      shouldHide = true;
    } else {
      targetY = floor.baseY + floor.explodeY - 1.35;
    }
  }

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;
    group.position.y = THREE.MathUtils.damp(group.position.y, targetY, 5.5, delta);
    if (shouldHide) {
      group.visible = Math.abs(group.position.y - targetY) > 1.8;
    } else {
      group.visible = true;
    }
  });

  // Outer hover/click hitboxes only active in Exterior or Exploded Overview (never block POV or Room pins!)
  const hitboxActive =
    stage === 'exterior' || (stage === 'exploded' && selectedFloorId === null);

  const handlePointerOver = (e: ThreeEvent<PointerEvent>) => {
    if (!hitboxActive) return;
    e.stopPropagation();
    setHoveredFloor(floorId);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e: ThreeEvent<PointerEvent>) => {
    if (!hitboxActive) return;
    e.stopPropagation();
    if (useResidenceStore.getState().hoveredFloorId === floorId) {
      setHoveredFloor(null);
    }
    document.body.style.cursor = 'auto';
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    if (!hitboxActive) return;
    // Ignore pointerup after drag-to-orbit gestures
    if (e.delta > 5) return;
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    if (stage === 'exterior') {
      enterExploded(floorId);
    } else {
      focusFloor(floorId);
    }
  };

  const interiorGlow = isHovered ? 2.4 : stage === 'pov' ? 1.85 : 1.15;
  const showHighlightOutline =
    (stage === 'exterior' && hoveredFloorId === floorId) ||
    (stage === 'exploded' && !selectedFloorId && hoveredFloorId === floorId);

  return (
    <group ref={groupRef} position={[0, floor.baseY, 0]}>
      {children({
        isCutawayOpen,
        isFrontCutaway,
        isHovered,
        isFocused,
        isAssembled,
        interiorGlow,
      })}

      {/* Subtle architectural perimeter highlight on floor hover */}
      {showHighlightOutline && (
        <lineSegments position={[0, floor.height / 2, 0.1]}>
          <edgesGeometry
            args={[
              new THREE.BoxGeometry(
                BUILDING_WIDTH + 0.14,
                floor.height + 0.04,
                BUILDING_DEPTH + 0.42
              ),
            ]}
          />
          <lineBasicMaterial color="#B8864B" transparent opacity={0.85} />
        </lineSegments>
      )}

      {/* Invisible click/hover proxy strictly disabled during focused cutaway or POV */}
      {hitboxActive && (
        <mesh
          position={[0, floor.height / 2, 0.1]}
          onPointerOver={handlePointerOver}
          onPointerOut={handlePointerOut}
          onClick={handleClick}
        >
          <boxGeometry
            args={[BUILDING_WIDTH + 0.08, floor.height, BUILDING_DEPTH + 0.35]}
          />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      )}
    </group>
  );
}

export { FLOORS };

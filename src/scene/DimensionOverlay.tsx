import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { FLOORS, FloorId, FloorSpec } from '../data/architecture';
import { useResidenceStore } from '../store/useResidenceStore';

const FLOOR_INDEX: Record<FloorId, number> = {
  ground: 0,
  first: 1,
  second: 2,
  roof: 3,
};

function ElevationDatum({ floor }: { floor: FloorSpec }) {
  const groupRef = useRef<THREE.Group>(null);
  const stage = useResidenceStore((s) => s.stage);
  const selectedFloorId = useResidenceStore((s) => s.selectedFloorId);

  const myIndex = FLOOR_INDEX[floor.id];
  const selectedIndex = selectedFloorId ? FLOOR_INDEX[selectedFloorId] : -1;

  let targetY = floor.baseY;
  let visible = true;
  if (stage === 'exploded') {
    if (!selectedFloorId) {
      targetY = floor.baseY + floor.explodeY;
    } else if (myIndex === selectedIndex) {
      targetY = floor.baseY + floor.explodeY;
    } else if (myIndex > selectedIndex) {
      targetY = floor.baseY + floor.explodeY + 11.5;
      visible = false;
    } else {
      targetY = floor.baseY + floor.explodeY - 1.35;
    }
  }

  useFrame((_, delta) => {
    const g = groupRef.current;
    if (!g) return;
    g.position.y = THREE.MathUtils.damp(g.position.y, targetY, 5.5, delta);
  });

  if (!visible) return null;

  return (
    <group ref={groupRef} position={[0, floor.baseY, 0]}>
      <Line
        points={[
          [3.95, 0.05, 0.4],
          [4.95, 0.05, 0.4],
        ]}
        color="#2A2824"
        lineWidth={0.8}
        transparent
        opacity={0.42}
      />
      <Line
        points={[
          [4.88, -0.05, 0.4],
          [5.02, 0.15, 0.4],
        ]}
        color="#2A2824"
        lineWidth={0.9}
        transparent
        opacity={0.55}
      />
      <Html position={[5.15, 0.05, 0.4]} center={false} style={{ pointerEvents: 'none' }}>
        <div className="whitespace-nowrap -translate-y-1/2 font-mono-tech text-[10px] tracking-wider text-[#4A463F]">
          <span className="font-medium text-[#1C1B19]">{floor.elevation}</span>
          <span className="mx-1.5 opacity-40">·</span>
          <span className="uppercase opacity-75">{floor.title}</span>
        </div>
      </Html>
    </group>
  );
}

export function DimensionOverlay() {
  const showDimensions = useResidenceStore((s) => s.showDimensions);
  const stage = useResidenceStore((s) => s.stage);
  const cameraPreset = useResidenceStore((s) => s.cameraPreset);

  if (!showDimensions || stage === 'pov') return null;

  return (
    <group>
      {/* Dynamic floor elevation datums tracking exploded height */}
      {FLOORS.map((floor) => (
        <ElevationDatum key={floor.id} floor={floor} />
      ))}

      {/* Street-level width dimensions & architectural sketch leaders in Stage 1 (hidden on Rear view) */}
      {stage === 'exterior' && cameraPreset !== 'rear' && (
        <group>
          {/* Overall width datum line in front of sidewalk */}
          <Line
            points={[
              [-3.8, 0.05, 6.25],
              [3.8, 0.05, 6.25],
            ]}
            color="#2A2824"
            lineWidth={0.85}
            transparent
            opacity={0.45}
          />
          <Line
            points={[
              [-3.8, 0.05, 5.85],
              [-3.8, 0.05, 6.45],
            ]}
            color="#2A2824"
            lineWidth={0.85}
            transparent
            opacity={0.45}
          />
          <Line
            points={[
              [-0.4, 0.05, 5.85],
              [-0.4, 0.05, 6.45],
            ]}
            color="#2A2824"
            lineWidth={0.85}
            transparent
            opacity={0.45}
          />
          <Line
            points={[
              [3.8, 0.05, 5.85],
              [3.8, 0.05, 6.45],
            ]}
            color="#2A2824"
            lineWidth={0.85}
            transparent
            opacity={0.45}
          />

          <Html position={[-2.1, 0.05, 6.55]} center style={{ pointerEvents: 'none' }}>
            <div className="font-mono-tech text-[10px] tracking-wider text-[#555048] whitespace-nowrap">
              3.40 m TIMBER BAY
            </div>
          </Html>
          <Html position={[1.7, 0.05, 6.55]} center style={{ pointerEvents: 'none' }}>
            <div className="font-mono-tech text-[10px] tracking-wider text-[#555048] whitespace-nowrap">
              4.20 m BRICK WING
            </div>
          </Html>

          {/* Left architectural material leader: Fluted Cedar (positioned safely below TopBar) */}
          <Line
            points={[
              [-3.7, 8.2, 5.25],
              [-4.55, 8.2, 5.25],
            ]}
            color="#2A2824"
            lineWidth={0.8}
            transparent
            opacity={0.45}
          />
          <Html position={[-4.68, 8.2, 5.25]} center={false} style={{ pointerEvents: 'none' }}>
            <div className="-translate-x-full -translate-y-1/2 pr-1.5 text-right font-mono-tech text-[10px] tracking-wider text-[#4A463F] whitespace-nowrap">
              FLUTED CEDAR WRAP
            </div>
          </Html>

          {/* Left architectural material leader: Double-height Glazing */}
          <Line
            points={[
              [-3.45, 5.2, 5.1],
              [-4.55, 5.2, 5.1],
            ]}
            color="#2A2824"
            lineWidth={0.8}
            transparent
            opacity={0.45}
          />
          <Html position={[-4.68, 5.2, 5.1]} center={false} style={{ pointerEvents: 'none' }}>
            <div className="-translate-x-full -translate-y-1/2 pr-1.5 text-right font-mono-tech text-[10px] tracking-wider text-[#4A463F] whitespace-nowrap">
              6.9 m ATRIUM GLAZING
            </div>
          </Html>
        </group>
      )}
    </group>
  );
}

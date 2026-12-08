import { useMemo } from 'react';
import { Line } from '@react-three/drei';
import { getCobbleSidewalkTexture } from './materials/textures';
import { useResidenceStore } from '../store/useResidenceStore';

const ALIGNMENT_CORNERS: [number, number][] = [
  [-3.8, 5.0],
  [3.8, 5.0],
  [-3.8, -5.0],
  [3.8, -5.0],
];

export function SitePlinth() {
  const cobbleMap = useMemo(() => getCobbleSidewalkTexture(5.2, 2.2), []);
  const stage = useResidenceStore((s) => s.stage);

  return (
    <group>
      {/* Seamless studio floor plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial color="#E5E1D9" roughness={0.95} />
      </mesh>

      {/* Architectural footprint plinth */}
      <mesh position={[0, -0.015, 0.1]} receiveShadow>
        <boxGeometry args={[8.8, 0.03, 11.4]} />
        <meshStandardMaterial color="#DBD7CE" roughness={0.86} />
      </mesh>

      {/* Textured cobblestone street sidewalk apron matching reference image */}
      <mesh position={[0, 0.015, 6.75]} receiveShadow>
        <boxGeometry args={[9.2, 0.045, 3.45]} />
        <meshStandardMaterial map={cobbleMap} roughness={0.84} />
      </mesh>
      {/* Clean granite kerb edge */}
      <mesh position={[0, 0.022, 8.5]} receiveShadow>
        <boxGeometry args={[9.2, 0.06, 0.14]} />
        <meshStandardMaterial color="#C8C3B9" roughness={0.76} />
      </mesh>

      {/* Hairline architectural ground registration grid */}
      <Line
        points={[
          [-8.5, 0.005, 5.0],
          [8.5, 0.005, 5.0],
        ]}
        color="#1C1B19"
        lineWidth={0.75}
        transparent
        opacity={0.16}
      />
      <Line
        points={[
          [-3.8, 0.005, -7.5],
          [-3.8, 0.005, 9.2],
        ]}
        color="#1C1B19"
        lineWidth={0.75}
        transparent
        opacity={0.14}
      />
      <Line
        points={[
          [3.8, 0.005, -7.5],
          [3.8, 0.005, 9.2],
        ]}
        color="#1C1B19"
        lineWidth={0.75}
        transparent
        opacity={0.14}
      />

      {/* Exploded Stage: vertical dashed alignment rails connecting the 4 separated floors */}
      {stage === 'exploded' &&
        ALIGNMENT_CORNERS.map(([cx, cz], idx) => (
          <Line
            key={idx}
            points={[
              [cx, 0, cz],
              [cx, 20.6, cz],
            ]}
            color="#1C1B19"
            lineWidth={0.85}
            dashed
            dashSize={0.22}
            gapSize={0.18}
            transparent
            opacity={0.22}
          />
        ))}
    </group>
  );
}

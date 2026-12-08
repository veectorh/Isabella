import { useMemo } from 'react';
import { FloorAssembly } from './FloorAssembly';
import { PALETTE, getCedarWoodTexture, getPaintedBrickMaps, getTeakDeckTexture } from '../materials/textures';

export function RooftopTerrace() {
  const teakDeck = useMemo(() => getTeakDeckTexture(4.5, 4.5), []);
  const cedarMap = useMemo(() => getCedarWoodTexture(), []);
  const brickMaps = useMemo(() => getPaintedBrickMaps(2.4, 0.3), []);

  return (
    <FloorAssembly floorId="roof">
      {({ isFrontCutaway, interiorGlow }) => (
        <group>
          {/* ================= ROOF SLAB & TEAK DECKING ================= */}
          <mesh position={[0, 0.08, 0]} receiveShadow castShadow>
            <boxGeometry args={[7.56, 0.16, 9.96]} />
            <meshStandardMaterial color="#D4D0C7" roughness={0.82} />
          </mesh>
          <mesh position={[0, 0.17, 0]} receiveShadow>
            <boxGeometry args={[7.15, 0.03, 9.45]} />
            <meshStandardMaterial map={teakDeck} roughness={0.62} />
          </mesh>

          {/* ================= PERIMETER PARAPETS & RECESSED GLASS WIND-GUARD ================= */}
          {!isFrontCutaway && (
            <group>
              {/* Front recessed frameless glass wind-guard */}
              <mesh position={[0, 0.62, 4.55]}>
                <boxGeometry args={[7.1, 0.85, 0.035]} />
                <meshPhysicalMaterial
                  color="#DCE5E8"
                  transparent
                  opacity={0.28}
                  roughness={0.05}
                  reflectivity={0.88}
                />
              </mesh>
              {/* Low front parapet stone coping */}
              <mesh position={[1.7, 0.25, 4.86]} castShadow>
                <boxGeometry args={[4.15, 0.34, 0.24]} />
                <meshStandardMaterial color={PALETTE.stoneTrim} roughness={0.74} />
              </mesh>
              <mesh position={[-2.1, 0.24, 4.9]} castShadow>
                <boxGeometry args={[3.36, 0.32, 0.28]} />
                <meshStandardMaterial map={cedarMap} roughness={0.64} />
              </mesh>
            </group>
          )}

          {/* Side & Rear Brick Parapets */}
          <mesh position={[-3.7, 0.45, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.18, 0.74, 9.92]} />
            <meshStandardMaterial
              map={brickMaps.map}
              bumpMap={brickMaps.bumpMap}
              bumpScale={0.012}
              roughness={0.84}
            />
          </mesh>
          <mesh position={[3.7, 0.45, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.18, 0.74, 9.92]} />
            <meshStandardMaterial
              map={brickMaps.map}
              bumpMap={brickMaps.bumpMap}
              bumpScale={0.012}
              roughness={0.84}
            />
          </mesh>
          <mesh position={[0, 0.45, -4.88]} castShadow receiveShadow>
            <boxGeometry args={[7.56, 0.74, 0.2]} />
            <meshStandardMaterial
              map={brickMaps.map}
              bumpMap={brickMaps.bumpMap}
              bumpScale={0.012}
              roughness={0.84}
            />
          </mesh>

          {/* ================= ARCHITECTURAL STEEL & CEDAR PERGOLA ================= */}
          <group position={[-0.2, 0.18, -1.65]}>
            {/* 4 Matte-Black Steel Corner Posts */}
            {[
              [-2.8, 1.25, -2.2],
              [2.8, 1.25, -2.2],
              [-2.8, 1.25, 2.2],
              [2.8, 1.25, 2.2],
            ].map(([px, py, pz], idx) => (
              <mesh key={idx} position={[px, py, pz]} castShadow>
                <boxGeometry args={[0.09, 2.5, 0.09]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} metalness={0.5} />
              </mesh>
            ))}
            {/* Perimeter steel header beams */}
            <mesh position={[0, 2.48, -2.2]} castShadow>
              <boxGeometry args={[5.72, 0.1, 0.09]} />
              <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} metalness={0.5} />
            </mesh>
            <mesh position={[0, 2.48, 2.2]} castShadow>
              <boxGeometry args={[5.72, 0.1, 0.09]} />
              <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} metalness={0.5} />
            </mesh>
            <mesh position={[-2.8, 2.48, 0]} castShadow>
              <boxGeometry args={[0.09, 0.1, 4.48]} />
              <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} metalness={0.5} />
            </mesh>
            <mesh position={[2.8, 2.48, 0]} castShadow>
              <boxGeometry args={[0.09, 0.1, 4.48]} />
              <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} metalness={0.5} />
            </mesh>
            {/* Cedar Roof Louvers casting rhythmic studio shadows */}
            {Array.from({ length: 13 }).map((_, idx) => (
              <mesh key={idx} position={[0, 2.49, -1.98 + idx * 0.33]} castShadow>
                <boxGeometry args={[5.52, 0.075, 0.045]} />
                <meshStandardMaterial map={cedarMap} roughness={0.62} />
              </mesh>
            ))}
          </group>

          {/* ================= ROOFTOP LOUNGE & FIRE-PIT ================= */}
          {/* Outdoor Modular L-Sofa */}
          <group position={[-0.7, 0.19, -1.45]}>
            <mesh position={[-1.4, 0.22, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.88, 0.38, 2.8]} />
              <meshStandardMaterial color="#E6E1D7" roughness={0.92} />
            </mesh>
            <mesh position={[-1.76, 0.52, 0]} castShadow>
              <boxGeometry args={[0.18, 0.34, 2.8]} />
              <meshStandardMaterial color="#DCD6CA" roughness={0.92} />
            </mesh>
            <mesh position={[-0.1, 0.22, -1.05]} castShadow receiveShadow>
              <boxGeometry args={[2.1, 0.38, 0.88]} />
              <meshStandardMaterial color="#E6E1D7" roughness={0.92} />
            </mesh>
            <mesh position={[-0.1, 0.52, -1.4]} castShadow>
              <boxGeometry args={[2.1, 0.34, 0.18]} />
              <meshStandardMaterial color="#DCD6CA" roughness={0.92} />
            </mesh>
          </group>

          {/* Recessed Travertine Fire-Pit Table */}
          <group position={[-0.55, 0.19, -1.05]}>
            <mesh position={[0, 0.22, 0]} castShadow receiveShadow>
              <boxGeometry args={[1.15, 0.38, 1.15]} />
              <meshStandardMaterial color={PALETTE.travertine} roughness={0.55} />
            </mesh>
            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.26, 0.26, 0.04, 18]} />
              <meshStandardMaterial
                color="#FF9E44"
                emissive="#FF7A1F"
                emissiveIntensity={2.0}
              />
            </mesh>
          </group>

          {/* Glass-Topped Staircase Bulkhead (right rear) */}
          <group position={[2.65, 0.19, -3.55]}>
            <mesh position={[0, 0.38, 0]} castShadow>
              <boxGeometry args={[1.35, 0.72, 1.8]} />
              <meshStandardMaterial color={PALETTE.steelDark} roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.75, 0]}>
              <boxGeometry args={[1.28, 0.04, 1.72]} />
              <meshPhysicalMaterial color="#D6E1E5" transparent opacity={0.45} roughness={0.08} />
            </mesh>
          </group>

          {/* Perimeter Architectural Planters & Olive Shrubs */}
          {[
            { pos: [-2.4, 0.19, 3.85] as [number, number, number], size: [2.2, 0.52, 0.65] as [number, number, number] },
            { pos: [2.2, 0.19, 3.85] as [number, number, number], size: [2.3, 0.52, 0.65] as [number, number, number] },
            { pos: [3.15, 0.19, 1.2] as [number, number, number], size: [0.65, 0.52, 2.8] as [number, number, number] },
          ].map((p, idx) => (
            <group key={idx} position={p.pos}>
              <mesh position={[0, p.size[1] / 2, 0]} castShadow receiveShadow>
                <boxGeometry args={p.size} />
                <meshStandardMaterial color="#252729" roughness={0.62} />
              </mesh>
              <mesh position={[0, p.size[1] + 0.18, 0]} castShadow>
                <boxGeometry args={[p.size[0] * 0.85, 0.38, p.size[2] * 0.72]} />
                <meshStandardMaterial color="#6D7A58" roughness={0.88} />
              </mesh>
            </group>
          ))}

          {/* Warm Fire-pit / Terrace Ambient Glow */}
          <pointLight
            position={[-0.55, 1.2, -1.05]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 1.4}
            distance={9}
            decay={2}
          />
        </group>
      )}
    </FloorAssembly>
  );
}

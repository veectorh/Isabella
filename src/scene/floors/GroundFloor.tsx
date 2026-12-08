import { useMemo } from 'react';
import { FloorAssembly } from './FloorAssembly';
import { FlutedTimberSpan } from '../components/FlutedTimberWall';
import {
  PALETTE,
  getCedarWoodTexture,
  getHomerFasciaTexture,
  getPaintedBrickMaps,
  getSmokedOakTexture,
  getTravertineTexture,
} from '../materials/textures';

export function GroundFloor() {
  const brickMaps = useMemo(() => getPaintedBrickMaps(2.6, 1.15), []);
  const brickSideMaps = useMemo(() => getPaintedBrickMaps(3.0, 1.15), []);
  const smokedOak = useMemo(() => getSmokedOakTexture(3, 2.5), []);
  const travertine = useMemo(() => getTravertineTexture(2.5, 2.5), []);
  const cedarMap = useMemo(() => getCedarWoodTexture(), []);
  const fasciaMap = useMemo(() => getHomerFasciaTexture(), []);

  return (
    <FloorAssembly floorId="ground">
      {({ isCutawayOpen, isFrontCutaway, interiorGlow }) => (
        <group>
          {/* ================= SLAB & FLOORING ================= */}
          {/* Main structural base slab */}
          <mesh position={[0, 0.04, 0]} receiveShadow>
            <boxGeometry args={[7.6, 0.08, 10.0]} />
            <meshStandardMaterial color="#3A3C3F" roughness={0.85} />
          </mesh>

          {/* Garage polished slate concrete slab (x: -3.62 to -0.46) */}
          <mesh position={[-2.04, 0.085, 0]} receiveShadow>
            <boxGeometry args={[3.16, 0.02, 9.65]} />
            <meshStandardMaterial color={PALETTE.concrete} roughness={0.32} metalness={0.08} />
          </mesh>

          {/* Home Gym smoked oak floor (x: -0.28 to +3.62, z: -0.3 to +4.8) */}
          <mesh position={[1.67, 0.085, 2.25]} receiveShadow>
            <boxGeometry args={[3.9, 0.02, 5.1]} />
            <meshStandardMaterial map={smokedOak} roughness={0.58} />
          </mesh>

          {/* Entry Foyer travertine floor (x: -0.28 to +3.62, z: -4.85 to -0.3) */}
          <mesh position={[1.67, 0.085, -2.57]} receiveShadow>
            <boxGeometry args={[3.9, 0.02, 4.55]} />
            <meshStandardMaterial map={travertine} roughness={0.42} />
          </mesh>

          {/* ================= STRUCTURAL WALLS ================= */}
          {/* Left party wall (x = -3.72) */}
          <mesh position={[-3.71, 1.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.18, 3.6, 10.0]} />
            <meshStandardMaterial
              map={brickSideMaps.map}
              bumpMap={brickSideMaps.bumpMap}
              bumpScale={0.015}
              roughness={0.84}
            />
          </mesh>
          {/* Interior acoustic ribbed lining in Garage */}
          <mesh position={[-3.59, 1.8, 0]} receiveShadow>
            <boxGeometry args={[0.04, 3.3, 9.4]} />
            <meshStandardMaterial color="#2D3034" roughness={0.78} />
          </mesh>

          {/* Right flank wall (x = +3.71) */}
          <mesh position={[3.71, 1.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.18, 3.6, 10.0]} />
            <meshStandardMaterial
              map={brickSideMaps.map}
              bumpMap={brickSideMaps.bumpMap}
              bumpScale={0.015}
              roughness={0.84}
            />
          </mesh>

          {/* Center dividing wall between Garage & Gym/Foyer (lowers cleanly in focused cutaway) */}
          <mesh
            position={[-0.4, isFrontCutaway ? 0.65 : 1.8, 1.4]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.16, isFrontCutaway ? 1.15 : 3.38, 6.9]} />
            <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.86} />
          </mesh>
          <mesh
            position={[-0.4, isFrontCutaway ? 0.65 : 1.8, -4.15]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.16, isFrontCutaway ? 1.15 : 3.38, 1.5]} />
            <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.86} />
          </mesh>
          {/* Door lintel between Garage & Foyer */}
          {!isFrontCutaway && (
            <mesh position={[-0.4, 3.02, -2.72]} castShadow>
              <boxGeometry args={[0.16, 0.94, 1.35]} />
              <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.86} />
            </mesh>
          )}

          {/* Rear courtyard wall with glazed double doors */}
          <mesh position={[-2.1, 1.8, -4.91]} castShadow receiveShadow>
            <boxGeometry args={[3.4, 3.6, 0.18]} />
            <meshStandardMaterial
              map={brickMaps.map}
              bumpMap={brickMaps.bumpMap}
              bumpScale={0.015}
              roughness={0.84}
            />
          </mesh>
          {/* Rear courtyard side piers & transom */}
          <mesh position={[0.2, 1.8, -4.91]} castShadow receiveShadow>
            <boxGeometry args={[1.05, 3.6, 0.18]} />
            <meshStandardMaterial color={PALETTE.brickBase} roughness={0.84} />
          </mesh>
          <mesh position={[3.15, 1.8, -4.91]} castShadow receiveShadow>
            <boxGeometry args={[1.1, 3.6, 0.18]} />
            <meshStandardMaterial color={PALETTE.brickBase} roughness={0.84} />
          </mesh>
          <mesh position={[1.65, 3.25, -4.91]} castShadow>
            <boxGeometry args={[1.9, 0.7, 0.18]} />
            <meshStandardMaterial color={PALETTE.brickBase} roughness={0.84} />
          </mesh>
          {/* Rear glazed garden doors */}
          <mesh position={[1.65, 1.48, -4.91]}>
            <boxGeometry args={[1.85, 2.82, 0.04]} />
            <meshPhysicalMaterial
              color="#D9E2E6"
              transparent
              opacity={0.34}
              roughness={0.08}
              reflectivity={0.8}
            />
          </mesh>

          {/* ================= FRONT STREET STOREFRONT FACADE (z = +5.0) ================= */}
          {!isFrontCutaway && (
            <group>
              {/* Dark blackened-steel outer portal uprights & header */}
              <mesh position={[-3.71, 1.8, 5.02]} castShadow>
                <boxGeometry args={[0.22, 3.6, 0.34]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} metalness={0.5} />
              </mesh>
              <mesh position={[3.71, 1.8, 5.02]} castShadow>
                <boxGeometry args={[0.22, 3.6, 0.34]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} metalness={0.5} />
              </mesh>
              {/* Ground floor sill plinth */}
              <mesh position={[0, 0.08, 5.04]} receiveShadow>
                <boxGeometry args={[7.6, 0.16, 0.36]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.45} metalness={0.45} />
              </mesh>

              {/* Left Wing Dark Steel Fascia with 'homer' signage */}
              <mesh position={[-2.14, 3.22, 5.1]} castShadow>
                <boxGeometry args={[3.32, 0.74, 0.28]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} metalness={0.45} />
              </mesh>
              <mesh position={[-2.14, 3.22, 5.245]}>
                <planeGeometry args={[3.15, 0.68]} />
                <meshStandardMaterial map={fasciaMap} roughness={0.38} metalness={0.35} />
              </mesh>

              {/* Right Wing Dark Steel Header above gym/entrance */}
              <mesh position={[1.7, 3.22, 5.02]} castShadow>
                <boxGeometry args={[3.95, 0.74, 0.3]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} metalness={0.45} />
              </mesh>

              {/* Signature Center Fluted Timber Pier (between Garage bay & Gym/Entrance) */}
              <mesh position={[-0.4, 1.8, 5.02]} castShadow>
                <boxGeometry args={[0.42, 3.6, 0.26]} />
                <meshStandardMaterial color="#8E6842" roughness={0.68} />
              </mesh>
              <FlutedTimberSpan
                position={[-0.4, 1.8, 5.17]}
                width={0.46}
                height={3.6}
                slatWidth={0.048}
                pitch={0.068}
              />

              {/* Left Bay Garage Glazing + Sleek Black Steel Mullions */}
              <mesh position={[-2.12, 1.48, 5.05]}>
                <boxGeometry args={[2.95, 2.74, 0.04]} />
                <meshPhysicalMaterial
                  color="#D2DDE3"
                  transparent
                  opacity={0.3}
                  roughness={0.08}
                  metalness={0.05}
                  reflectivity={0.9}
                />
              </mesh>
              <mesh position={[-1.4, 1.48, 5.07]}>
                <boxGeometry args={[0.045, 2.74, 0.08]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
              </mesh>
              <mesh position={[-2.85, 1.48, 5.07]}>
                <boxGeometry args={[0.045, 2.74, 0.08]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
              </mesh>

              {/* Right Bay Recessed Warm-Timber Entrance Reveal & Gym Glazing */}
              <mesh position={[1.7, 2.83, 4.78]}>
                <boxGeometry args={[3.8, 0.06, 0.56]} />
                <meshStandardMaterial map={cedarMap} roughness={0.6} />
              </mesh>
              <mesh position={[3.56, 1.48, 4.78]}>
                <boxGeometry args={[0.06, 2.72, 0.56]} />
                <meshStandardMaterial map={cedarMap} roughness={0.6} />
              </mesh>
              <mesh position={[-0.14, 1.48, 4.78]}>
                <boxGeometry args={[0.06, 2.72, 0.56]} />
                <meshStandardMaterial map={cedarMap} roughness={0.6} />
              </mesh>
              <mesh position={[1.7, 1.48, 4.55]}>
                <boxGeometry args={[3.68, 2.72, 0.04]} />
                <meshPhysicalMaterial
                  color="#D8E1E5"
                  transparent
                  opacity={0.28}
                  roughness={0.08}
                  reflectivity={0.85}
                />
              </mesh>
              {/* Double entrance door steel mullions */}
              {[-0.08, 0.85, 1.72, 2.6, 3.5].map((mx, idx) => (
                <mesh key={idx} position={[mx, 1.48, 4.58]}>
                  <boxGeometry args={[0.045, 2.72, 0.08]} />
                  <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
                </mesh>
              ))}
            </group>
          )}

          {/* ================= INTERIOR 1: PRIVATE GARAGE ================= */}
          <group>
            {/* Sculpted Matte-Graphite Architectural Coupe */}
            <group position={[-2.0, 0.1, 0.25]}>
              {/* Lower body chassis */}
              <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.86, 0.54, 4.25]} />
                <meshStandardMaterial color="#25282C" roughness={0.28} metalness={0.68} />
              </mesh>
              {/* Tapered upper greenhouse cabin */}
              <mesh position={[0, 0.88, -0.15]} castShadow>
                <boxGeometry args={[1.5, 0.44, 2.25]} />
                <meshPhysicalMaterial
                  color="#16191D"
                  roughness={0.12}
                  metalness={0.35}
                  clearcoat={0.9}
                />
              </mesh>
              {/* Front sloped hood detail */}
              <mesh position={[0, 0.66, 1.32]} rotation={[0.14, 0, 0]} castShadow>
                <boxGeometry args={[1.72, 0.16, 1.45]} />
                <meshStandardMaterial color="#2A2D32" roughness={0.26} metalness={0.7} />
              </mesh>
              {/* Glowing front DRL strips */}
              <mesh position={[-0.64, 0.52, 2.13]}>
                <boxGeometry args={[0.36, 0.045, 0.03]} />
                <meshStandardMaterial
                  color="#FFF8EB"
                  emissive="#FFE8C2"
                  emissiveIntensity={2.2}
                />
              </mesh>
              <mesh position={[0.64, 0.52, 2.13]}>
                <boxGeometry args={[0.36, 0.045, 0.03]} />
                <meshStandardMaterial
                  color="#FFF8EB"
                  emissive="#FFE8C2"
                  emissiveIntensity={2.2}
                />
              </mesh>
              {/* Rear light bar */}
              <mesh position={[0, 0.58, -2.13]}>
                <boxGeometry args={[1.64, 0.04, 0.03]} />
                <meshStandardMaterial
                  color="#D94436"
                  emissive="#D94436"
                  emissiveIntensity={1.6}
                />
              </mesh>
              {/* 4 Wheels & Alloy Rims */}
              {[
                [-0.92, 0.34, 1.32],
                [0.92, 0.34, 1.32],
                [-0.92, 0.34, -1.32],
                [0.92, 0.34, -1.32],
              ].map(([wx, wy, wz], idx) => (
                <group key={idx} position={[wx, wy, wz]} rotation={[0, 0, Math.PI / 2]}>
                  <mesh castShadow>
                    <cylinderGeometry args={[0.34, 0.34, 0.24, 24]} />
                    <meshStandardMaterial color="#141517" roughness={0.72} />
                  </mesh>
                  <mesh>
                    <cylinderGeometry args={[0.21, 0.21, 0.25, 16]} />
                    <meshStandardMaterial color="#A3A7AD" roughness={0.28} metalness={0.82} />
                  </mesh>
                </group>
              ))}
            </group>

            {/* Wall EV Charger & Matte Black Cabinetry */}
            <mesh position={[-3.42, 1.32, 2.35]} castShadow>
              <boxGeometry args={[0.14, 0.46, 0.28]} />
              <meshStandardMaterial color="#1A1C1E" roughness={0.35} />
            </mesh>
            <mesh position={[-3.34, 1.42, 2.35]}>
              <boxGeometry args={[0.02, 0.14, 0.03]} />
              <meshStandardMaterial color="#7DD3A8" emissive="#58C48C" emissiveIntensity={1.6} />
            </mesh>
            <mesh position={[-2.0, 1.12, -4.48]} castShadow receiveShadow>
              <boxGeometry args={[2.8, 2.1, 0.62]} />
              <meshStandardMaterial color="#232629" roughness={0.5} metalness={0.25} />
            </mesh>

            {/* Garage LED Ceiling Light Strips */}
            {!isCutawayOpen && (
              <>
                <mesh position={[-2.85, 3.36, 0.3]}>
                  <boxGeometry args={[0.08, 0.04, 6.6]} />
                  <meshStandardMaterial
                    color="#FFF4DF"
                    emissive="#FFE3BA"
                    emissiveIntensity={1.8}
                  />
                </mesh>
                <mesh position={[-1.15, 3.36, 0.3]}>
                  <boxGeometry args={[0.08, 0.04, 6.6]} />
                  <meshStandardMaterial
                    color="#FFF4DF"
                    emissive="#FFE3BA"
                    emissiveIntensity={1.8}
                  />
                </mesh>
              </>
            )}
          </group>

          {/* ================= INTERIOR 2: HOME GYM ================= */}
          <group>
            {/* Acoustic Timber Slat Accent Wall along right wall (x = +3.58, z: 0..4.4) */}
            <FlutedTimberSpan
              position={[3.57, 1.72, 2.1]}
              width={4.1}
              height={3.2}
              slatWidth={0.045}
              slatDepth={0.04}
              pitch={0.08}
              orientation="side-right"
            />

            {/* Tall Framed Gym Wall Mirror on center divider (hidden in focused cutaway for clear garage view) */}
            {!isFrontCutaway && (
              <>
                <mesh position={[-0.3, 1.55, 2.1]}>
                  <boxGeometry args={[0.03, 2.35, 3.1]} />
                  <meshStandardMaterial color="#D5DDE0" roughness={0.06} metalness={0.92} />
                </mesh>
                <mesh position={[-0.31, 1.55, 2.1]}>
                  <boxGeometry args={[0.025, 2.43, 3.18]} />
                  <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} />
                </mesh>
              </>
            )}

            {/* Matte-Black Power / Squat Rack + Barbell & Plates */}
            <group position={[0.45, 0.1, 2.0]}>
              {[
                [-0.45, 1.12, -0.52],
                [0.45, 1.12, -0.52],
                [-0.45, 1.12, 0.52],
                [0.45, 1.12, 0.52],
              ].map(([px, py, pz], idx) => (
                <mesh key={idx} position={[px, py, pz]} castShadow>
                  <boxGeometry args={[0.07, 2.24, 0.07]} />
                  <meshStandardMaterial color="#1A1B1D" roughness={0.42} metalness={0.55} />
                </mesh>
              ))}
              {/* Top pull-up & side crossbars */}
              <mesh position={[0, 2.2, 0.52]} castShadow>
                <boxGeometry args={[0.96, 0.06, 0.06]} />
                <meshStandardMaterial color="#1A1B1D" roughness={0.42} metalness={0.55} />
              </mesh>
              <mesh position={[-0.45, 2.2, 0]} castShadow>
                <boxGeometry args={[0.06, 0.06, 1.1]} />
                <meshStandardMaterial color="#1A1B1D" roughness={0.42} metalness={0.55} />
              </mesh>
              <mesh position={[0.45, 2.2, 0]} castShadow>
                <boxGeometry args={[0.06, 0.06, 1.1]} />
                <meshStandardMaterial color="#1A1B1D" roughness={0.42} metalness={0.55} />
              </mesh>
              {/* Barbell & Weight Plates */}
              <mesh position={[0.42, 1.32, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                <cylinderGeometry args={[0.018, 0.018, 2.05, 12]} />
                <meshStandardMaterial color="#C5C8CC" roughness={0.22} metalness={0.85} />
              </mesh>
              {[-0.82, -0.76, 0.76, 0.82].map((pz, i) => (
                <mesh key={i} position={[0.42, 1.32, pz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
                  <cylinderGeometry args={[0.22, 0.22, 0.04, 20]} />
                  <meshStandardMaterial color="#1E2022" roughness={0.62} />
                </mesh>
              ))}
            </group>

            {/* Oak & Cognac-Leather Weight Bench */}
            <group position={[1.55, 0.1, 2.0]}>
              <mesh position={[0, 0.42, 0]} castShadow>
                <boxGeometry args={[1.25, 0.1, 0.34]} />
                <meshStandardMaterial color="#5C402C" roughness={0.55} />
              </mesh>
              <mesh position={[-0.42, 0.21, 0]} castShadow>
                <boxGeometry args={[0.08, 0.42, 0.28]} />
                <meshStandardMaterial color="#1E2022" roughness={0.45} />
              </mesh>
              <mesh position={[0.42, 0.21, 0]} castShadow>
                <boxGeometry args={[0.08, 0.42, 0.28]} />
                <meshStandardMaterial color="#1E2022" roughness={0.45} />
              </mesh>
            </group>

            {/* 2-Tier Dumbbell Rack */}
            <group position={[3.15, 0.1, 1.4]}>
              <mesh position={[0, 0.36, 0]} castShadow>
                <boxGeometry args={[0.42, 0.72, 1.55]} />
                <meshStandardMaterial color="#1F2124" roughness={0.45} metalness={0.4} />
              </mesh>
              {[-0.55, -0.28, 0, 0.28, 0.55].map((dz, idx) => (
                <mesh key={idx} position={[0, 0.78, dz]} rotation={[0, 0, Math.PI / 2]} castShadow>
                  <cylinderGeometry args={[0.07, 0.07, 0.28, 12]} />
                  <meshStandardMaterial color="#34373B" roughness={0.35} metalness={0.6} />
                </mesh>
              ))}
            </group>

            {/* Sleek Minimalist Treadmill */}
            <group position={[2.7, 0.1, 3.25]}>
              <mesh position={[0, 0.09, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.82, 0.14, 1.75]} />
                <meshStandardMaterial color="#232528" roughness={0.48} />
              </mesh>
              <mesh position={[-0.36, 0.65, 0.72]} rotation={[-0.18, 0, 0]} castShadow>
                <boxGeometry args={[0.06, 1.12, 0.08]} />
                <meshStandardMaterial color="#1A1C1E" roughness={0.4} />
              </mesh>
              <mesh position={[0.36, 0.65, 0.72]} rotation={[-0.18, 0, 0]} castShadow>
                <boxGeometry args={[0.06, 1.12, 0.08]} />
                <meshStandardMaterial color="#1A1C1E" roughness={0.4} />
              </mesh>
              <mesh position={[0, 1.16, 0.62]} rotation={[-0.45, 0, 0]} castShadow>
                <boxGeometry args={[0.78, 0.07, 0.38]} />
                <meshStandardMaterial color="#1A1C1E" roughness={0.38} />
              </mesh>
            </group>
          </group>

          {/* ================= INTERIOR 3: ENTRY FOYER & FLOATING STAIRCASE ================= */}
          <group>
            {/* Floating Oak & Matte-Black Steel Staircase ascending along right wall */}
            <group position={[2.85, 0.1, -0.6]}>
              {/* Central angled steel stringer beam */}
              <mesh position={[0, 1.75, -1.7]} rotation={[-0.68, 0, 0]} castShadow>
                <boxGeometry args={[0.16, 0.18, 4.7]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.55} />
              </mesh>
              {Array.from({ length: 13 }).map((_, idx) => {
                const ty = 0.25 + idx * 0.26;
                const tz = -idx * 0.28;
                return (
                  <mesh key={idx} position={[0, ty, tz]} castShadow receiveShadow>
                    <boxGeometry args={[1.05, 0.065, 0.28]} />
                    <meshStandardMaterial color={PALETTE.oakLight} roughness={0.55} />
                  </mesh>
                );
              })}
              {/* Slender vertical steel handrail posts */}
              {[-0.48].map((rx, idx) => (
                <mesh key={idx} position={[rx, 2.2, -1.7]} rotation={[-0.68, 0, 0]}>
                  <boxGeometry args={[0.03, 0.03, 4.4]} />
                  <meshStandardMaterial color={PALETTE.steelDark} roughness={0.35} metalness={0.6} />
                </mesh>
              ))}
            </group>

            {/* Walnut Entry Console Bench + Ceramic Vessel */}
            <mesh position={[0.45, 0.52, -2.5]} castShadow receiveShadow>
              <boxGeometry args={[0.48, 0.82, 1.8]} />
              <meshStandardMaterial color="#6F5137" roughness={0.55} />
            </mesh>
            <mesh position={[0.45, 1.12, -2.15]} castShadow>
              <cylinderGeometry args={[0.11, 0.16, 0.36, 18]} />
              <meshStandardMaterial color="#E5DFD3" roughness={0.72} />
            </mesh>
          </group>

          {/* ================= WARM INTERIOR LIGHTING & CEILING LID ================= */}
          <pointLight
            position={[-2.0, 2.85, 2.2]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 1.9}
            distance={11}
            decay={2}
          />
          <pointLight
            position={[1.7, 2.85, 2.2]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 2.1}
            distance={11}
            decay={2}
          />
          <pointLight
            position={[1.7, 2.85, -2.4]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 1.4}
            distance={10}
            decay={2}
          />

          {/* Ground floor ceiling lid (hidden in exploded cutaway so interiors open cleanly) */}
          {!isCutawayOpen && (
            <mesh position={[0, 3.52, 0]} receiveShadow>
              <boxGeometry args={[7.4, 0.16, 9.8]} />
              <meshStandardMaterial color="#EAE6DE" roughness={0.88} />
            </mesh>
          )}
        </group>
      )}
    </FloorAssembly>
  );
}

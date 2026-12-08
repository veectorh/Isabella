import { useMemo } from 'react';
import { FloorAssembly } from './FloorAssembly';
import { FlutedTimberCurve, FlutedTimberSpan } from '../components/FlutedTimberWall';
import {
  PALETTE,
  getCedarWoodTexture,
  getHerringboneOakTexture,
  getPaintedBrickMaps,
  getTravertineTexture,
} from '../materials/textures';

export function SecondFloor() {
  const brickFrontMaps = useMemo(() => getPaintedBrickMaps(1.4, 1.15), []);
  const brickSideMaps = useMemo(() => getPaintedBrickMaps(3.0, 1.15), []);
  const oakFloor = useMemo(() => getHerringboneOakTexture(3.5, 3.5), []);
  const travertine = useMemo(() => getTravertineTexture(2.2, 2.2), []);
  const cedarMap = useMemo(() => getCedarWoodTexture(), []);

  return (
    <FloorAssembly floorId="second">
      {({ isCutawayOpen, isFrontCutaway, interiorGlow }) => (
        <group>
          {/* ================= FLOOR SLABS (OPEN VOID ON FRONT-LEFT!) ================= */}
          {/* Right wing structural slab (Primary Suite + Ensuite Bath) */}
          <mesh position={[1.7, 0.06, 0]} receiveShadow>
            <boxGeometry args={[4.16, 0.12, 9.96]} />
            <meshStandardMaterial color="#DBD7CE" roughness={0.82} />
          </mesh>
          {/* Rear-left Mezzanine Study slab (z: -4.98 to +0.2) */}
          <mesh position={[-2.08, 0.06, -2.4]} receiveShadow>
            <boxGeometry args={[3.4, 0.12, 5.15]} />
            <meshStandardMaterial color="#DBD7CE" roughness={0.82} />
          </mesh>

          {/* Primary Suite oak flooring (z: -0.4 to +4.8) */}
          <mesh position={[1.67, 0.13, 2.2]} receiveShadow>
            <boxGeometry args={[3.88, 0.02, 5.2]} />
            <meshStandardMaterial map={oakFloor} roughness={0.52} />
          </mesh>
          {/* Mezzanine Study oak flooring */}
          <mesh position={[-2.05, 0.13, -2.35]} receiveShadow>
            <boxGeometry args={[3.22, 0.02, 4.9]} />
            <meshStandardMaterial map={oakFloor} roughness={0.52} />
          </mesh>
          {/* Ensuite Spa Bath travertine flooring (z: -4.8 to -0.4) */}
          <mesh position={[1.67, 0.13, -2.6]} receiveShadow>
            <boxGeometry args={[3.88, 0.02, 4.4]} />
            <meshStandardMaterial map={travertine} roughness={0.38} />
          </mesh>

          {/* ================= STRUCTURAL WALLS ================= */}
          {/* Left party wall */}
          <mesh position={[-3.71, 1.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.18, 3.6, 10.0]} />
            <meshStandardMaterial
              map={brickSideMaps.map}
              bumpMap={brickSideMaps.bumpMap}
              bumpScale={0.015}
              roughness={0.84}
            />
          </mesh>
          {/* Right flank wall */}
          <mesh position={[3.71, 1.8, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.18, 3.6, 10.0]} />
            <meshStandardMaterial
              map={brickSideMaps.map}
              bumpMap={brickSideMaps.bumpMap}
              bumpScale={0.015}
              roughness={0.84}
            />
          </mesh>
          {/* Interior architectural plaster linings */}
          <mesh position={[-3.6, 1.8, -2.4]} receiveShadow>
            <boxGeometry args={[0.03, 3.45, 5.0]} />
            <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.88} />
          </mesh>
          <mesh position={[3.6, 1.8, 0]} receiveShadow>
            <boxGeometry args={[0.03, 3.45, 9.75]} />
            <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.88} />
          </mesh>

          {/* Partition between Primary Suite & Ensuite Bath (z = -0.42, lowers in cutaway) */}
          <mesh
            position={[2.25, isFrontCutaway ? 0.72 : 1.8, -0.42]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[2.7, isFrontCutaway ? 1.25 : 3.38, 0.14]} />
            <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.86} />
          </mesh>
          {!isFrontCutaway && (
            <mesh position={[0.35, 2.98, -0.42]} castShadow>
              <boxGeometry args={[1.15, 0.98, 0.14]} />
              <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.86} />
            </mesh>
          )}

          {/* Partition between Mezzanine Study (left) & Bath/Suite (right) */}
          <mesh
            position={[-0.36, isFrontCutaway ? 0.72 : 1.8, -2.5]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.14, isFrontCutaway ? 1.25 : 3.38, 4.7]} />
            <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.86} />
          </mesh>
          {/* Wall beside double-height void (x = -0.36, z: +0.2..+4.9) */}
          <mesh
            position={[-0.36, isFrontCutaway ? 0.72 : 1.8, 2.65]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.14, isFrontCutaway ? 1.25 : 3.38, 4.3]} />
            <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.86} />
          </mesh>

          {/* Rear courtyard wall */}
          <mesh position={[-2.95, 1.8, -4.91]} castShadow receiveShadow>
            <boxGeometry args={[1.7, 3.6, 0.18]} />
            <meshStandardMaterial
              map={brickFrontMaps.map}
              bumpMap={brickFrontMaps.bumpMap}
              bumpScale={0.015}
              roughness={0.84}
            />
          </mesh>
          <mesh position={[0.15, 1.8, -4.91]} castShadow receiveShadow>
            <boxGeometry args={[1.7, 3.6, 0.18]} />
            <meshStandardMaterial color={PALETTE.brickBase} roughness={0.84} />
          </mesh>
          <mesh position={[3.0, 1.8, -4.91]} castShadow receiveShadow>
            <boxGeometry args={[1.4, 3.6, 0.18]} />
            <meshStandardMaterial color={PALETTE.brickBase} roughness={0.84} />
          </mesh>
          {/* Rear glazed windows */}
          <mesh position={[-1.4, 1.8, -4.91]}>
            <boxGeometry args={[1.4, 2.55, 0.04]} />
            <meshPhysicalMaterial color="#D6E0E4" transparent opacity={0.3} roughness={0.08} />
          </mesh>
          <mesh position={[1.65, 1.9, -4.91]}>
            <boxGeometry args={[1.35, 2.25, 0.04]} />
            <meshPhysicalMaterial color="#D6E0E4" transparent opacity={0.3} roughness={0.08} />
          </mesh>

          {/* ================= FRONT FACADE: UPPER TIMBER CROWN + CORNICE & JULIET BALCONY ================= */}
          {!isFrontCutaway && (
            <group>
              {/* LEFT MODERN VOLUME: Fluted Cedar Wrap + Top Fluted Beam Crown */}
              <FlutedTimberSpan
                position={[-3.66, 1.8, 5.14]}
                width={0.28}
                height={3.6}
                slatWidth={0.048}
                pitch={0.068}
              />
              <FlutedTimberSpan
                position={[-0.78, 1.8, 5.14]}
                width={0.32}
                height={3.6}
                slatWidth={0.048}
                pitch={0.068}
              />
              <FlutedTimberCurve
                position={[-0.64, 1.8, 4.97]}
                height={3.6}
                radius={0.26}
                slatCount={8}
              />
              {/* Top horizontal fluted timber header spanning the left bay */}
              <mesh position={[-2.22, 3.35, 5.08]} castShadow>
                <boxGeometry args={[3.1, 0.5, 0.34]} />
                <meshStandardMaterial map={cedarMap} roughness={0.62} />
              </mesh>
              <FlutedTimberSpan
                position={[-2.22, 3.35, 5.21]}
                width={2.65}
                height={0.5}
                slatWidth={0.048}
                pitch={0.068}
              />
              {/* Left wing side reveal (starts cleanly at z=5.00 to avoid brick z-fighting) */}
              <mesh position={[-3.73, 1.8, 5.13]} castShadow>
                <boxGeometry args={[0.14, 3.6, 0.26]} />
                <meshStandardMaterial color="#B58B5D" roughness={0.62} />
              </mesh>

              {/* Upper double-height glass bay */}
              <mesh position={[-2.22, 1.56, 5.06]}>
                <boxGeometry args={[2.56, 3.06, 0.04]} />
                <meshPhysicalMaterial
                  color="#D2DDE2"
                  transparent
                  opacity={0.28}
                  roughness={0.06}
                  metalness={0.08}
                  reflectivity={0.92}
                />
              </mesh>
              <mesh position={[-3.48, 1.56, 5.08]}>
                <boxGeometry args={[0.07, 3.08, 0.12]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
              </mesh>
              <mesh position={[-0.96, 1.56, 5.08]}>
                <boxGeometry args={[0.07, 3.08, 0.12]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
              </mesh>

              {/* RIGHT CLASSIC BRICK FACADE + CLASSICAL DENTIL CORNICE + JULIET BALCONY */}
              <mesh position={[0.25, 1.55, 4.91]} castShadow receiveShadow>
                <boxGeometry args={[1.3, 3.1, 0.22]} />
                <meshStandardMaterial
                  map={brickFrontMaps.map}
                  bumpMap={brickFrontMaps.bumpMap}
                  bumpScale={0.015}
                  roughness={0.84}
                />
              </mesh>
              <mesh position={[3.1, 1.55, 4.91]} castShadow receiveShadow>
                <boxGeometry args={[1.4, 3.1, 0.22]} />
                <meshStandardMaterial
                  map={brickFrontMaps.map}
                  bumpMap={brickFrontMaps.bumpMap}
                  bumpScale={0.015}
                  roughness={0.84}
                />
              </mesh>
              <mesh position={[1.65, 0.28, 4.91]} castShadow receiveShadow>
                <boxGeometry args={[1.55, 0.56, 0.22]} />
                <meshStandardMaterial
                  map={brickFrontMaps.map}
                  bumpMap={brickFrontMaps.bumpMap}
                  bumpScale={0.015}
                  roughness={0.84}
                />
              </mesh>
              <mesh position={[1.65, 2.86, 4.91]} castShadow receiveShadow>
                <boxGeometry args={[1.55, 0.48, 0.22]} />
                <meshStandardMaterial
                  map={brickFrontMaps.map}
                  bumpMap={brickFrontMaps.bumpMap}
                  bumpScale={0.015}
                  roughness={0.84}
                />
              </mesh>
              {/* Solid upper header behind cornice so ceiling-wall junction is sealed inside Primary Suite */}
              <mesh position={[1.7, 3.31, 4.91]} castShadow receiveShadow>
                <boxGeometry args={[4.2, 0.44, 0.22]} />
                <meshStandardMaterial
                  map={brickFrontMaps.map}
                  bumpMap={brickFrontMaps.bumpMap}
                  bumpScale={0.015}
                  roughness={0.84}
                />
              </mesh>

              {/* Moulded stone window sill & classical lintel */}
              <mesh position={[1.65, 0.56, 5.05]} castShadow>
                <boxGeometry args={[1.82, 0.11, 0.16]} />
                <meshStandardMaterial color={PALETTE.stoneTrim} roughness={0.72} />
              </mesh>
              <mesh position={[1.65, 2.66, 5.05]} castShadow>
                <boxGeometry args={[1.82, 0.14, 0.16]} />
                <meshStandardMaterial color={PALETTE.stoneTrim} roughness={0.72} />
              </mesh>

              {/* Bedroom French Doors Glazing & Paned Mullions */}
              <mesh position={[1.65, 1.61, 4.93]}>
                <boxGeometry args={[1.45, 2.02, 0.04]} />
                <meshPhysicalMaterial
                  color="#DCE4E8"
                  transparent
                  opacity={0.28}
                  roughness={0.08}
                  reflectivity={0.88}
                />
              </mesh>
              <mesh position={[1.65, 1.61, 4.96]}>
                <boxGeometry args={[0.045, 2.02, 0.07]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.45} />
              </mesh>
              <mesh position={[1.65, 1.85, 4.96]}>
                <boxGeometry args={[1.45, 0.045, 0.07]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.45} />
              </mesh>

              {/* Signature Wrought-Iron Juliet Balcony */}
              <group position={[1.65, 0.61, 5.18]}>
                {/* Top & bottom iron rails */}
                <mesh position={[0, 0.86, 0]} castShadow>
                  <boxGeometry args={[1.64, 0.04, 0.045]} />
                  <meshStandardMaterial color="#18191B" roughness={0.38} metalness={0.65} />
                </mesh>
                <mesh position={[0, 0.04, 0]} castShadow>
                  <boxGeometry args={[1.64, 0.04, 0.045]} />
                  <meshStandardMaterial color="#18191B" roughness={0.38} metalness={0.65} />
                </mesh>
                {/* Side returns into brick piers */}
                <mesh position={[-0.8, 0.45, -0.09]} castShadow>
                  <boxGeometry args={[0.04, 0.86, 0.2]} />
                  <meshStandardMaterial color="#18191B" roughness={0.38} metalness={0.65} />
                </mesh>
                <mesh position={[0.8, 0.45, -0.09]} castShadow>
                  <boxGeometry args={[0.04, 0.86, 0.2]} />
                  <meshStandardMaterial color="#18191B" roughness={0.38} metalness={0.65} />
                </mesh>
                {/* Vertical iron pickets */}
                {[-0.65, -0.45, -0.25, -0.05, 0.15, 0.35, 0.55, 0.7].map((px, idx) => (
                  <mesh key={idx} position={[px - 0.025, 0.45, 0]} castShadow>
                    <boxGeometry args={[0.02, 0.82, 0.02]} />
                    <meshStandardMaterial color="#18191B" roughness={0.38} metalness={0.65} />
                  </mesh>
                ))}
              </group>

              {/* Classical Stepped Stone Dentil Cornice crowning the Right Brick Wing (strictly exterior z >= 4.96) */}
              <group position={[1.7, 3.36, 5.14]}>
                <mesh position={[0, -0.14, 0.0]} castShadow>
                  <boxGeometry args={[4.26, 0.12, 0.28]} />
                  <meshStandardMaterial color={PALETTE.stoneTrim} roughness={0.74} />
                </mesh>
                <mesh position={[0, 0.12, 0.08]} castShadow>
                  <boxGeometry args={[4.3, 0.18, 0.38]} />
                  <meshStandardMaterial color={PALETTE.stoneTrim} roughness={0.72} />
                </mesh>
                {/* Repeating classical stone dentil blocks */}
                {Array.from({ length: 17 }).map((_, idx) => (
                  <mesh key={idx} position={[-1.92 + idx * 0.24, -0.02, 0.08]} castShadow>
                    <boxGeometry args={[0.12, 0.12, 0.14]} />
                    <meshStandardMaterial color="#CFCAC0" roughness={0.75} />
                  </mesh>
                ))}
              </group>
            </group>
          )}

          {/* ================= INTERIOR 1: MEZZANINE STUDY & VOID BALUSTRADE ================= */}
          <group>
            {/* Frameless Glass & Black-Steel Mezzanine Balustrade at z = +0.16 */}
            <mesh position={[-2.05, 0.62, 0.16]}>
              <boxGeometry args={[3.15, 1.02, 0.035]} />
              <meshPhysicalMaterial
                color="#DCE5E8"
                transparent
                opacity={0.28}
                roughness={0.05}
              />
            </mesh>
            <mesh position={[-2.05, 1.15, 0.16]} castShadow>
              <boxGeometry args={[3.2, 0.04, 0.055]} />
              <meshStandardMaterial color={PALETTE.steelDark} roughness={0.38} metalness={0.55} />
            </mesh>

            {/* Cantilevered Walnut Desk facing double-height glass */}
            <group position={[-2.05, 0.14, -1.65]}>
              <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.95, 0.06, 0.76]} />
                <meshStandardMaterial color="#63452E" roughness={0.5} />
              </mesh>
              <mesh position={[-0.86, 0.37, 0]} castShadow>
                <boxGeometry args={[0.06, 0.72, 0.72]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} />
              </mesh>
              <mesh position={[0.86, 0.37, 0]} castShadow>
                <boxGeometry args={[0.06, 0.72, 0.72]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.42} />
              </mesh>
              {/* Brass Desk Lamp */}
              <mesh position={[0.68, 0.96, 0.12]} castShadow>
                <cylinderGeometry args={[0.015, 0.08, 0.38, 12]} />
                <meshStandardMaterial color={PALETTE.brass} metalness={0.7} roughness={0.25} />
              </mesh>
              <mesh position={[0.68, 1.14, 0.12]}>
                <cylinderGeometry args={[0.14, 0.18, 0.1, 16]} />
                <meshStandardMaterial
                  color={PALETTE.brass}
                  emissive="#FFDA9E"
                  emissiveIntensity={1.2}
                />
              </mesh>
            </group>

            {/* Sculptural Leather & Black Task Chair */}
            <group position={[-2.05, 0.14, -2.35]}>
              <mesh position={[0, 0.45, 0]} castShadow>
                <boxGeometry args={[0.52, 0.07, 0.48]} />
                <meshStandardMaterial color="#272523" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.74, -0.21]} castShadow>
                <boxGeometry args={[0.48, 0.52, 0.07]} />
                <meshStandardMaterial color="#272523" roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.22, 0]}>
                <cylinderGeometry args={[0.03, 0.24, 0.44, 12]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
              </mesh>
            </group>

            {/* Full-height Library Bookshelves along Rear Wall */}
            <group position={[-2.1, 0.14, -4.45]}>
              <mesh position={[0, 1.38, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.75, 2.75, 0.42]} />
                <meshStandardMaterial color="#4A3625" roughness={0.62} />
              </mesh>
            </group>
          </group>

          {/* ================= INTERIOR 2: PRIMARY SUITE ================= */}
          <group>
            {/* Woven Bedroom Rug */}
            <mesh position={[1.7, 0.15, 1.8]} receiveShadow>
              <boxGeometry args={[2.8, 0.025, 3.1]} />
              <meshStandardMaterial color="#DED9CE" roughness={0.95} />
            </mesh>

            {/* Fluted-Oak Accent Headboard Wall */}
            <FlutedTimberSpan
              position={[1.7, 1.68, 0.04]}
              width={2.95}
              height={2.85}
              slatWidth={0.046}
              slatDepth={0.045}
              pitch={0.075}
            />

            {/* Upholstered Linen Platform Bed */}
            <group position={[1.7, 0.16, 1.15]}>
              <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.05, 0.34, 2.25]} />
                <meshStandardMaterial color="#CFC9BE" roughness={0.88} />
              </mesh>
              <mesh position={[0, 0.42, 0.04]} castShadow receiveShadow>
                <boxGeometry args={[1.88, 0.22, 2.08]} />
                <meshStandardMaterial color="#F2EFE9" roughness={0.92} />
              </mesh>
              {/* Ochre/sand folded throw */}
              <mesh position={[0, 0.54, 0.58]} castShadow>
                <boxGeometry args={[1.9, 0.05, 0.65]} />
                <meshStandardMaterial color="#B59268" roughness={0.9} />
              </mesh>
              {/* Pillows */}
              <mesh position={[-0.45, 0.58, -0.78]} rotation={[0.25, 0, 0]} castShadow>
                <boxGeometry args={[0.72, 0.16, 0.42]} />
                <meshStandardMaterial color="#EAE5DC" roughness={0.9} />
              </mesh>
              <mesh position={[0.45, 0.58, -0.78]} rotation={[0.25, 0, 0]} castShadow>
                <boxGeometry args={[0.72, 0.16, 0.42]} />
                <meshStandardMaterial color="#EAE5DC" roughness={0.9} />
              </mesh>
            </group>

            {/* Floating Nightstands & Warm Globe Sconces */}
            {[-1.25, 1.25].map((nx, idx) => (
              <group key={idx} position={[1.7 + nx, 0.16, 0.35]}>
                <mesh position={[0, 0.38, 0]} castShadow>
                  <boxGeometry args={[0.48, 0.22, 0.42]} />
                  <meshStandardMaterial color="#684B32" roughness={0.55} />
                </mesh>
                <mesh position={[0, 1.12, -0.15]}>
                  <sphereGeometry args={[0.11, 14, 14]} />
                  <meshStandardMaterial
                    color="#FFF6E5"
                    emissive="#FFE1B0"
                    emissiveIntensity={1.8}
                  />
                </mesh>
              </group>
            ))}

            {/* Reading Armchair beside Juliet Balcony */}
            <group position={[2.85, 0.16, 3.65]} rotation={[0, -0.55, 0]}>
              <mesh position={[0, 0.28, 0]} castShadow>
                <boxGeometry args={[0.74, 0.36, 0.74]} />
                <meshStandardMaterial color={PALETTE.boucle} roughness={0.92} />
              </mesh>
              <mesh position={[0, 0.58, -0.28]} castShadow>
                <boxGeometry args={[0.74, 0.42, 0.18]} />
                <meshStandardMaterial color={PALETTE.boucle} roughness={0.92} />
              </mesh>
            </group>
          </group>

          {/* ================= INTERIOR 3: ENSUITE SPA BATH ================= */}
          <group>
            {/* Freestanding Oval Soaking Tub (matte stone) */}
            <group position={[2.55, 0.14, -3.55]}>
              <mesh position={[0, 0.3, 0]} castShadow receiveShadow>
                <cylinderGeometry args={[0.52, 0.44, 0.56, 28]} />
                <meshStandardMaterial color="#F2EFE8" roughness={0.38} />
              </mesh>
              <mesh position={[0, 0.56, 0]}>
                <cylinderGeometry args={[0.42, 0.42, 0.05, 24]} />
                <meshStandardMaterial color="#D6DFE2" roughness={0.18} />
              </mesh>
              {/* Matte-black floor-mounted tub filler */}
              <mesh position={[0.62, 0.45, 0]} castShadow>
                <cylinderGeometry args={[0.022, 0.028, 0.9, 10]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.35} metalness={0.6} />
              </mesh>
            </group>

            {/* Floating Double Oak Vanity + Twin Backlit Round Mirrors */}
            <group position={[0.35, 0.14, -2.5]}>
              <mesh position={[0, 0.68, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.55, 0.42, 1.95]} />
                <meshStandardMaterial color={PALETTE.oakLight} roughness={0.52} />
              </mesh>
              <mesh position={[0, 0.91, 0]} castShadow>
                <boxGeometry args={[0.58, 0.05, 1.98]} />
                <meshStandardMaterial map={travertine} roughness={0.35} />
              </mesh>
              {[-0.48, 0.48].map((mz, idx) => (
                <group key={idx} position={[-0.22, 1.56, mz]} rotation={[0, Math.PI / 2, 0]}>
                  <mesh>
                    <cylinderGeometry args={[0.36, 0.36, 0.03, 28]} />
                    <meshStandardMaterial color="#D5DDE0" roughness={0.08} metalness={0.9} />
                  </mesh>
                  <mesh position={[0, -0.02, 0]}>
                    <cylinderGeometry args={[0.39, 0.39, 0.015, 28]} />
                    <meshStandardMaterial
                      color="#FFF3DB"
                      emissive="#FFDCA3"
                      emissiveIntensity={1.6}
                    />
                  </mesh>
                </group>
              ))}
            </group>

            {/* Frameless Glass Walk-In Rain Shower */}
            <group position={[0.65, 0.14, -4.15]}>
              <mesh position={[0.68, 1.15, 0]}>
                <boxGeometry args={[0.03, 2.25, 1.15]} />
                <meshPhysicalMaterial
                  color="#DCE5E8"
                  transparent
                  opacity={0.26}
                  roughness={0.06}
                />
              </mesh>
              <mesh position={[0, 2.15, -0.35]}>
                <cylinderGeometry args={[0.14, 0.14, 0.03, 16]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.35} metalness={0.6} />
              </mesh>
            </group>
          </group>

          {/* ================= WARM INTERIOR LIGHTING & CEILING ================= */}
          <pointLight
            position={[1.7, 2.95, 1.8]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 2.1}
            distance={12}
            decay={2}
          />
          <pointLight
            position={[1.7, 2.95, -2.5]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 1.8}
            distance={10}
            decay={2}
          />
          <pointLight
            position={[-2.0, 2.95, -1.8]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 1.9}
            distance={11}
            decay={2}
          />

          {/* Ceiling lid (hidden in exploded cutaway) */}
          {!isCutawayOpen && (
            <mesh position={[0, 3.52, 0]} receiveShadow>
              <boxGeometry args={[7.4, 0.16, 9.8]} />
              <meshStandardMaterial color="#ECE8E0" roughness={0.88} />
            </mesh>
          )}
        </group>
      )}
    </FloorAssembly>
  );
}

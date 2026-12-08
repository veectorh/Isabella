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

export function FirstFloor() {
  const brickFrontMaps = useMemo(() => getPaintedBrickMaps(1.4, 1.15), []);
  const brickSideMaps = useMemo(() => getPaintedBrickMaps(3.0, 1.15), []);
  const oakFloor = useMemo(() => getHerringboneOakTexture(4, 4.5), []);
  const travertine = useMemo(() => getTravertineTexture(1.5, 1.5), []);
  const cedarMap = useMemo(() => getCedarWoodTexture(), []);

  return (
    <FloorAssembly floorId="first">
      {({ isCutawayOpen, isFrontCutaway, interiorGlow }) => (
        <group>
          {/* ================= FLOOR SLAB ================= */}
          <mesh position={[0, 0.06, 0]} receiveShadow>
            <boxGeometry args={[7.56, 0.12, 9.96]} />
            <meshStandardMaterial color="#DBD7CE" roughness={0.82} />
          </mesh>
          {/* Herringbone Oak Flooring across Living, Kitchen & Dining */}
          <mesh position={[0, 0.13, 0]} receiveShadow>
            <boxGeometry args={[7.22, 0.02, 9.55]} />
            <meshStandardMaterial map={oakFloor} roughness={0.52} />
          </mesh>

          {/* ================= STRUCTURAL PARTY & REAR WALLS ================= */}
          {/* Left party wall (brick outside, gallery plaster inside) */}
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
          {/* Crisp interior gallery plaster linings */}
          <mesh position={[-3.6, 1.8, 0]} receiveShadow>
            <boxGeometry args={[0.03, 3.45, 9.75]} />
            <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.88} />
          </mesh>
          <mesh position={[3.6, 1.8, 0]} receiveShadow>
            <boxGeometry args={[0.03, 3.45, 9.75]} />
            <meshStandardMaterial color={PALETTE.wallPlaster} roughness={0.88} />
          </mesh>

          {/* Rear courtyard wall with glazed terrace openings */}
          <mesh position={[-2.95, 1.8, -4.91]} castShadow receiveShadow>
            <boxGeometry args={[1.7, 3.6, 0.18]} />
            <meshStandardMaterial
              map={brickFrontMaps.map}
              bumpMap={brickFrontMaps.bumpMap}
              bumpScale={0.015}
              roughness={0.84}
            />
          </mesh>
          <mesh position={[0.0, 1.8, -4.91]} castShadow receiveShadow>
            <boxGeometry args={[1.4, 3.6, 0.18]} />
            <meshStandardMaterial color={PALETTE.brickBase} roughness={0.84} />
          </mesh>
          <mesh position={[3.1, 1.8, -4.91]} castShadow receiveShadow>
            <boxGeometry args={[1.2, 3.6, 0.18]} />
            <meshStandardMaterial color={PALETTE.brickBase} roughness={0.84} />
          </mesh>
          {/* Rear glazed windows */}
          <mesh position={[-1.4, 1.8, -4.91]}>
            <boxGeometry args={[1.4, 2.75, 0.04]} />
            <meshPhysicalMaterial color="#D6E0E4" transparent opacity={0.3} roughness={0.08} />
          </mesh>
          <mesh position={[1.6, 1.8, -4.91]}>
            <boxGeometry args={[1.8, 2.75, 0.04]} />
            <meshPhysicalMaterial color="#D6E0E4" transparent opacity={0.3} roughness={0.08} />
          </mesh>

          {/* ================= FRONT FACADE: TIMBER LEFT WING + BRICK RIGHT WING ================= */}
          {!isFrontCutaway && (
            <group>
              {/* LEFT MODERN PROJECTING VOLUME (x: -3.8..-0.4, z to +5.25) */}
              {/* Outer vertical fluted cedar pilaster on far left edge */}
              <FlutedTimberSpan
                position={[-3.66, 1.8, 5.14]}
                width={0.28}
                height={3.6}
                slatWidth={0.048}
                pitch={0.068}
              />
              {/* Right vertical fluted timber column + curved corner wrap */}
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
              {/* Left wing side reveal closure (starts cleanly at z=5.00 to avoid brick z-fighting) */}
              <mesh position={[-3.73, 1.8, 5.13]} castShadow>
                <boxGeometry args={[0.14, 3.6, 0.26]} />
                <meshStandardMaterial color="#B58B5D" roughness={0.62} />
              </mesh>
              {/* Dark steel window frame + huge double-height lower glazing */}
              <mesh position={[-2.22, 1.8, 5.06]}>
                <boxGeometry args={[2.56, 3.45, 0.04]} />
                <meshPhysicalMaterial
                  color="#D2DDE2"
                  transparent
                  opacity={0.28}
                  roughness={0.06}
                  metalness={0.08}
                  reflectivity={0.92}
                />
              </mesh>
              {/* Horizontal & vertical black steel transoms */}
              <mesh position={[-2.22, 0.14, 5.08]}>
                <boxGeometry args={[2.68, 0.08, 0.12]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
              </mesh>
              <mesh position={[-2.22, 3.55, 5.08]}>
                <boxGeometry args={[2.68, 0.08, 0.12]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
              </mesh>
              <mesh position={[-3.48, 1.8, 5.08]}>
                <boxGeometry args={[0.07, 3.52, 0.12]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
              </mesh>
              <mesh position={[-0.96, 1.8, 5.08]}>
                <boxGeometry args={[0.07, 3.52, 0.12]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
              </mesh>

              {/* RIGHT CLASSIC PAINTED-BRICK FACADE (x: -0.4..+3.8, z = +5.0) */}
              {/* Left & right brick piers around tall dining window */}
              <mesh position={[0.25, 1.8, 4.91]} castShadow receiveShadow>
                <boxGeometry args={[1.3, 3.6, 0.22]} />
                <meshStandardMaterial
                  map={brickFrontMaps.map}
                  bumpMap={brickFrontMaps.bumpMap}
                  bumpScale={0.015}
                  roughness={0.84}
                />
              </mesh>
              <mesh position={[3.1, 1.8, 4.91]} castShadow receiveShadow>
                <boxGeometry args={[1.4, 3.6, 0.22]} />
                <meshStandardMaterial
                  map={brickFrontMaps.map}
                  bumpMap={brickFrontMaps.bumpMap}
                  bumpScale={0.015}
                  roughness={0.84}
                />
              </mesh>
              {/* Brick spandrel below window & lintel wall above window */}
              <mesh position={[1.65, 0.42, 4.91]} castShadow receiveShadow>
                <boxGeometry args={[1.55, 0.84, 0.22]} />
                <meshStandardMaterial
                  map={brickFrontMaps.map}
                  bumpMap={brickFrontMaps.bumpMap}
                  bumpScale={0.015}
                  roughness={0.84}
                />
              </mesh>
              <mesh position={[1.65, 3.22, 4.91]} castShadow receiveShadow>
                <boxGeometry args={[1.55, 0.76, 0.22]} />
                <meshStandardMaterial
                  map={brickFrontMaps.map}
                  bumpMap={brickFrontMaps.bumpMap}
                  bumpScale={0.015}
                  roughness={0.84}
                />
              </mesh>
              {/* Moulded stone window sill & lintel */}
              <mesh position={[1.65, 0.85, 5.04]} castShadow>
                <boxGeometry args={[1.76, 0.1, 0.14]} />
                <meshStandardMaterial color={PALETTE.stoneTrim} roughness={0.72} />
              </mesh>
              <mesh position={[1.65, 2.86, 5.04]} castShadow>
                <boxGeometry args={[1.76, 0.14, 0.14]} />
                <meshStandardMaterial color={PALETTE.stoneTrim} roughness={0.72} />
              </mesh>
              {/* Warm timber interior reveal lining visible in window */}
              <mesh position={[0.92, 1.85, 4.9]}>
                <boxGeometry args={[0.05, 1.92, 0.24]} />
                <meshStandardMaterial map={cedarMap} roughness={0.62} />
              </mesh>
              <mesh position={[2.38, 1.85, 4.9]}>
                <boxGeometry args={[0.05, 1.92, 0.24]} />
                <meshStandardMaterial map={cedarMap} roughness={0.62} />
              </mesh>
              {/* Tall Dining Room Window Glazing */}
              <mesh position={[1.65, 1.85, 4.93]}>
                <boxGeometry args={[1.45, 1.92, 0.04]} />
                <meshPhysicalMaterial
                  color="#DCE4E8"
                  transparent
                  opacity={0.26}
                  roughness={0.08}
                  reflectivity={0.85}
                />
              </mesh>
              {/* Subtle window mullion */}
              <mesh position={[1.65, 1.85, 4.96]}>
                <boxGeometry args={[0.04, 1.92, 0.06]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.45} />
              </mesh>
            </group>
          )}

          {/* ================= INTERIOR 1: DOUBLE-HEIGHT LIVING ROOM ================= */}
          <group>
            {/* Textured Wool Rug */}
            <mesh position={[-2.0, 0.15, 1.35]} receiveShadow>
              <boxGeometry args={[2.55, 0.025, 3.6]} />
              <meshStandardMaterial color="#DFDBD2" roughness={0.95} />
            </mesh>

            {/* Cream Boucle L-Sectional Sofa */}
            <group position={[-1.95, 0.16, 1.4]}>
              {/* Main back bench */}
              <mesh position={[-0.78, 0.22, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.92, 0.4, 2.75]} />
                <meshStandardMaterial color={PALETTE.boucle} roughness={0.92} />
              </mesh>
              {/* Backrest cushion */}
              <mesh position={[-1.14, 0.56, 0]} castShadow>
                <boxGeometry args={[0.24, 0.42, 2.75]} />
                <meshStandardMaterial color={PALETTE.boucle} roughness={0.92} />
              </mesh>
              {/* Chaise return */}
              <mesh position={[-0.08, 0.22, -0.92]} castShadow receiveShadow>
                <boxGeometry args={[1.55, 0.4, 0.92]} />
                <meshStandardMaterial color={PALETTE.boucle} roughness={0.92} />
              </mesh>
              {/* Accent throw pillows */}
              <mesh position={[-0.96, 0.56, 0.72]} rotation={[0.1, 0.2, -0.18]} castShadow>
                <boxGeometry args={[0.16, 0.34, 0.36]} />
                <meshStandardMaterial color="#B58E65" roughness={0.88} />
              </mesh>
              <mesh position={[-0.96, 0.56, -0.82]} rotation={[-0.1, -0.15, -0.18]} castShadow>
                <boxGeometry args={[0.16, 0.34, 0.36]} />
                <meshStandardMaterial color="#6D6A64" roughness={0.88} />
              </mesh>
            </group>

            {/* Monolithic Honed Travertine Coffee Table */}
            <group position={[-1.65, 0.16, 1.75]}>
              <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.78, 0.09, 1.25]} />
                <meshStandardMaterial map={travertine} roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.14, -0.35]} castShadow>
                <boxGeometry args={[0.42, 0.24, 0.22]} />
                <meshStandardMaterial map={travertine} roughness={0.48} />
              </mesh>
              <mesh position={[0, 0.14, 0.35]} castShadow>
                <boxGeometry args={[0.42, 0.24, 0.22]} />
                <meshStandardMaterial map={travertine} roughness={0.48} />
              </mesh>
              {/* Architectural monograph book stack */}
              <mesh position={[0.04, 0.35, 0.1]} castShadow>
                <boxGeometry args={[0.28, 0.05, 0.36]} />
                <meshStandardMaterial color="#2C2A27" roughness={0.65} />
              </mesh>
            </group>

            {/* Built-in Walnut Shelving & Media Credenza on Left Party Wall */}
            <group position={[-3.38, 0.16, 1.5]}>
              <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.46, 0.56, 3.1]} />
                <meshStandardMaterial color="#5E432D" roughness={0.55} />
              </mesh>
              {[1.1, 1.65, 2.2].map((sy, idx) => (
                <mesh key={idx} position={[0.04, sy, 0]} castShadow>
                  <boxGeometry args={[0.34, 0.04, 2.8]} />
                  <meshStandardMaterial color="#6E4F36" roughness={0.55} />
                </mesh>
              ))}
            </group>

            {/* Sculpted Indoor Olive Tree in Stone Planter */}
            <group position={[-1.05, 0.16, 3.65]}>
              <mesh position={[0, 0.28, 0]} castShadow>
                <cylinderGeometry args={[0.24, 0.2, 0.56, 18]} />
                <meshStandardMaterial color={PALETTE.stoneTrim} roughness={0.78} />
              </mesh>
              <mesh position={[0, 1.1, 0]} castShadow>
                <cylinderGeometry args={[0.035, 0.055, 1.35, 10]} />
                <meshStandardMaterial color="#6B533E" roughness={0.85} />
              </mesh>
              <mesh position={[0.08, 1.82, 0.05]} castShadow>
                <sphereGeometry args={[0.44, 14, 12]} />
                <meshStandardMaterial color="#6F7D5C" roughness={0.85} />
              </mesh>
              <mesh position={[-0.18, 1.65, -0.12]} castShadow>
                <sphereGeometry args={[0.32, 12, 10]} />
                <meshStandardMaterial color="#7C8A67" roughness={0.85} />
              </mesh>
            </group>

            {/* Suspended Architectural Globe Pendant visible through double-height glass */}
            <group position={[-1.95, 5.2, 2.45]}>
              <mesh position={[0, 0.85, 0]}>
                <cylinderGeometry args={[0.008, 0.008, 1.7, 8]} />
                <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} />
              </mesh>
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.24, 20, 20]} />
                <meshStandardMaterial
                  color="#FFF9ED"
                  emissive="#FFE1B0"
                  emissiveIntensity={1.9}
                  roughness={0.2}
                />
              </mesh>
            </group>
          </group>

          {/* ================= INTERIOR 2: KITCHEN & DINING ================= */}
          <group>
            {/* Monolithic Fluted-Oak & Travertine Waterfall Island */}
            <group position={[1.45, 0.14, -1.65]}>
              <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.35, 0.88, 1.02]} />
                <meshStandardMaterial map={cedarMap} roughness={0.58} />
              </mesh>
              <mesh position={[0, 0.92, 0]} castShadow receiveShadow>
                <boxGeometry args={[2.42, 0.08, 1.08]} />
                <meshStandardMaterial map={travertine} roughness={0.35} />
              </mesh>
              {/* 3 Minimalist Barstools */}
              {[-0.72, 0, 0.72].map((sx, idx) => (
                <group key={idx} position={[sx, 0, 0.78]}>
                  <mesh position={[0, 0.66, 0]} castShadow>
                    <cylinderGeometry args={[0.19, 0.19, 0.06, 16]} />
                    <meshStandardMaterial color="#362C24" roughness={0.58} />
                  </mesh>
                  <mesh position={[0, 0.33, 0]} castShadow>
                    <cylinderGeometry args={[0.025, 0.035, 0.64, 10]} />
                    <meshStandardMaterial color={PALETTE.steelDark} roughness={0.4} metalness={0.5} />
                  </mesh>
                </group>
              ))}
            </group>

            {/* Full-Height Walnut & Charcoal Kitchen Wall along Rear */}
            <group position={[1.6, 0.14, -4.38]}>
              <mesh position={[0, 1.48, 0]} castShadow receiveShadow>
                <boxGeometry args={[3.5, 2.95, 0.68]} />
                <meshStandardMaterial color="#2B2927" roughness={0.55} />
              </mesh>
              {/* Recessed travertine backsplash alcove */}
              <mesh position={[0, 1.32, 0.2]} receiveShadow>
                <boxGeometry args={[2.1, 0.85, 0.34]} />
                <meshStandardMaterial map={travertine} roughness={0.4} />
              </mesh>
              {/* Warm under-cabinet LED glow */}
              <mesh position={[0, 1.72, 0.32]}>
                <boxGeometry args={[2.05, 0.025, 0.04]} />
                <meshStandardMaterial
                  color="#FFF2D6"
                  emissive="#FFD599"
                  emissiveIntensity={2.0}
                />
              </mesh>
            </group>

            {/* 6-Seat Oak Dining Table & Slender Chairs (aligned with front brick window) */}
            <group position={[1.65, 0.14, 1.95]}>
              <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.15, 0.065, 2.3]} />
                <meshStandardMaterial color={PALETTE.oakLight} roughness={0.5} />
              </mesh>
              <mesh position={[0, 0.37, -0.78]} castShadow>
                <boxGeometry args={[0.72, 0.72, 0.12]} />
                <meshStandardMaterial color={PALETTE.oakLight} roughness={0.55} />
              </mesh>
              <mesh position={[0, 0.37, 0.78]} castShadow>
                <boxGeometry args={[0.72, 0.72, 0.12]} />
                <meshStandardMaterial color={PALETTE.oakLight} roughness={0.55} />
              </mesh>
              {/* 6 Minimalist Dining Chairs */}
              {[-0.74, 0.74].map((cx, side) =>
                [-0.7, 0, 0.7].map((cz, row) => (
                  <group key={`${side}-${row}`} position={[cx, 0, cz]}>
                    <mesh position={[0, 0.45, 0]} castShadow>
                      <boxGeometry args={[0.42, 0.06, 0.42]} />
                      <meshStandardMaterial color="#423931" roughness={0.62} />
                    </mesh>
                    <mesh
                      position={[side === 0 ? -0.19 : 0.19, 0.68, 0]}
                      castShadow
                    >
                      <boxGeometry args={[0.05, 0.44, 0.4]} />
                      <meshStandardMaterial color="#423931" roughness={0.62} />
                    </mesh>
                    <mesh position={[0, 0.22, 0]} castShadow>
                      <cylinderGeometry args={[0.025, 0.025, 0.44, 8]} />
                      <meshStandardMaterial color={PALETTE.steelDark} roughness={0.45} />
                    </mesh>
                  </group>
                ))
              )}
              {/* Linear Brushed-Brass Dining Chandelier */}
              {!isCutawayOpen && (
                <group position={[0, 2.45, 0]}>
                  <mesh>
                    <boxGeometry args={[0.05, 0.04, 1.65]} />
                    <meshStandardMaterial
                      color={PALETTE.brass}
                      emissive="#FFDA9E"
                      emissiveIntensity={1.6}
                      metalness={0.65}
                      roughness={0.25}
                    />
                  </mesh>
                </group>
              )}
            </group>
          </group>

          {/* ================= WARM INTERIOR LIGHTING & CEILING ================= */}
          <pointLight
            position={[-1.9, 3.0, 2.1]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 2.2}
            distance={12}
            decay={2}
          />
          <pointLight
            position={[1.65, 2.95, 1.9]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 2.1}
            distance={12}
            decay={2}
          />
          <pointLight
            position={[1.65, 2.95, -2.0]}
            color={PALETTE.warmGlow}
            intensity={interiorGlow * 1.6}
            distance={10}
            decay={2}
          />

          {/* Ceiling slabs: Right wing + Rear-left only (front-left double-height void stays open!) */}
          {!isCutawayOpen && (
            <group>
              {/* Right wing ceiling */}
              <mesh position={[1.7, 3.52, 0]} receiveShadow>
                <boxGeometry args={[4.1, 0.16, 9.8]} />
                <meshStandardMaterial color="#ECE8E0" roughness={0.88} />
              </mesh>
              {/* Rear-left mezzanine ceiling */}
              <mesh position={[-2.05, 3.52, -2.45]} receiveShadow>
                <boxGeometry args={[3.4, 0.16, 4.9]} />
                <meshStandardMaterial color="#ECE8E0" roughness={0.88} />
              </mesh>
            </group>
          )}
        </group>
      )}
    </FloorAssembly>
  );
}

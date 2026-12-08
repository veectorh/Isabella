import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { PALETTE } from './materials/textures';

export function LightingRig() {
  return (
    <>
      <color attach="background" args={[PALETTE.paper]} />
      <fog attach="fog" args={[PALETTE.paper, 36, 82]} />

      {/* Studio daylight sky & glass reflection softboxes */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#FFFFFF"
          position={[0, 14, 6]}
          rotation={[Math.PI / 2.2, 0, 0]}
          scale={[24, 14, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.35}
          color="#F7F4EC"
          position={[-12, 8, 12]}
          rotation={[0, Math.PI / 4, 0]}
          scale={[12, 12, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.95}
          color="#DCE3E8"
          position={[12, 6, -8]}
          rotation={[0, -Math.PI * 0.75, 0]}
          scale={[14, 10, 1]}
        />
      </Environment>

      {/* Soft daylight ambient & hemisphere fill */}
      <hemisphereLight args={['#FAF8F3', '#C9C3B8', 0.72]} />

      {/* Key directional daylight sun with wide frustum covering exploded levels */}
      <directionalLight
        position={[11, 20, 15]}
        intensity={1.55}
        color="#FFF9EF"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-near={1}
        shadow-camera-far={65}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={28}
        shadow-camera-bottom={-6}
      />

      {/* Cool rim fill from left-rear */}
      <directionalLight position={[-12, 11, -9]} intensity={0.42} color="#E6ECEF" />

      {/* Soft architectural ground contact shadow */}
      <ContactShadows
        position={[0, 0.004, 0.8]}
        opacity={0.32}
        scale={28}
        blur={2.2}
        far={12}
        color="#2E2A24"
      />
    </>
  );
}

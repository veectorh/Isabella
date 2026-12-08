import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { LightingRig } from './LightingRig';
import { SitePlinth } from './SitePlinth';
import { GroundFloor } from './floors/GroundFloor';
import { FirstFloor } from './floors/FirstFloor';
import { SecondFloor } from './floors/SecondFloor';
import { RooftopTerrace } from './floors/RooftopTerrace';
import { DimensionOverlay } from './DimensionOverlay';
import { SceneHotspots } from './SceneHotspots';
import { CameraRig } from './CameraRig';
import { CAMERA_PRESETS } from '../data/architecture';

export function ResidenceCanvas() {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{
        position: CAMERA_PRESETS[0].pos,
        fov: 38,
        near: 0.1,
        far: 140,
      }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.02,
      }}
      className="w-full h-full block"
    >
      <Suspense fallback={null}>
        <LightingRig />
        <SitePlinth />
        <GroundFloor />
        <FirstFloor />
        <SecondFloor />
        <RooftopTerrace />
        <DimensionOverlay />
        <SceneHotspots />
        <CameraRig />
      </Suspense>
    </Canvas>
  );
}

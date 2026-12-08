import { useEffect } from 'react';
import { ResidenceCanvas } from './scene/ResidenceCanvas';
import { TopBar } from './components/TopBar';
import { BottomDock } from './components/BottomDock';
import { SpecsDrawer } from './components/SpecsDrawer';
import { Preloader } from './components/Preloader';
import { CAMERA_PRESETS, FLOORS } from './data/architecture';
import { useResidenceStore } from './store/useResidenceStore';

export function App() {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }

      const store = useResidenceStore.getState();

      if (e.key === 'Escape') {
        store.stepBack();
        return;
      }

      if (e.key === 'd' || e.key === 'D') {
        if (store.stage !== 'pov') {
          store.toggleDimensions();
        }
        return;
      }

      const num = Number(e.key);
      if (num >= 1 && num <= 4) {
        if (store.stage === 'exterior') {
          const preset = CAMERA_PRESETS[num - 1];
          if (preset) store.setCameraPreset(preset.id);
        } else if (store.stage === 'exploded') {
          const floor = FLOORS[num - 1];
          if (floor) store.focusFloor(floor.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <main className="relative w-full h-full overflow-hidden bg-[#EAE7E0]">
      <ResidenceCanvas />
      <TopBar />
      <BottomDock />
      <SpecsDrawer />
      <Preloader />
    </main>
  );
}

export default App;

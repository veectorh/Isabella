import { useEffect, useState } from 'react';
import { useResidenceStore } from '../store/useResidenceStore';

export function Preloader() {
  const preloaderDone = useResidenceStore((s) => s.preloaderDone);
  const finishPreloader = useResidenceStore((s) => s.finishPreloader);
  const [progress, setProgress] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    let frame = 0;
    const start = performance.now();
    const duration = 950;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setFading(true);
        setTimeout(() => {
          finishPreloader();
        }, 420);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [finishPreloader]);

  if (preloaderDone) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#EAE7E0] transition-opacity duration-500 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-[260px] text-center">
        <div className="font-mono-tech text-[10px] tracking-[0.26em] uppercase text-[#68635A] mb-2">
          ARCHITECTURAL STUDY · 258 M²
        </div>
        <h1 className="font-serif-display text-5xl tracking-[0.14em] font-medium text-[#1C1B19]">
          homer
        </h1>
        <div className="font-mono-tech text-[10px] tracking-[0.24em] uppercase text-[#68635A] mt-1">
          RESIDENCE
        </div>

        {/* Hairline progress rule */}
        <div className="mt-7 h-px w-full bg-[#1C1B19]/15 relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-[#1C1B19] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between font-mono-tech text-[10px] text-[#68635A]">
          <span>ELEVATION 00–03</span>
          <span>{String(progress).padStart(2, '0')}</span>
        </div>
      </div>
    </div>
  );
}

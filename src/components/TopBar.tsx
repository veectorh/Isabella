import { Layers, Compass, Eye, Ruler, FileText } from 'lucide-react';
import { useResidenceStore } from '../store/useResidenceStore';

export function TopBar() {
  const stage = useResidenceStore((s) => s.stage);
  const showDimensions = useResidenceStore((s) => s.showDimensions);
  const specsOpen = useResidenceStore((s) => s.specsOpen);
  const enterExterior = useResidenceStore((s) => s.enterExterior);
  const enterExploded = useResidenceStore((s) => s.enterExploded);
  const enterStage3Default = useResidenceStore((s) => s.enterStage3Default);
  const toggleDimensions = useResidenceStore((s) => s.toggleDimensions);
  const toggleSpecs = useResidenceStore((s) => s.toggleSpecs);

  return (
    <header className="fixed top-0 inset-x-0 z-30 pointer-events-none px-4 sm:px-7 pt-4 flex items-center justify-between gap-3">
      {/* Brand Wordmark */}
      <button
        type="button"
        onClick={() => enterExterior('front')}
        className="pointer-events-auto monograph-hud px-3.5 py-2 rounded-sm flex items-center gap-2.5 hover:border-[#1C1B19]/35 transition-colors cursor-pointer"
        title="Reset to Front Elevation"
      >
        <span className="font-serif-display text-2xl font-medium tracking-[0.06em] leading-none text-[#1C1B19]">
          homer
        </span>
        <span className="h-3.5 w-px bg-[#1C1B19]/20" />
        <span className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#68635A] hidden sm:inline">
          RESIDENCE
        </span>
      </button>

      {/* Center Stage Switcher */}
      <nav
        aria-label="Exploration Stages"
        className="pointer-events-auto monograph-hud p-1 rounded-sm flex items-center gap-1 shadow-xs"
      >
        <button
          type="button"
          onClick={() => enterExterior('front')}
          className={`px-2.5 sm:px-3.5 py-1.5 rounded-[2px] flex items-center gap-1.5 text-xs transition-colors cursor-pointer ${
            stage === 'exterior'
              ? 'bg-[#1C1B19] text-[#F7F5F0]'
              : 'text-[#68635A] hover:text-[#1C1B19]'
          }`}
        >
          <Compass className="w-3.5 h-3.5" />
          <span className="font-mono-tech text-[10px] tracking-wider uppercase">
            <span className="opacity-60 mr-1 hidden md:inline">01</span>Exterior
          </span>
        </button>

        <button
          type="button"
          onClick={() => enterExploded(null)}
          className={`px-2.5 sm:px-3.5 py-1.5 rounded-[2px] flex items-center gap-1.5 text-xs transition-colors cursor-pointer ${
            stage === 'exploded'
              ? 'bg-[#1C1B19] text-[#F7F5F0]'
              : 'text-[#68635A] hover:text-[#1C1B19]'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span className="font-mono-tech text-[10px] tracking-wider uppercase">
            <span className="opacity-60 mr-1 hidden md:inline">02</span>Exploded
          </span>
        </button>

        <button
          type="button"
          onClick={enterStage3Default}
          className={`px-2.5 sm:px-3.5 py-1.5 rounded-[2px] flex items-center gap-1.5 text-xs transition-colors cursor-pointer ${
            stage === 'pov'
              ? 'bg-[#1C1B19] text-[#F7F5F0]'
              : 'text-[#68635A] hover:text-[#1C1B19]'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span className="font-mono-tech text-[10px] tracking-wider uppercase">
            <span className="opacity-60 mr-1 hidden md:inline">03</span>POV
          </span>
        </button>
      </nav>

      {/* Right Utility Toggles: Dimensions & Specs */}
      <div className="pointer-events-auto flex items-center gap-2">
        <button
          type="button"
          onClick={toggleDimensions}
          disabled={stage === 'pov'}
          title="Toggle Architectural Dimensions (D)"
          className={`monograph-hud px-3 py-2 rounded-sm flex items-center gap-2 transition-colors ${
            stage === 'pov'
              ? 'opacity-40 cursor-not-allowed'
              : 'cursor-pointer hover:border-[#1C1B19]/35'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              showDimensions && stage !== 'pov' ? 'bg-[#B8864B]' : 'bg-[#1C1B19]/25'
            }`}
          />
          <Ruler className="w-3.5 h-3.5 text-[#1C1B19]" />
          <span className="font-mono-tech text-[10px] tracking-wider uppercase text-[#1C1B19] hidden md:inline">
            Dimensions
          </span>
        </button>

        <button
          type="button"
          onClick={toggleSpecs}
          className={`monograph-hud px-3 py-2 rounded-sm flex items-center gap-1.5 transition-colors cursor-pointer ${
            specsOpen
              ? 'bg-[#1C1B19]! text-[#F7F5F0]! border-[#1C1B19]!'
              : 'hover:border-[#1C1B19]/35 text-[#1C1B19]'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span className="font-mono-tech text-[10px] tracking-wider uppercase hidden sm:inline">
            Specs
          </span>
        </button>
      </div>
    </header>
  );
}

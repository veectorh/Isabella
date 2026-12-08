import { X, ArrowRight } from 'lucide-react';
import {
  FLOORS,
  ROOMS,
  TOTAL_AREA_SQM,
  getFloorById,
  getRoomsForFloor,
} from '../data/architecture';
import { useResidenceStore } from '../store/useResidenceStore';

export function SpecsDrawer() {
  const specsOpen = useResidenceStore((s) => s.specsOpen);
  const selectedFloorId = useResidenceStore((s) => s.selectedFloorId);
  const activeRoomId = useResidenceStore((s) => s.activeRoomId);
  const setSpecsOpen = useResidenceStore((s) => s.setSpecsOpen);
  const enterRoom = useResidenceStore((s) => s.enterRoom);
  const focusFloor = useResidenceStore((s) => s.focusFloor);

  if (!specsOpen) return null;

  const focusedFloor = selectedFloorId ? getFloorById(selectedFloorId) : null;
  const displayedFloors = focusedFloor ? [focusedFloor] : FLOORS;

  const handleStepInside = (roomId: (typeof ROOMS)[number]['id']) => {
    enterRoom(roomId);
    if (window.innerWidth < 768) {
      setSpecsOpen(false);
    }
  };

  return (
    <aside
      aria-label="Architectural Specifications"
      className="fixed top-[72px] right-4 sm:right-7 bottom-24 z-30 w-[345px] max-w-[calc(100vw-2rem)] monograph-hud rounded-sm shadow-lg flex flex-col overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 py-3.5 border-b border-[#1C1B19]/12 flex items-start justify-between gap-2">
        <div>
          <div className="font-mono-tech text-[10px] tracking-[0.2em] uppercase text-[#B8864B]">
            ARCHITECTURAL MONOGRAPH
          </div>
          <h2 className="font-serif-display text-2xl font-medium text-[#1C1B19] leading-tight mt-0.5">
            {focusedFloor ? `${focusedFloor.code} · ${focusedFloor.title}` : 'HOMER Residence'}
          </h2>
          <p className="font-mono-tech text-[10px] text-[#68635A] mt-0.5">
            {focusedFloor
              ? `${focusedFloor.areaSqm} m² · Ceiling ${focusedFloor.ceilingHeight} · ${focusedFloor.elevation}`
              : `${TOTAL_AREA_SQM} m² Gross · 4 Levels · ${ROOMS.length} Curated Spaces`}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setSpecsOpen(false)}
          className="p-1.5 rounded-[2px] text-[#68635A] hover:text-[#1C1B19] hover:bg-[#1C1B19]/5 cursor-pointer"
          aria-label="Close specifications"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Filter pill if focused on a single floor */}
      {focusedFloor && (
        <div className="px-4 py-2 border-b border-[#1C1B19]/10 bg-[#1C1B19]/[0.03] flex items-center justify-between">
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#68635A]">
            Filtered to active level
          </span>
          <button
            type="button"
            onClick={() => focusFloor(null)}
            className="font-mono-tech text-[10px] uppercase tracking-wider text-[#B8864B] hover:underline cursor-pointer"
          >
            Show All Levels
          </button>
        </div>
      )}

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto monograph-scroll p-4 space-y-5">
        {displayedFloors.map((floor) => {
          const rooms = getRoomsForFloor(floor.id);
          return (
            <section key={floor.id} className="space-y-3 pb-4 border-b border-[#1C1B19]/10 last:border-b-0">
              <div className="flex items-baseline justify-between">
                <div className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#1C1B19] font-medium">
                  {floor.code} · {floor.title}
                </div>
                <div className="font-mono-tech text-[10px] text-[#68635A]">
                  {floor.areaSqm} m²
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#4A463F]">
                {floor.description}
              </p>

              {/* Material Swatches */}
              <div>
                <div className="font-mono-tech text-[9px] tracking-[0.16em] uppercase text-[#68635A] mb-1.5">
                  Material Palette
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {floor.materials.map((mat) => (
                    <div
                      key={mat.name}
                      className="flex items-center gap-2 p-1.5 rounded-[2px] border border-[#1C1B19]/10 bg-[#FAF8F4]/60"
                    >
                      <span
                        className="w-4 h-4 rounded-[1px] shrink-0 border border-[#1C1B19]/15"
                        style={{ backgroundColor: mat.swatchHex }}
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] font-medium text-[#1C1B19] leading-tight">
                          {mat.name}
                        </div>
                        <div className="text-[9px] text-[#68635A] leading-tight mt-0.5">
                          {mat.finish}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Room Breakdown with one-click POV */}
              <div>
                <div className="font-mono-tech text-[9px] tracking-[0.16em] uppercase text-[#68635A] mb-1.5">
                  Spaces on Level {floor.code}
                </div>
                <div className="space-y-1.5">
                  {rooms.map((room) => {
                    const isActive = activeRoomId === room.id;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => handleStepInside(room.id)}
                        className={`w-full text-left p-2 rounded-[2px] border transition-colors flex items-center justify-between gap-2 cursor-pointer group ${
                          isActive
                            ? 'border-[#B8864B] bg-[#B8864B]/10'
                            : 'border-[#1C1B19]/10 hover:border-[#1C1B19]/35 bg-[#FAF8F4]/65'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-[#1C1B19]">
                              {room.name}
                            </span>
                            <span className="font-mono-tech text-[9px] text-[#68635A]">
                              {room.areaSqm} m²
                            </span>
                          </div>
                          <p className="text-[10px] text-[#68635A] line-clamp-2 mt-0.5 leading-snug">
                            {room.description}
                          </p>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#68635A] group-hover:text-[#B8864B] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </aside>
  );
}

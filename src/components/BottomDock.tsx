import { ArrowLeft, ArrowRight, Layers, Move3d } from 'lucide-react';
import {
  CAMERA_PRESETS,
  FLOORS,
  getFloorById,
  getRoomById,
  getRoomsForFloor,
} from '../data/architecture';
import { useResidenceStore } from '../store/useResidenceStore';

export function BottomDock() {
  const stage = useResidenceStore((s) => s.stage);
  const cameraPreset = useResidenceStore((s) => s.cameraPreset);
  const selectedFloorId = useResidenceStore((s) => s.selectedFloorId);
  const activeRoomId = useResidenceStore((s) => s.activeRoomId);

  const setCameraPreset = useResidenceStore((s) => s.setCameraPreset);
  const enterExploded = useResidenceStore((s) => s.enterExploded);
  const focusFloor = useResidenceStore((s) => s.focusFloor);
  const enterRoom = useResidenceStore((s) => s.enterRoom);
  const stepBack = useResidenceStore((s) => s.stepBack);

  // STAGE 1: EXTERIOR CAMERA PRESETS & EXPLODE CTA
  if (stage === 'exterior') {
    return (
      <div className="fixed bottom-4 inset-x-0 z-30 pointer-events-none px-4 sm:px-7 flex flex-col items-center gap-2">
        <div className="pointer-events-auto monograph-hud p-1.5 rounded-sm shadow-sm flex flex-wrap items-center justify-center gap-1.5 max-w-full">
          <div className="flex items-center gap-1">
            {CAMERA_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setCameraPreset(preset.id)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-[2px] font-mono-tech text-[10px] tracking-wider uppercase transition-colors cursor-pointer ${
                  cameraPreset === preset.id
                    ? 'bg-[#1C1B19] text-[#F7F5F0]'
                    : 'text-[#68635A] hover:text-[#1C1B19] hover:bg-[#1C1B19]/5'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <span className="h-4 w-px bg-[#1C1B19]/15 hidden sm:inline-block" />

          <button
            type="button"
            onClick={() => enterExploded(null)}
            className="px-3.5 py-1.5 rounded-[2px] bg-[#B8864B] hover:bg-[#a1733c] text-[#FAF8F4] font-mono-tech text-[10px] tracking-wider uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Explode Floors</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#68635A] flex items-center gap-2">
          <Move3d className="w-3 h-3 opacity-70" />
          <span>Drag to orbit · Scroll to zoom · Hover any floor</span>
        </div>
      </div>
    );
  }

  // STAGE 2: EXPLODED FLOOR SELECTOR DOCK
  if (stage === 'exploded') {
    const selectedFloor = selectedFloorId ? getFloorById(selectedFloorId) : null;
    const firstRoomOnSelected = selectedFloorId
      ? getRoomsForFloor(selectedFloorId)[0]
      : null;

    return (
      <div className="fixed bottom-4 inset-x-0 z-30 pointer-events-none px-4 sm:px-7 flex flex-col items-center gap-2">
        <div className="pointer-events-auto monograph-hud p-1.5 rounded-sm shadow-sm flex flex-wrap items-center justify-center gap-1.5 max-w-full">
          <button
            type="button"
            onClick={() => focusFloor(null)}
            className={`px-3 py-1.5 rounded-[2px] font-mono-tech text-[10px] tracking-wider uppercase transition-colors cursor-pointer ${
              selectedFloorId === null
                ? 'bg-[#1C1B19] text-[#F7F5F0]'
                : 'text-[#68635A] hover:text-[#1C1B19] hover:bg-[#1C1B19]/5'
            }`}
          >
            All Levels
          </button>

          {FLOORS.map((floor) => {
            const active = selectedFloorId === floor.id;
            return (
              <button
                key={floor.id}
                type="button"
                onClick={() => focusFloor(floor.id)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-[2px] font-mono-tech text-[10px] tracking-wider uppercase flex items-center gap-1.5 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1C1B19] text-[#F7F5F0]'
                    : 'text-[#68635A] hover:text-[#1C1B19] hover:bg-[#1C1B19]/5'
                }`}
              >
                <span className={active ? 'text-[#B8864B]' : 'opacity-60'}>
                  {floor.code}
                </span>
                <span>{floor.title.replace(' Floor', '').replace(' Terrace', '')}</span>
              </button>
            );
          })}

          {firstRoomOnSelected && (
            <>
              <span className="h-4 w-px bg-[#1C1B19]/15 hidden sm:inline-block" />
              <button
                type="button"
                onClick={() => enterRoom(firstRoomOnSelected.id)}
                className="px-3.5 py-1.5 rounded-[2px] bg-[#B8864B] hover:bg-[#a1733c] text-[#FAF8F4] font-mono-tech text-[10px] tracking-wider uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Step Inside</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </>
          )}
        </div>

        <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#68635A]">
          {selectedFloor
            ? `${selectedFloor.title} (${selectedFloor.areaSqm} m²) · Click any room pin to enter POV · Esc to step back`
            : 'Click any floor slab or select a level below to open cutaway'}
        </div>
      </div>
    );
  }

  // STAGE 3: SOLENNE-INSPIRED ROOM BAR FOR CURATED 360° POV
  const activeRoom = activeRoomId ? getRoomById(activeRoomId) : getRoomById('living');
  const activeFloor = getFloorById(activeRoom.floorId);
  const floorRooms = getRoomsForFloor(activeFloor.id);

  return (
    <div className="fixed bottom-4 inset-x-0 z-30 pointer-events-none px-4 sm:px-7 flex flex-col items-center gap-2">
      <div className="pointer-events-auto monograph-hud px-3 py-2 rounded-sm shadow-sm flex flex-wrap items-center justify-between gap-3 w-full max-w-4xl">
        {/* Left: Back to Floor + Active Floor/Room Label */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={stepBack}
            className="px-2.5 py-1.5 rounded-[2px] border border-[#1C1B19]/20 hover:border-[#1C1B19] text-[#1C1B19] font-mono-tech text-[10px] tracking-wider uppercase flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Floor Plan</span>
          </button>

          <div className="leading-tight">
            <div className="font-mono-tech text-[9px] tracking-[0.18em] uppercase text-[#B8864B]">
              LEVEL {activeFloor.code} · {activeFloor.title}
            </div>
            <div className="font-serif-display text-lg font-medium text-[#1C1B19]">
              {activeRoom.name}{' '}
              <span className="font-mono-tech text-[10px] text-[#68635A] font-normal ml-1">
                {activeRoom.areaSqm} m²
              </span>
            </div>
          </div>
        </div>

        {/* Center/Right: Room Switcher Chips + Quick Floor Jumper */}
        <div className="flex flex-wrap items-center gap-1.5">
          {floorRooms.map((room) => {
            const isCurrent = room.id === activeRoom.id;
            return (
              <button
                key={room.id}
                type="button"
                aria-current={isCurrent ? 'true' : undefined}
                onClick={() => enterRoom(room.id)}
                className={`px-2.5 py-1.5 rounded-[2px] font-mono-tech text-[10px] tracking-wider uppercase transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#1C1B19] text-[#F7F5F0]'
                    : 'text-[#68635A] hover:text-[#1C1B19] bg-[#1C1B19]/5 hover:bg-[#1C1B19]/10'
                }`}
              >
                {room.name}
              </button>
            );
          })}

          <span className="h-4 w-px bg-[#1C1B19]/15 mx-0.5 hidden sm:inline-block" />

          {/* Compact floor jumper 00-03 */}
          <div className="flex items-center gap-0.5">
            {FLOORS.map((f) => {
              const isCurrentFloor = f.id === activeFloor.id;
              const targetRoom = getRoomsForFloor(f.id)[0];
              return (
                <button
                  key={f.id}
                  type="button"
                  title={`Jump to ${f.title}`}
                  onClick={() => targetRoom && enterRoom(targetRoom.id)}
                  className={`w-7 h-7 rounded-[2px] font-mono-tech text-[10px] transition-colors cursor-pointer ${
                    isCurrentFloor
                      ? 'border border-[#B8864B] text-[#B8864B] font-medium'
                      : 'text-[#68635A] hover:text-[#1C1B19] hover:bg-[#1C1B19]/5'
                  }`}
                >
                  {f.code}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="font-mono-tech text-[10px] tracking-[0.14em] uppercase text-[#68635A]">
        Drag anywhere to look 360° · Press Esc to exit POV
      </div>
    </div>
  );
}

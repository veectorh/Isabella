import { Html } from '@react-three/drei';
import { ArrowRight } from 'lucide-react';
import { getFloorById, getRoomsForFloor } from '../data/architecture';
import { useResidenceStore } from '../store/useResidenceStore';

export function SceneHotspots() {
  const stage = useResidenceStore((s) => s.stage);
  const hoveredFloorId = useResidenceStore((s) => s.hoveredFloorId);
  const selectedFloorId = useResidenceStore((s) => s.selectedFloorId);
  const enterExploded = useResidenceStore((s) => s.enterExploded);
  const enterRoom = useResidenceStore((s) => s.enterRoom);

  // Stage 1: Solenne-style hairline floor callout card on hover
  if (stage === 'exterior' && hoveredFloorId) {
    const floor = getFloorById(hoveredFloorId);
    const floorRooms = getRoomsForFloor(hoveredFloorId);

    return (
      <Html
        position={floor.calloutAnchor}
        center={false}
        style={{ pointerEvents: 'auto' }}
      >
        <div className="flex items-center -translate-y-1/2">
          <div className="w-8 h-px bg-[#1C1B19]/60 hairline-reveal shrink-0" />
          <button
            type="button"
            onClick={() => enterExploded(floor.id)}
            className="monograph-hud group text-left px-3.5 py-2.5 rounded-sm shadow-sm hover:border-[#B8864B] transition-colors cursor-pointer min-w-[205px]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#B8864B]">
                LEVEL {floor.code} · {floor.elevation}
              </span>
              <span className="font-mono-tech text-[10px] text-[#68635A]">
                {floor.areaSqm} m²
              </span>
            </div>
            <div className="font-serif-display text-lg font-medium leading-tight text-[#1C1B19] mt-0.5">
              {floor.title}
            </div>
            <div className="text-[11px] text-[#68635A] mt-0.5 truncate">
              {floorRooms.map((r) => r.name).join(' · ')}
            </div>
            <div className="mt-1.5 flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#1C1B19] group-hover:text-[#B8864B] transition-colors">
              <span>Explore Floor</span>
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </div>
          </button>
        </div>
      </Html>
    );
  }

  // Stage 2: Pulsing 3D room hotspot pins when a floor is focused
  if (stage === 'exploded' && selectedFloorId) {
    const floor = getFloorById(selectedFloorId);
    const rooms = getRoomsForFloor(selectedFloorId);
    const floorWorldY = floor.baseY + floor.explodeY;

    return (
      <group>
        {rooms.map((room, idx) => (
          <Html
            key={room.id}
            position={[
              room.pinLocalPos[0],
              floorWorldY + room.pinLocalPos[1],
              room.pinLocalPos[2],
            ]}
            center
            style={{ pointerEvents: 'auto' }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                enterRoom(room.id);
              }}
              className="group relative flex items-center gap-2 cursor-pointer focus:outline-none"
              aria-label={`Enter POV in ${room.name}`}
            >
              {/* Pulsing architectural target circle */}
              <span className="relative flex h-7 w-7 items-center justify-center">
                <span className="pin-pulse-ring absolute inset-0 rounded-full border border-[#B8864B] bg-[#B8864B]/20" />
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#1C1B19] text-[#F7F5F0] font-mono-tech text-[10px] shadow-md ring-2 ring-[#F7F5F0]/90 group-hover:bg-[#B8864B] transition-colors">
                  0{idx + 1}
                </span>
              </span>

              {/* Crisp editorial pin pill */}
              <span className="monograph-hud px-2.5 py-1 rounded-sm shadow-sm text-left whitespace-nowrap group-hover:border-[#B8864B] transition-all">
                <span className="block text-[11px] font-medium text-[#1C1B19] leading-tight">
                  {room.name}
                </span>
                <span className="block font-mono-tech text-[9px] text-[#68635A] uppercase tracking-wider">
                  {room.areaSqm} m² · Enter POV →
                </span>
              </span>
            </button>
          </Html>
        ))}
      </group>
    );
  }

  return null;
}

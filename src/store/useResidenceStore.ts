import { create } from 'zustand';
import {
  CameraPresetId,
  ExperienceStage,
  FloorId,
  RoomId,
  getRoomById,
  getRoomsForFloor,
} from '../data/architecture';

interface ResidenceState {
  preloaderDone: boolean;
  stage: ExperienceStage;
  cameraPreset: CameraPresetId | 'custom';
  hoveredFloorId: FloorId | null;
  selectedFloorId: FloorId | null;
  activeRoomId: RoomId | null;
  showDimensions: boolean;
  specsOpen: boolean;
  transitionId: number;

  finishPreloader: () => void;
  setCameraPreset: (preset: CameraPresetId) => void;
  setCustomCamera: () => void;
  setHoveredFloor: (floorId: FloorId | null) => void;
  enterExterior: (preset?: CameraPresetId) => void;
  enterExploded: (floorId?: FloorId | null) => void;
  focusFloor: (floorId: FloorId | null) => void;
  enterRoom: (roomId: RoomId) => void;
  enterStage3Default: () => void;
  stepBack: () => void;
  toggleDimensions: () => void;
  setSpecsOpen: (open: boolean) => void;
  toggleSpecs: () => void;
}

export const useResidenceStore = create<ResidenceState>((set, get) => ({
  preloaderDone: false,
  stage: 'exterior',
  cameraPreset: 'front',
  hoveredFloorId: null,
  selectedFloorId: null,
  activeRoomId: null,
  showDimensions: true,
  specsOpen: false,
  transitionId: 1,

  finishPreloader: () => set({ preloaderDone: true }),

  setCameraPreset: (preset) =>
    set((s) => ({
      stage: 'exterior',
      cameraPreset: preset,
      hoveredFloorId: null,
      selectedFloorId: null,
      activeRoomId: null,
      transitionId: s.transitionId + 1,
    })),

  setCustomCamera: () =>
    set((s) => (s.cameraPreset === 'custom' ? s : { cameraPreset: 'custom' })),

  setHoveredFloor: (floorId) => set({ hoveredFloorId: floorId }),

  enterExterior: (preset = 'front') =>
    set((s) => ({
      stage: 'exterior',
      cameraPreset: preset,
      hoveredFloorId: null,
      selectedFloorId: null,
      activeRoomId: null,
      transitionId: s.transitionId + 1,
    })),

  enterExploded: (floorId = null) =>
    set((s) => ({
      stage: 'exploded',
      hoveredFloorId: null,
      selectedFloorId: floorId,
      activeRoomId: null,
      transitionId: s.transitionId + 1,
    })),

  focusFloor: (floorId) =>
    set((s) => ({
      stage: 'exploded',
      hoveredFloorId: null,
      selectedFloorId: floorId,
      activeRoomId: null,
      transitionId: s.transitionId + 1,
    })),

  enterRoom: (roomId) => {
    const room = getRoomById(roomId);
    set((s) => ({
      stage: 'pov',
      hoveredFloorId: null,
      selectedFloorId: room.floorId,
      activeRoomId: roomId,
      transitionId: s.transitionId + 1,
    }));
  },

  enterStage3Default: () => {
    const { selectedFloorId, activeRoomId } = get();
    if (activeRoomId) {
      get().enterRoom(activeRoomId);
      return;
    }
    if (selectedFloorId) {
      const floorRooms = getRoomsForFloor(selectedFloorId);
      if (floorRooms.length > 0) {
        get().enterRoom(floorRooms[0].id);
        return;
      }
    }
    get().enterRoom('living');
  },

  stepBack: () => {
    const { stage, selectedFloorId, activeRoomId, specsOpen } = get();
    if (specsOpen) {
      set({ specsOpen: false });
      return;
    }
    if (stage === 'pov') {
      const floorId = activeRoomId ? getRoomById(activeRoomId).floorId : selectedFloorId ?? 'first';
      set((s) => ({
        stage: 'exploded',
        selectedFloorId: floorId,
        activeRoomId: null,
        transitionId: s.transitionId + 1,
      }));
      return;
    }
    if (stage === 'exploded' && selectedFloorId) {
      set((s) => ({
        selectedFloorId: null,
        transitionId: s.transitionId + 1,
      }));
      return;
    }
    if (stage === 'exploded') {
      set((s) => ({
        stage: 'exterior',
        cameraPreset: 'front',
        selectedFloorId: null,
        transitionId: s.transitionId + 1,
      }));
    }
  },

  toggleDimensions: () => set((s) => ({ showDimensions: !s.showDimensions })),

  setSpecsOpen: (open) => set({ specsOpen: open }),

  toggleSpecs: () => set((s) => ({ specsOpen: !s.specsOpen })),
}));

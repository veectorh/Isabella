export const BUILDING_WIDTH = 7.6; // x: -3.8 to +3.8
export const BUILDING_DEPTH = 10.0; // z: -5.0 to +5.0
export const WING_SPLIT_X = -0.4; // Left timber wing (-3.8..-0.4 = 3.4m), Right brick wing (-0.4..+3.8 = 4.2m)
export const FLOOR_HEIGHT = 3.6;
export const TIMBER_PROJECT_Z = 0.25; // Left modern wing projects +0.25m to z=+5.25

export type FloorId = 'ground' | 'first' | 'second' | 'roof';
export type RoomId =
  | 'garage'
  | 'gym'
  | 'foyer'
  | 'living'
  | 'kitchen'
  | 'suite'
  | 'bath'
  | 'study'
  | 'rooftop';

export type CameraPresetId = 'front' | 'upper-left' | 'upper-right' | 'rear';
export type ExperienceStage = 'exterior' | 'exploded' | 'pov';

export interface CameraView {
  pos: [number, number, number];
  target: [number, number, number];
}

export interface CameraPreset extends CameraView {
  id: CameraPresetId;
  label: string;
}

export interface MaterialSwatch {
  name: string;
  swatchHex: string;
  finish: string;
}

export interface FloorSpec {
  id: FloorId;
  code: string;
  title: string;
  subtitle: string;
  elevation: string;
  baseY: number;
  explodeY: number;
  height: number;
  areaSqm: number;
  ceilingHeight: string;
  description: string;
  focusCam: CameraView;
  calloutAnchor: [number, number, number];
  materials: MaterialSwatch[];
}

export interface RoomSpec {
  id: RoomId;
  floorId: FloorId;
  name: string;
  areaSqm: number;
  description: string;
  pinLocalPos: [number, number, number];
  povPos: [number, number, number];
  povLookAt: [number, number, number];
}

export const CAMERA_PRESETS: CameraPreset[] = [
  {
    id: 'front',
    label: 'Front',
    pos: [1.0, 6.1, 26.4],
    target: [0, 5.2, 0],
  },
  {
    id: 'upper-left',
    label: 'Upper Left',
    pos: [-18.0, 13.4, 18.4],
    target: [0, 5.6, 0],
  },
  {
    id: 'upper-right',
    label: 'Upper Right',
    pos: [18.4, 13.4, 18.4],
    target: [0, 5.6, 0],
  },
  {
    id: 'rear',
    label: 'Rear',
    pos: [11.5, 10.6, -21.5],
    target: [0, 5.6, 0],
  },
];

export const EXPLODED_OVERVIEW_CAMERA: CameraView = {
  pos: [21.5, 19.2, 34.0],
  target: [0, 10.1, 0],
};

export const FLOORS: FloorSpec[] = [
  {
    id: 'ground',
    code: '00',
    title: 'Ground Floor',
    subtitle: 'Garage · Home Gym · Entry Foyer',
    elevation: '+0.00 m',
    baseY: 0,
    explodeY: 0,
    height: 3.6,
    areaSqm: 72,
    ceilingHeight: '3.35 m',
    description:
      'Anchored behind a matte-black steel portal and the signature homer fascia, the ground plane balances a glazed single-car collector garage with a smoked-oak private gym and travertine stair foyer.',
    focusCam: {
      pos: [8.6, 9.4, 11.4],
      target: [0, 1.35, 0.2],
    },
    calloutAnchor: [4.05, 1.8, 5.05],
    materials: [
      { name: 'Matte Blackened Steel', swatchHex: '#1E2022', finish: 'Powder-coated portal' },
      { name: 'Polished Slate Concrete', swatchHex: '#43464A', finish: 'Honed garage slab' },
      { name: 'Smoked European Oak', swatchHex: '#7A5B40', finish: 'Brushed gym planks' },
      { name: 'Honed Travertine', swatchHex: '#DFD8CC', finish: 'Foyer slab tile' },
    ],
  },
  {
    id: 'first',
    code: '01',
    title: 'First Floor',
    subtitle: 'Double-Height Living · Kitchen & Dining',
    elevation: '+3.60 m',
    baseY: 3.6,
    explodeY: 2.8,
    height: 3.6,
    areaSqm: 70,
    ceilingHeight: '3.40 m / 6.90 m',
    description:
      'The primary entertaining level splits cleanly across the dual facade: a 6.9 m double-height glazed living salon wrapped in fluted cedar on the west, paired with a fluted-oak island kitchen and dining gallery on the east.',
    focusCam: {
      pos: [8.6, 15.8, 11.4],
      target: [0, 7.8, 0.2],
    },
    calloutAnchor: [4.05, 5.4, 5.05],
    materials: [
      { name: 'Fluted Western Cedar', swatchHex: '#C49A6C', finish: 'Vertical slat wrap' },
      { name: 'Herringbone Light Oak', swatchHex: '#CBB18D', finish: 'Matte oil parquet' },
      { name: 'Natural Cream Bouclé', swatchHex: '#EFECE6', finish: 'Upholstered seating' },
      { name: 'Painted Heritage Brick', swatchHex: '#D6D3CC', finish: 'Lime-washed masonry' },
    ],
  },
  {
    id: 'second',
    code: '02',
    title: 'Second Floor',
    subtitle: 'Primary Suite · Spa Bath · Mezzanine',
    elevation: '+7.20 m',
    baseY: 7.2,
    explodeY: 5.6,
    height: 3.6,
    areaSqm: 54,
    ceilingHeight: '3.25 m',
    description:
      'A cantilevered mezzanine study overlooks the double-height living atrium behind frameless glass, while the historic brick wing houses the primary bedroom with wrought-iron Juliet balcony and a travertine wet-room bath.',
    focusCam: {
      pos: [8.6, 22.2, 11.4],
      target: [0, 14.2, 0.2],
    },
    calloutAnchor: [4.05, 9.0, 5.05],
    materials: [
      { name: 'Wrought-Iron & Bronze', swatchHex: '#242422', finish: 'Juliet balustrade' },
      { name: 'Limestone Cornice Trim', swatchHex: '#DCD8CE', finish: 'Carved dentil mould' },
      { name: 'Vein-Cut Travertine', swatchHex: '#DBD3C5', finish: 'Wet-room & tub' },
      { name: 'Warm Natural Linen', swatchHex: '#E5DFD5', finish: 'Primary suite textiles' },
    ],
  },
  {
    id: 'roof',
    code: '03',
    title: 'Rooftop Terrace',
    subtitle: 'Teak Deck · Pergola · Fire-Pit Lounge',
    elevation: '+10.80 m',
    baseY: 10.8,
    explodeY: 8.4,
    height: 1.4,
    areaSqm: 62,
    ceilingHeight: 'Open Sky',
    description:
      'Recessed behind the classical dentil cornice and a low-iron glass wind-guard, the rooftop sanctuary pairs warm teak decking and a cedar-slat pergola with a sunken travertine fire-pit lounge.',
    focusCam: {
      pos: [8.8, 27.6, 11.4],
      target: [0, 20.0, 0],
    },
    calloutAnchor: [4.05, 11.6, 5.05],
    materials: [
      { name: 'Oiled Outdoor Teak', swatchHex: '#A67C52', finish: 'Slatted deck boards' },
      { name: 'Architectural Cedar', swatchHex: '#BE9262', finish: 'Pergola louvers' },
      { name: 'Charcoal Planter Steel', swatchHex: '#252729', finish: 'Weathering trim' },
      { name: 'Low-Iron Acoustic Glass', swatchHex: '#DCE5E8', finish: 'Recessed wind-guard' },
    ],
  },
];

export const ROOMS: RoomSpec[] = [
  {
    id: 'garage',
    floorId: 'ground',
    name: 'Private Garage',
    areaSqm: 31,
    description:
      'Street-facing collector bay beneath the homer fascia with honed concrete flooring, ribbed acoustic walls, linear LED coves, and dedicated EV charging.',
    pinLocalPos: [-2.1, 1.45, 0.4],
    povPos: [-3.18, 1.48, 4.18],
    povLookAt: [-1.85, 0.85, -0.35],
  },
  {
    id: 'gym',
    floorId: 'ground',
    name: 'Home Gym',
    areaSqm: 24,
    description:
      'Private training studio lined in smoked oak planks and acoustic timber slats, outfitted with a matte-black power rack, bench, dumbbell gallery, and treadmill.',
    pinLocalPos: [1.75, 1.45, 2.25],
    povPos: [2.85, 1.62, 3.7],
    povLookAt: [0.7, 1.35, 1.0],
  },
  {
    id: 'foyer',
    floorId: 'ground',
    name: 'Entry Foyer',
    areaSqm: 17,
    description:
      'Travertine reception gallery featuring a sculptural floating oak-and-steel staircase ascending through the core toward the courtyard doors.',
    pinLocalPos: [1.65, 1.45, -2.5],
    povPos: [0.35, 1.62, -0.65],
    povLookAt: [2.35, 1.75, -3.5],
  },
  {
    id: 'living',
    floorId: 'first',
    name: 'Double-Height Living',
    areaSqm: 33,
    description:
      'Soaring 6.9 m glazed front salon anchored by a cream bouclé sectional, travertine coffee plinth, globe pendant, and views up to the mezzanine study.',
    pinLocalPos: [-2.1, 1.65, 1.2],
    povPos: [-2.95, 5.22, -0.85],
    povLookAt: [-1.65, 6.25, 3.8],
  },
  {
    id: 'kitchen',
    floorId: 'first',
    name: 'Kitchen & Dining',
    areaSqm: 37,
    description:
      'Monolithic fluted-oak and travertine waterfall island paired with concealed walnut cabinetry and a 6-seat oak dining room beside the tall brick window.',
    pinLocalPos: [1.75, 1.65, 0.3],
    povPos: [2.85, 5.22, 3.55],
    povLookAt: [0.85, 4.9, -2.0],
  },
  {
    id: 'suite',
    floorId: 'second',
    name: 'Primary Suite',
    areaSqm: 26,
    description:
      'Serene street-facing bedroom centered on a fluted-oak headboard wall and linen platform bed, opening directly onto the wrought-iron Juliet balcony.',
    pinLocalPos: [1.75, 1.65, 2.25],
    povPos: [0.25, 8.82, 0.45],
    povLookAt: [2.1, 8.55, 4.3],
  },
  {
    id: 'bath',
    floorId: 'second',
    name: 'Ensuite Spa Bath',
    areaSqm: 14,
    description:
      'Vein-cut travertine wet room centered around a sculpted oval soaking tub, backlit dual round mirrors, floating oak vanity, and frameless rain shower.',
    pinLocalPos: [1.75, 1.65, -2.55],
    povPos: [0.25, 8.82, -1.05],
    povLookAt: [2.35, 8.35, -3.6],
  },
  {
    id: 'study',
    floorId: 'second',
    name: 'Mezzanine Study',
    areaSqm: 14,
    description:
      'Cantilevered walnut workspace perched behind a frameless glass balustrade, looking through the upper double-height fluted-timber window bay.',
    pinLocalPos: [-2.1, 1.65, -2.35],
    povPos: [-2.8, 8.82, -3.75],
    povLookAt: [-1.65, 8.35, 3.5],
  },
  {
    id: 'rooftop',
    floorId: 'roof',
    name: 'Rooftop Lounge',
    areaSqm: 62,
    description:
      'Open-air teak terrace sheltered by a cedar-slat pergola, modular lounge seating around a travertine fire-pit, and architectural perimeter planters.',
    pinLocalPos: [0.0, 1.15, 0.2],
    povPos: [-2.45, 12.42, 3.45],
    povLookAt: [1.0, 11.75, -2.4],
  },
];

export const TOTAL_AREA_SQM = FLOORS.reduce((sum, f) => sum + f.areaSqm, 0);

export function getFloorById(id: FloorId): FloorSpec {
  const found = FLOORS.find((f) => f.id === id);
  if (!found) throw new Error(`Unknown floor id: ${id}`);
  return found;
}

export function getRoomById(id: RoomId): RoomSpec {
  const found = ROOMS.find((r) => r.id === id);
  if (!found) throw new Error(`Unknown room id: ${id}`);
  return found;
}

export function getRoomsForFloor(floorId: FloorId): RoomSpec[] {
  return ROOMS.filter((r) => r.floorId === floorId);
}

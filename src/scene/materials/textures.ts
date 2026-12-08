import * as THREE from 'three';

export const PALETTE = {
  paper: '#EAE7E0',
  steelDark: '#1E2022',
  steelFrame: '#232629',
  stoneTrim: '#DCD8CE',
  brickBase: '#D6D3CC',
  wallPlaster: '#F1EFEA',
  wallWarm: '#E9E4DA',
  cedar: '#C59A6C',
  oakLight: '#CBB18D',
  oakSmoked: '#7A5B40',
  travertine: '#DED6C8',
  boucle: '#EFECE6',
  concrete: '#474A4E',
  brass: '#B8864B',
  warmGlow: '#FFD199',
  glassTint: '#B9C7CE',
};

interface BrickMaps {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

let cachedBrickMaps: BrickMaps | null = null;
let cachedCedar: THREE.CanvasTexture | null = null;
let cachedHerringbone: THREE.CanvasTexture | null = null;
let cachedSmokedOak: THREE.CanvasTexture | null = null;
let cachedTravertine: THREE.CanvasTexture | null = null;
let cachedCobble: THREE.CanvasTexture | null = null;
let cachedTeak: THREE.CanvasTexture | null = null;
let cachedHomerFascia: THREE.CanvasTexture | null = null;

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas context unavailable');
  return [canvas, ctx];
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  srgb = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

// Deterministic pseudo-random helper for repeatable procedural materials
function hash(i: number, j: number): number {
  const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function getPaintedBrickMaps(repeatX = 2.4, repeatY = 2.2): BrickMaps {
  if (!cachedBrickMaps) {
    const size = 1024;
    const [cCanvas, cCtx] = makeCanvas(size, size);
    const [bCanvas, bCtx] = makeCanvas(size, size);

    // Mortar base
    cCtx.fillStyle = '#BEB9B0';
    cCtx.fillRect(0, 0, size, size);
    bCtx.fillStyle = '#3A3A3A';
    bCtx.fillRect(0, 0, size, size);

    const rows = 24;
    const cols = 10;
    const rowH = size / rows;
    const colW = size / cols;
    const mortar = 3.5;

    for (let r = 0; r < rows; r++) {
      const offset = r % 2 === 1 ? colW * 0.5 : 0;
      for (let c = -1; c <= cols; c++) {
        const x = c * colW + offset;
        const y = r * rowH;
        const v = hash(c + 10, r + 3);
        const shade = Math.round(212 + (v - 0.5) * 14);
        const warmShift = Math.round((hash(r, c) - 0.5) * 5);

        cCtx.fillStyle = `rgb(${shade + 2}, ${shade}, ${shade - 5 + warmShift})`;
        cCtx.fillRect(x + mortar * 0.5, y + mortar * 0.5, colW - mortar, rowH - mortar);

        const bumpVal = Math.round(195 + (v - 0.5) * 30);
        bCtx.fillStyle = `rgb(${bumpVal}, ${bumpVal}, ${bumpVal})`;
        bCtx.fillRect(x + mortar * 0.5, y + mortar * 0.5, colW - mortar, rowH - mortar);
      }
    }

    // Subtle limewash weather grain
    for (let i = 0; i < 4500; i++) {
      const gx = hash(i, 1) * size;
      const gy = hash(i, 2) * size;
      cCtx.fillStyle = hash(i, 3) > 0.5 ? 'rgba(255,255,255,0.035)' : 'rgba(60,55,48,0.03)';
      cCtx.fillRect(gx, gy, 3, 2);
    }

    cachedBrickMaps = {
      map: finalizeTexture(cCanvas, 1, 1, true),
      bumpMap: finalizeTexture(bCanvas, 1, 1, false),
    };
  }

  const map = cachedBrickMaps.map.clone();
  map.repeat.set(repeatX, repeatY);
  map.needsUpdate = true;

  const bumpMap = cachedBrickMaps.bumpMap.clone();
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

export function getCedarWoodTexture(): THREE.CanvasTexture {
  if (!cachedCedar) {
    const [canvas, ctx] = makeCanvas(512, 512);
    ctx.fillStyle = '#C59A6C';
    ctx.fillRect(0, 0, 512, 512);

    for (let x = 0; x < 512; x += 2) {
      const v = hash(x, 7);
      ctx.fillStyle = v > 0.5 ? 'rgba(145, 98, 56, 0.14)' : 'rgba(225, 192, 152, 0.12)';
      ctx.fillRect(x, 0, 2, 512);
    }

    for (let i = 0; i < 180; i++) {
      const gx = hash(i, 12) * 512;
      const gy = hash(i, 19) * 512;
      const len = 40 + hash(i, 23) * 140;
      ctx.fillStyle = 'rgba(110, 72, 38, 0.16)';
      ctx.fillRect(gx, gy, 1.5, len);
    }

    cachedCedar = finalizeTexture(canvas, 1, 1, true);
  }
  return cachedCedar;
}

export function getHerringboneOakTexture(repeatX = 4, repeatY = 4): THREE.CanvasTexture {
  if (!cachedHerringbone) {
    const size = 512;
    const [canvas, ctx] = makeCanvas(size, size);
    ctx.fillStyle = '#C9AF8B';
    ctx.fillRect(0, 0, size, size);

    const step = 64;
    for (let y = -size; y < size * 2; y += step / 2) {
      for (let x = -size; x < size * 2; x += step) {
        const v = hash(x * 0.1, y * 0.1);
        const l = Math.round(188 + (v - 0.5) * 18);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((x / step + y / (step / 2)) % 2 === 0 ? Math.PI / 4 : -Math.PI / 4);
        ctx.fillStyle = `rgb(${l + 14}, ${l - 5}, ${l - 34})`;
        ctx.fillRect(-step * 0.45, -10, step * 0.9, 20);
        ctx.strokeStyle = 'rgba(92, 68, 42, 0.25)';
        ctx.lineWidth = 1;
        ctx.strokeRect(-step * 0.45, -10, step * 0.9, 20);
        ctx.restore();
      }
    }

    cachedHerringbone = finalizeTexture(canvas, 1, 1, true);
  }
  const tex = cachedHerringbone.clone();
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

export function getSmokedOakTexture(repeatX = 3, repeatY = 3): THREE.CanvasTexture {
  if (!cachedSmokedOak) {
    const size = 512;
    const [canvas, ctx] = makeCanvas(size, size);
    ctx.fillStyle = '#795B40';
    ctx.fillRect(0, 0, size, size);

    const planks = 8;
    const plankW = size / planks;
    for (let i = 0; i < planks; i++) {
      const v = hash(i, 41);
      const r = Math.round(118 + (v - 0.5) * 16);
      const g = Math.round(88 + (v - 0.5) * 12);
      const b = Math.round(62 + (v - 0.5) * 10);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(i * plankW + 1, 0, plankW - 2, size);

      for (let s = 0; s < 24; s++) {
        ctx.fillStyle = 'rgba(42, 28, 16, 0.14)';
        ctx.fillRect(i * plankW + hash(i, s) * plankW, hash(s, i) * size, 1.5, 90);
      }
    }

    cachedSmokedOak = finalizeTexture(canvas, 1, 1, true);
  }
  const tex = cachedSmokedOak.clone();
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

export function getTravertineTexture(repeatX = 2, repeatY = 2): THREE.CanvasTexture {
  if (!cachedTravertine) {
    const size = 512;
    const [canvas, ctx] = makeCanvas(size, size);
    ctx.fillStyle = '#DED6C8';
    ctx.fillRect(0, 0, size, size);

    for (let y = 0; y < size; y += 3) {
      const v = hash(y, 99);
      ctx.fillStyle =
        v > 0.5 ? 'rgba(182, 171, 152, 0.14)' : 'rgba(246, 242, 234, 0.18)';
      ctx.fillRect(0, y, size, 2 + v * 2);
    }

    // Large architectural slab joints
    ctx.strokeStyle = 'rgba(120, 110, 96, 0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, 254, 254);
    ctx.strokeRect(257, 1, 254, 254);
    ctx.strokeRect(1, 257, 254, 254);
    ctx.strokeRect(257, 257, 254, 254);

    cachedTravertine = finalizeTexture(canvas, 1, 1, true);
  }
  const tex = cachedTravertine.clone();
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

export function getCobbleSidewalkTexture(repeatX = 5, repeatY = 2.5): THREE.CanvasTexture {
  if (!cachedCobble) {
    const size = 512;
    const [canvas, ctx] = makeCanvas(size, size);
    ctx.fillStyle = '#A9A59D';
    ctx.fillRect(0, 0, size, size);

    const rows = 8;
    const cols = 6;
    const rh = size / rows;
    const cw = size / cols;
    for (let r = 0; r < rows; r++) {
      const off = r % 2 === 1 ? cw * 0.5 : 0;
      for (let c = -1; c <= cols; c++) {
        const v = hash(c + 5, r + 11);
        const lum = Math.round(196 + (v - 0.5) * 20);
        ctx.fillStyle = `rgb(${lum + 2}, ${lum}, ${lum - 4})`;
        ctx.fillRect(c * cw + off + 2.5, r * rh + 2.5, cw - 5, rh - 5);
      }
    }

    cachedCobble = finalizeTexture(canvas, 1, 1, true);
  }
  const tex = cachedCobble.clone();
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

export function getTeakDeckTexture(repeatX = 3, repeatY = 3): THREE.CanvasTexture {
  if (!cachedTeak) {
    const size = 512;
    const [canvas, ctx] = makeCanvas(size, size);
    ctx.fillStyle = '#9F754C';
    ctx.fillRect(0, 0, size, size);

    const slats = 14;
    const sw = size / slats;
    for (let i = 0; i < slats; i++) {
      const v = hash(i, 61);
      const r = Math.round(162 + (v - 0.5) * 18);
      const g = Math.round(119 + (v - 0.5) * 14);
      const b = Math.round(78 + (v - 0.5) * 10);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(i * sw + 2, 0, sw - 4, size);

      ctx.fillStyle = '#3B2D20';
      ctx.fillRect(i * sw, 0, 2, size);
    }

    cachedTeak = finalizeTexture(canvas, 1, 1, true);
  }
  const tex = cachedTeak.clone();
  tex.repeat.set(repeatX, repeatY);
  tex.needsUpdate = true;
  return tex;
}

export function getHomerFasciaTexture(): THREE.CanvasTexture {
  if (!cachedHomerFascia) {
    const [canvas, ctx] = makeCanvas(1024, 256);
    ctx.fillStyle = '#1B1D1F';
    ctx.fillRect(0, 0, 1024, 256);

    // Subtle brushed steel horizontal sheen
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, 'rgba(255,255,255,0.04)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0)');
    grad.addColorStop(1, 'rgba(0,0,0,0.18)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 256);

    ctx.fillStyle = '#ECEAE3';
    ctx.font = '500 84px "DM Sans", -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Widely tracked lowercase "homer" matching reference fascia
    const letters = ['h', 'o', 'm', 'e', 'r'];
    const spacing = 74;
    const startX = 512 - ((letters.length - 1) * spacing) / 2;
    letters.forEach((ch, idx) => {
      ctx.fillText(ch, startX + idx * spacing, 132);
    });

    cachedHomerFascia = finalizeTexture(canvas, 1, 1, true);
    cachedHomerFascia.wrapS = THREE.ClampToEdgeWrapping;
    cachedHomerFascia.wrapT = THREE.ClampToEdgeWrapping;
  }
  return cachedHomerFascia;
}

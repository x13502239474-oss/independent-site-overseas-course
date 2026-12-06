import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcInput = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(crcInput), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0;
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    chunk('IHDR', ihdr),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function sdRoundedRect(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - hw + r;
  const dy = Math.abs(py - cy) - hh + r;
  const qx = Math.max(dx, 0);
  const qy = Math.max(dy, 0);
  return Math.hypot(qx, qy) + Math.min(Math.max(dx, dy), 0) - r;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function sampleBrandGradient(u, v) {
  // Deep Ocean Navy (#0F2942) -> Tech Blue (#1D63ED) -> Sky (#0EA5E9)
  const t = Math.max(0, Math.min(1, 0.55 * u + 0.45 * v));
  const stops = [
    { pos: 0.0, r: 15, g: 41, b: 66 },   // #0F2942
    { pos: 0.58, r: 29, g: 99, b: 237 }, // #1D63ED
    { pos: 1.0, r: 14, g: 165, b: 233 }, // #0EA5E9
  ];
  for (let i = 0; i < stops.length - 1; i++) {
    const a = stops[i];
    const b = stops[i + 1];
    if (t >= a.pos && t <= b.pos) {
      const local = (t - a.pos) / (b.pos - a.pos);
      return [
        Math.round(lerp(a.r, b.r, local)),
        Math.round(lerp(a.g, b.g, local)),
        Math.round(lerp(a.b, b.b, local)),
      ];
    }
  }
  return [29, 99, 237];
}

function renderIcon(size, maskable = false) {
  const rgba = Buffer.alloc(size * size * 4);
  const cx = size / 2;
  const cy = size / 2;
  const cardHw = size * (maskable ? 0.5 : 0.46);
  const cardRadius = maskable ? 0 : size * 0.22;

  // Browser / storefront window frame
  const scale = maskable ? 0.56 : 0.68;
  const frameHw = (size * scale) / 2;
  const frameHh = (size * scale * 0.88) / 2;
  const frameRadius = size * scale * 0.18;
  const stroke = Math.max(2, size * (maskable ? 0.045 : 0.052));
  const topBarY = cy - frameHh + frameHh * 0.48;

  // Globe circle inside window body
  const globeCy = cy + frameHh * 0.22;
  const globeR = size * scale * 0.21;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const px = x + 0.5;
      const py = y + 0.5;
      const idx = (y * size + x) * 4;

      const dCard = maskable
        ? -10
        : sdRoundedRect(px, py, cx, cy, cardHw, cardHw, cardRadius);

      if (dCard > 0.8) {
        rgba[idx] = 255;
        rgba[idx + 1] = 255;
        rgba[idx + 2] = 255;
        rgba[idx + 3] = 0;
        continue;
      }

      const [gr, gg, gb] = sampleBrandGradient(px / size, py / size);
      let r = gr;
      let g = gg;
      let b = gb;
      let a = 255;

      if (!maskable && dCard > -0.8) {
        const cov = Math.max(0, Math.min(1, 0.8 - dCard));
        a = Math.round(cov * 255);
      }

      // Outer browser window stroke
      const dFrame = sdRoundedRect(px, py, cx, cy, frameHw, frameHh, frameRadius);
      const onFrameStroke = Math.abs(dFrame) <= stroke / 2;

      // Top browser divider line (inside frame)
      const onTopDivider =
        dFrame <= 0 &&
        Math.abs(py - topBarY) <= stroke * 0.42 &&
        Math.abs(px - cx) <= frameHw - stroke * 0.3;

      // Browser top-left emerald & amber dots
      const dotY = cy - frameHh + frameHh * 0.24;
      const dotR = stroke * 0.62;
      const onDot1 = Math.hypot(px - (cx - frameHw * 0.62), py - dotY) <= dotR;
      const onDot2 = Math.hypot(px - (cx - frameHw * 0.38), py - dotY) <= dotR;

      // Globe outer circle & horizontal equator + vertical meridian
      const distGlobe = Math.hypot(px - cx, py - globeCy);
      const onGlobeRing = Math.abs(distGlobe - globeR) <= stroke * 0.45;
      const onEquator =
        distGlobe <= globeR && Math.abs(py - globeCy) <= stroke * 0.36;
      const distMeridian =
        Math.hypot((px - cx) * 1.85, py - globeCy) - globeR;
      const onMeridian =
        distGlobe <= globeR && Math.abs(distMeridian) <= stroke * 0.42;

      if (onDot1) {
        r = 52;
        g = 211;
        b = 153; // Emerald accent dot
      } else if (onDot2) {
        r = 251;
        g = 146;
        b = 60; // Amber accent dot
      } else if (
        onFrameStroke ||
        onTopDivider ||
        onGlobeRing ||
        onEquator ||
        onMeridian
      ) {
        r = 255;
        g = 255;
        b = 255;
      }

      rgba[idx] = r;
      rgba[idx + 1] = g;
      rgba[idx + 2] = b;
      rgba[idx + 3] = a;
    }
  }
  return encodePng(size, size, rgba);
}

const targets = [
  { file: 'pwa-192x192.png', size: 192, maskable: false },
  { file: 'pwa-512x512.png', size: 512, maskable: false },
  { file: 'pwa-maskable-512x512.png', size: 512, maskable: true },
  { file: 'apple-touch-icon.png', size: 180, maskable: true },
];

for (const t of targets) {
  const png = renderIcon(t.size, t.maskable);
  fs.writeFileSync(path.join(publicDir, t.file), png);
  console.log(`Generated ${t.file} (${png.length} bytes)`);
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" fill="none">
  <defs>
    <linearGradient id="siteGrad" x1="8" y1="8" x2="120" y2="120" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0F2942"/>
      <stop offset="58%" stop-color="#1D63ED"/>
      <stop offset="100%" stop-color="#0EA5E9"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="120" height="120" rx="28" fill="url(#siteGrad)"/>
  <rect x="22" y="27" width="84" height="74" rx="14" stroke="#FFFFFF" stroke-width="6.5"/>
  <line x1="24" y1="45" x2="104" y2="45" stroke="#FFFFFF" stroke-width="5.5"/>
  <circle cx="37" cy="36" r="3.8" fill="#34D399"/>
  <circle cx="49" cy="36" r="3.8" fill="#FB923C"/>
  <circle cx="64" cy="72" r="18" stroke="#FFFFFF" stroke-width="5.5"/>
  <ellipse cx="64" cy="72" rx="9" ry="18" stroke="#FFFFFF" stroke-width="4.5"/>
  <line x1="46" y1="72" x2="82" y2="72" stroke="#FFFFFF" stroke-width="4.5"/>
</svg>
`;
fs.writeFileSync(path.join(publicDir, 'favicon.svg'), svg, 'utf8');
console.log('Generated favicon.svg');

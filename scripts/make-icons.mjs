// Genera los iconos PNG de la PWA, Apple Touch Icon y favicons a partir del isotipo oficial (sin texto).
import { deflateSync, inflateSync } from 'node:zlib';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

mkdirSync('public', { recursive: true });

const SOURCE_MARK = 'public/images/logo-decero-mark.png';
const BG = [0xf5, 0xf1, 0xea]; // #F5F1EA (fondo editorial DE CERO)

function crc32(buf) {
  let c;
  let crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}

function encodePng(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function decodePngRgba(filePath) {
  const buf = readFileSync(filePath);
  let pos = 8;
  let w = 0;
  let h = 0;
  let colorType = 6;
  const idats = [];

  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    pos += 12 + len;
    if (type === 'IHDR') {
      w = data.readUInt32BE(0);
      h = data.readUInt32BE(4);
      colorType = data[9];
    } else if (type === 'IDAT') {
      idats.push(data);
    } else if (type === 'IEND') {
      break;
    }
  }

  const bpp = colorType === 6 ? 4 : colorType === 2 ? 3 : 4;
  const raw = inflateSync(Buffer.concat(idats));
  const stride = w * bpp;
  const recon = Buffer.alloc(h * stride);

  for (let y = 0; y < h; y++) {
    const filter = raw[y * (stride + 1)];
    const rowIn = y * (stride + 1) + 1;
    const rowOut = y * stride;
    for (let x = 0; x < stride; x++) {
      const val = raw[rowIn + x];
      const a = x >= bpp ? recon[rowOut + x - bpp] : 0;
      const b = y > 0 ? recon[rowOut - stride + x] : 0;
      const c = y > 0 && x >= bpp ? recon[rowOut - stride + x - bpp] : 0;
      let out = val;
      if (filter === 1) out = (val + a) & 0xff;
      else if (filter === 2) out = (val + b) & 0xff;
      else if (filter === 3) out = (val + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) out = (val + paeth(a, b, c)) & 0xff;
      recon[rowOut + x] = out;
    }
  }

  const rgba = Buffer.alloc(w * h * 4);
  if (bpp === 4) {
    recon.copy(rgba);
  } else {
    for (let i = 0, j = 0; i < recon.length; i += 3, j += 4) {
      rgba[j] = recon[i];
      rgba[j + 1] = recon[i + 1];
      rgba[j + 2] = recon[i + 2];
      rgba[j + 3] = 255;
    }
  }
  return { w, h, rgba };
}

const mark = decodePngRgba(SOURCE_MARK);

// Recorta el recuadro exacto del isotipo (sin márgenes vacíos)
let minX = mark.w;
let minY = mark.h;
let maxX = 0;
let maxY = 0;
for (let y = 0; y < mark.h; y++) {
  for (let x = 0; x < mark.w; x++) {
    const a = mark.rgba[(y * mark.w + x) * 4 + 3];
    if (a > 12) {
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
}
const cropW = maxX - minX + 1;
const cropH = maxY - minY + 1;

function sampleMark(u, v) {
  if (u < 0 || v < 0 || u >= cropW || v >= cropH) return [0, 0, 0, 0];
  const sx = minX + u;
  const sy = minY + v;
  const x0 = Math.floor(sx);
  const y0 = Math.floor(sy);
  const x1 = Math.min(mark.w - 1, x0 + 1);
  const y1 = Math.min(mark.h - 1, y0 + 1);
  const fx = sx - x0;
  const fy = sy - y0;

  const p00 = (y0 * mark.w + x0) * 4;
  const p10 = (y0 * mark.w + x1) * 4;
  const p01 = (y1 * mark.w + x0) * 4;
  const p11 = (y1 * mark.w + x1) * 4;

  const out = [0, 0, 0, 0];
  for (let c = 0; c < 4; c++) {
    const top = mark.rgba[p00 + c] * (1 - fx) + mark.rgba[p10 + c] * fx;
    const bot = mark.rgba[p01 + c] * (1 - fx) + mark.rgba[p11 + c] * fx;
    out[c] = top * (1 - fy) + bot * fy;
  }
  return out;
}

function renderIcon(size, { maskable = false, rounded = true, scale = 0.74 } = {}) {
  const buf = Buffer.alloc(size * size * 4);
  const SS = size <= 64 ? 4 : 2;
  const R = size * 0.22;

  const fit = (size * scale) / Math.max(cropW, cropH);
  const drawW = cropW * fit;
  const drawH = cropH * fit;
  const offX = (size - drawW) / 2;
  const offY = (size - drawH) / 2;

  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < SS; sy++) {
        for (let sx = 0; sx < SS; sx++) {
          const X = px + (sx + 0.5) / SS;
          const Y = py + (sy + 0.5) / SS;
          let inBg = true;
          if (rounded && !maskable) {
            const cx = Math.min(Math.max(X, R), size - R);
            const cy = Math.min(Math.max(Y, R), size - R);
            inBg = (X - cx) ** 2 + (Y - cy) ** 2 <= R * R;
          }
          if (!inBg) continue;

          const u = (X - offX) / fit;
          const v = (Y - offY) / fit;
          const [mr, mg, mb, ma] = sampleMark(u, v);
          const alpha = ma / 255;

          r += mr * alpha + BG[0] * (1 - alpha);
          g += mg * alpha + BG[1] * (1 - alpha);
          b += mb * alpha + BG[2] * (1 - alpha);
          a += 255;
        }
      }
      const n = SS * SS;
      const idx = (py * size + px) * 4;
      if (a === 0) continue;
      const cnt = a / 255;
      buf[idx] = Math.round(r / cnt);
      buf[idx + 1] = Math.round(g / cnt);
      buf[idx + 2] = Math.round(b / cnt);
      buf[idx + 3] = Math.round(a / n);
    }
  }
  return encodePng(size, size, buf);
}

writeFileSync('public/favicon-32x32.png', renderIcon(32, { rounded: true, scale: 0.78 }));
writeFileSync('public/pwa-192x192.png', renderIcon(192, { rounded: true, scale: 0.76 }));
writeFileSync('public/pwa-512x512.png', renderIcon(512, { rounded: true, scale: 0.76 }));
writeFileSync('public/pwa-maskable-512x512.png', renderIcon(512, { maskable: true, scale: 0.62 }));
writeFileSync('public/apple-touch-icon.png', renderIcon(180, { maskable: true, scale: 0.72 }));

// Favicon SVG envolviendo el isotipo oficial sin texto
const markB64 = readFileSync(SOURCE_MARK).toString('base64');
writeFileSync(
  'public/favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#F5F1EA"/><image href="data:image/png;base64,${markB64}" x="12" y="13" width="76" height="74" preserveAspectRatio="xMidYMid meet"/></svg>`,
);

console.log('Iconos generados en /public a partir del isotipo oficial DE CERO');

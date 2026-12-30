import { formatDate, THEMES, type BoothEvent, type BoothTheme } from "@/lib/photo-booth";

/** Browser-only helpers: draw the strip, shrink photos, share and zip them. */

export const SHOT_W = 1040;
export const SHOT_H = 780;

const NAME_FONT = `"Cormorant Garamond", "Tiro Devanagari Marathi", Georgia, serif`;
const SMALL_FONT = `"Plus Jakarta Sans", system-ui, sans-serif`;

export function makeCanvas(w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext("2d")! };
}

export function toJpeg(canvas: HTMLCanvasElement, quality = 0.88): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Could not make the photo"))), "image/jpeg", quality),
  );
}

/** Fill the target box and crop what does not fit. */
export function drawCover(
  ctx: CanvasRenderingContext2D,
  src: CanvasImageSource,
  sw: number,
  sh: number,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const scale = Math.max(w / sw, h / sh);
  const cw = w / scale;
  const ch = h / scale;
  ctx.drawImage(src, (sw - cw) / 2, (sh - ch) / 2, cw, ch, x, y, w, h);
}

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("This photo type does not open on your phone. Try another one."));
    };
    img.src = url;
  });
}

export async function fileToShot(file: File): Promise<HTMLCanvasElement> {
  const img = await loadImage(file);
  const { canvas, ctx } = makeCanvas(SHOT_W, SHOT_H);
  drawCover(ctx, img, img.naturalWidth, img.naturalHeight, 0, 0, SHOT_W, SHOT_H);
  return canvas;
}

/** Redrawing also drops hidden details such as the GPS location. */
export async function shrink(file: File, max = 1800): Promise<Blob> {
  const img = await loadImage(file);
  const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
  const { canvas, ctx } = makeCanvas(Math.round(img.naturalWidth * scale), Math.round(img.naturalHeight * scale));
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  return toJpeg(canvas, 0.84);
}

/* ── Strip ────────────────────────────────────────────────────────────── */

function flower(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, core: string) {
  ctx.fillStyle = color;
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * r * 0.62, y + Math.sin(a) * r * 0.62, r * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(x, y, r * 0.45, 0, Math.PI * 2);
  ctx.fill();
}

function leaf(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.bezierCurveTo(x + w, y + h * 0.25, x + w * 0.7, y + h * 0.75, x, y + h);
  ctx.bezierCurveTo(x - w * 0.7, y + h * 0.75, x - w, y + h * 0.25, x, y);
  ctx.fill();
}

/** A hanging border under the photos. Each theme has its own. */
function border(ctx: CanvasRenderingContext2D, t: BoothTheme, x: number, y: number, w: number) {
  if (t.id === "gold") {
    const n = 13;
    for (let i = 0; i < n; i++) {
      const cx = x + (w / (n - 1)) * i;
      if (i % 2) leaf(ctx, cx, y + 4, 17, 54, "#4f6b2c");
      else flower(ctx, cx, y + 14, 26, i % 4 ? "#e07b12" : "#f0a81c", "#b4500a");
    }
  } else if (t.id === "rose") {
    const n = 7;
    ctx.strokeStyle = t.curtain;
    ctx.lineWidth = 3;
    for (let i = 0; i < n - 1; i++) {
      const a = x + (w / (n - 1)) * i;
      const b = x + (w / (n - 1)) * (i + 1);
      ctx.beginPath();
      ctx.moveTo(a, y);
      ctx.quadraticCurveTo((a + b) / 2, y + 62, b, y);
      ctx.stroke();
      flower(ctx, (a + b) / 2, y + 32, 15, "#dc8a98", t.curtain);
    }
  } else {
    ctx.strokeStyle = t.curtain;
    ctx.lineWidth = 3;
    for (const [dy, inset] of [[4, 0], [16, 26]] as const) {
      ctx.beginPath();
      ctx.moveTo(x + inset, y + dy);
      ctx.lineTo(x + w - inset, y + dy);
      ctx.stroke();
    }
    ctx.fillStyle = t.accent;
    ctx.save();
    ctx.translate(x + w / 2, y + 10);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-13, -13, 26, 26);
    ctx.restore();
  }
}

/** Draws 1 to 3 photos as one strip with the couple's names. */
export async function drawStrip(shots: HTMLCanvasElement[], event: BoothEvent): Promise<HTMLCanvasElement> {
  const t = THEMES[event.theme];
  await Promise.all([
    document.fonts.load(`600 90px ${NAME_FONT}`, event.coupleNames),
    document.fonts.load(`600 30px ${SMALL_FONT}`),
  ]).catch(() => undefined);

  const pad = 48;
  const gap = 26;
  const w = 900;
  const pw = w - pad * 2;
  const ph = Math.round((pw * 3) / 4);
  const photosEnd = pad + shots.length * ph + (shots.length - 1) * gap;
  const h = photosEnd + 330;
  const { canvas, ctx } = makeCanvas(w, h);

  ctx.fillStyle = t.paper;
  ctx.fillRect(0, 0, w, h);
  shots.forEach((shot, i) => {
    drawCover(ctx, shot, shot.width, shot.height, pad, pad + i * (ph + gap), pw, ph);
  });
  border(ctx, t, pad, photosEnd + 30, pw);

  ctx.textAlign = "center";
  ctx.fillStyle = t.ink;
  let size = 92;
  do {
    ctx.font = `600 ${size}px ${NAME_FONT}`;
    size -= 4;
  } while (ctx.measureText(event.coupleNames).width > pw && size > 34);
  ctx.fillText(event.coupleNames, w / 2, photosEnd + 192, pw);

  const line = [formatDate(event.date), event.city].filter(Boolean).join(", ");
  if (line) {
    ctx.font = `600 28px ${SMALL_FONT}`;
    ctx.fillStyle = t.accent;
    ctx.fillText(line, w / 2, photosEnd + 244, pw);
  }
  ctx.font = `500 20px ${SMALL_FONT}`;
  ctx.globalAlpha = 0.6;
  ctx.fillStyle = t.ink;
  ctx.fillText("our-moments.in", w / 2, h - 30);
  ctx.globalAlpha = 1;
  return canvas;
}

/* ── Save and share ───────────────────────────────────────────────────── */

export function saveBlob(blob: Blob, filename: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30_000);
}

/** Opens the phone's share sheet (WhatsApp, Instagram). Saves the file where sharing is missing. */
export async function shareBlob(blob: Blob, filename: string, text: string) {
  const file = new File([blob], filename, { type: "image/jpeg" });
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text });
      return;
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
    }
  }
  saveBlob(blob, filename);
}

/* ── ZIP (no compression, since JPEGs are already compressed) ─────────── */

let crcTable: Uint32Array | undefined;

function crc32(data: Uint8Array): number {
  crcTable ??= Uint32Array.from({ length: 256 }, (_, n) => {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    return c >>> 0;
  });
  let crc = 0xffffffff;
  for (const byte of data) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

export function makeZip(files: { name: string; data: Uint8Array<ArrayBuffer> }[]): Blob {
  const body: Uint8Array<ArrayBuffer>[] = [];
  const index: Uint8Array<ArrayBuffer>[] = [];
  let offset = 0;
  for (const { name, data } of files) {
    const path = new TextEncoder().encode(name);
    const common = new DataView(new ArrayBuffer(26));
    common.setUint16(0, 20, true);
    common.setUint16(2, 0x0800, true); // UTF-8 names
    common.setUint16(8, 0x21, true); // 1 January 1980
    common.setUint32(10, crc32(data), true);
    common.setUint32(14, data.length, true);
    common.setUint32(18, data.length, true);
    common.setUint16(22, path.length, true);
    const shared = new Uint8Array(common.buffer);

    const local = new Uint8Array(30 + path.length);
    local.set([0x50, 0x4b, 3, 4]);
    local.set(shared, 4);
    local.set(path, 30);

    const central = new Uint8Array(46 + path.length);
    central.set([0x50, 0x4b, 1, 2, 20, 0]);
    central.set(shared, 6);
    new DataView(central.buffer).setUint32(42, offset, true);
    central.set(path, 46);

    body.push(local, data);
    index.push(central);
    offset += local.length + data.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, index.reduce((n, c) => n + c.length, 0), true);
  end.setUint32(16, offset, true);
  return new Blob([...body, ...index, new Uint8Array(end.buffer)], { type: "application/zip" });
}

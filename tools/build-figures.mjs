#!/usr/bin/env node
/* ==========================================================================
   build-figures.mjs
   The figure pipeline. For every image referenced by content/*.js it

     1. measures the file, so the page can reserve the box before it loads;
     2. writes responsive WebP and AVIF renditions at three widths
        (480 / 960 / 1440, never upscaled) beside the original, which stays
        as the fallback in <img src>;
     3. classifies the figure as "paper" (a slide or diagram on a white
        background) so the dark theme can show it as a dark plate instead of
        a white slab;
     4. writes assets/figures.js with all of it.

   Nothing in the lecture text changes: the content files keep pointing at the
   original PNG, and js/app.js upgrades each <img> to a <picture> at render.

   Usage:  node tools/build-figures.mjs            (incremental)
           node tools/build-figures.mjs --force    (rebuild every rendition)
           node tools/build-figures.mjs --check    (report, write nothing)
           node tools/build-figures.mjs --limit 40 (do at most 40 images, then stop)
   ========================================================================== */

import { readFileSync, writeFileSync, readdirSync, existsSync, statSync, renameSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const argv = process.argv.slice(2);
const checkOnly = argv.includes("--check");
const force = argv.includes("--force");
const limitArg = argv.indexOf("--limit");
const limit = limitArg !== -1 ? Number(argv[limitArg + 1]) : Infinity;

const WIDTHS = [480, 960, 1440];

/* Figures the dark theme must not invert. Each one was checked against its
   dark rendering: colour, gradient, photograph or coloured text does not
   survive the luminance inversion, so the figure keeps its own rendering and
   sits on a light plate (css: .figure__frame--plain). Keyed by the path used
   in content/, so a rename drops the exemption and the audit has to revisit it. */
const NO_PLATE = new Set([
  /* a colour illustration: input, algorithm, output as a fruit, gears and a
     glass. Inverted, the fruit turns blue and the juice black. */
  "assets/algorithms/lecture-01/fig-01.png",
  /* three cartoon panels of people. Inverted, every skin tone goes green and
     the panels read as photographic negatives. */
  "assets/logic-programming/lecture-01/fig-02.png",
  /* a dark slide with light-grey labels: inverting it lands grey on dark, and
     the six model names stop being readable. */
  "assets/software-engineering/lecture-06/fig-01.png",
  /* both carry photographs of hardware: inverted, the phone, the DSL modem and
     the router turn into black silhouettes on a black plate. */
  "assets/computer-networks/lecture-01/fig-04.png",
  /* carries two photographs (an empty road, a queue): inverted they read as
     negatives. The graph above them is fine either way, so the plate costs
     nothing. */
  "assets/computer-networks/lecture-01/fig-10.png"
]);
const WEBP_Q = 82;
const AVIF_Q = 55;
const MAGICK = process.env.MAGICK || "magick";
const PARALLEL = 6;

/* ------------------------------------------------------------------ sizes */

function pngSize(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}
function jpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return [buf.readUInt16BE(i + 7), buf.readUInt16BE(i + 5)];
    }
    i += 2 + len;
  }
  return null;
}
function webpSize(buf) {
  if (buf.length < 30) return null;
  const kind = buf.toString("ascii", 12, 16);
  if (kind === "VP8X") return [1 + buf.readUIntLE(24, 3), 1 + buf.readUIntLE(27, 3)];
  if (kind === "VP8 ") return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
  if (kind === "VP8L") {
    const b = buf.readUInt32LE(21);
    return [(b & 0x3fff) + 1, ((b >> 14) & 0x3fff) + 1];
  }
  return null;
}
function measure(file) {
  const buf = readFileSync(file);
  if (file.endsWith(".png")) return pngSize(buf);
  if (file.endsWith(".jpg") || file.endsWith(".jpeg")) return jpegSize(buf);
  if (file.endsWith(".webp")) return webpSize(buf);
  return null;
}

/* ------------------------------------------------------------- classification */

/* A figure is "paper" when it is a light page carrying dark ink: a slide, a
   diagram or a screenshot of a document. The dark theme inverts those so the
   page does not become a white slab in the middle of a black screen.

   The judgement is made from the pixels, and the pixels are decoded here with
   node:zlib. It used to be made by asking ImageMagick, which meant a machine
   without magick silently classified every figure as "not paper" — no error,
   just a site that turned white in the dark theme. Decoding in-process removes
   that failure and makes the answer the same everywhere. magick is still used
   below as a fallback for an image this decoder does not handle (not 8-bit,
   interlaced, palette), because magick is needed for the renditions anyway. */
const CLASSIFY = 4;

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

/* Sample a PNG down to about 96x96 RGB triples. Returns null for anything the
   decoder does not cover, so the caller can fall back. */
function pngSamples(file, maxSide = 96) {
  const buf = readFileSync(file);
  if (buf.length < 8 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  let off = 8, ihdr = null;
  const idat = [];
  while (off + 8 <= buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString("ascii", off + 4, off + 8);
    const data = buf.subarray(off + 8, off + 8 + len);
    if (type === "IHDR") {
      ihdr = {
        width: data.readUInt32BE(0), height: data.readUInt32BE(4),
        depth: data[8], color: data[9], interlace: data[12]
      };
    } else if (type === "IDAT") idat.push(data);
    else if (type === "IEND") break;
    off += 12 + len;
  }
  if (!ihdr || ihdr.depth !== 8 || ihdr.interlace !== 0) return null;
  const ch = { 0: 1, 2: 3, 4: 2, 6: 4 }[ihdr.color];
  if (!ch || !idat.length) return null;
  let raw;
  try { raw = inflateSync(Buffer.concat(idat)); } catch (e) { return null; }
  const stride = ihdr.width * ch;
  if (raw.length < (stride + 1) * ihdr.height) return null;
  const out = Buffer.alloc(stride * ihdr.height);
  let p = 0;
  for (let y = 0; y < ihdr.height; y++) {
    const filter = raw[p++];
    const line = raw.subarray(p, p + stride);
    p += stride;
    const prev = y ? out.subarray((y - 1) * stride, y * stride) : null;
    const cur = out.subarray(y * stride, (y + 1) * stride);
    for (let x = 0; x < stride; x++) {
      const a = x >= ch ? cur[x - ch] : 0;
      const b = prev ? prev[x] : 0;
      const c = prev && x >= ch ? prev[x - ch] : 0;
      let v = line[x];
      if (filter === 1) v += a;
      else if (filter === 2) v += b;
      else if (filter === 3) v += (a + b) >> 1;
      else if (filter === 4) v += paeth(a, b, c);
      cur[x] = v & 0xff;
    }
  }
  const stepX = Math.max(1, Math.floor(ihdr.width / maxSide));
  const stepY = Math.max(1, Math.floor(ihdr.height / maxSide));
  const px = [];
  let cols = 0, rows = 0;
  for (let y = 0; y < ihdr.height; y += stepY) {
    cols = 0;
    for (let x = 0; x < ihdr.width; x += stepX) {
      const i = y * stride + x * ch;
      if (ch >= 3) px.push([out[i], out[i + 1], out[i + 2]]);
      else px.push([out[i], out[i], out[i]]);
      cols++;
    }
    rows++;
  }
  return px.length ? { px, w: cols, h: rows } : null;
}

/* How much of the frame is light, how much is dark ink, and how far the two
   are apart. A slide on paper is mostly light with a little dark; a photograph
   or a screenshot of a dark tool is not. */
function measureSamples(px, w, h) {
  let light = 0, dark = 0, sum = 0, satSum = 0;
  const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  const satOf = (r, g, b) => {
    const mx = Math.max(r, g, b);
    return mx > 0 ? (mx - Math.min(r, g, b)) / mx : 0;
  };
  for (const [r, g, b] of px) {
    const L = lum(r, g, b);
    sum += L;
    if (L >= 0.7) light++;
    if (L <= 0.25) dark++;
    satSum += satOf(r, g, b);
  }
  const n = px.length;
  /* The frame edge is where a page shows its background: a slide keeps a light
     margin even when a big coloured block fills the middle. */
  let edgeWhite = 0, edgeSum = 0, edgeN = 0;
  const edge = (x, y) => {
    const [r, g, b] = px[y * w + x];
    edgeSum += lum(r, g, b);
    if (lum(r, g, b) >= 0.8 && satOf(r, g, b) <= 0.18) edgeWhite++;
    edgeN++;
  };
  for (let x = 0; x < w; x++) { edge(x, 0); edge(x, h - 1); }
  for (let y = 1; y < h - 1; y++) { edge(0, y); edge(w - 1, y); }
  return {
    mean: +(sum / n).toFixed(3),
    lightFrac: +(light / n).toFixed(3),
    darkFrac: +(dark / n).toFixed(3),
    sat: +(satSum / n).toFixed(3),
    edgeWhite: +(edgeWhite / edgeN).toFixed(3),
    edgeMean: +(edgeSum / edgeN).toFixed(3)
  };
}

/* A page of text is light almost everywhere, with the ink as the minority.
   The thresholds are loose on purpose: a dense slide covered in a table of
   small type is still a light page, and an earlier, tighter rule (55% of the
   frame near-white) left the densest slides unplated — a white slab on a black
   page, which is the exact defect the plate exists to prevent. */
function isPaper(m) {
  if (!m) return false;
  const lightPage = m.mean >= 0.62 && m.lightFrac >= 0.4 && m.darkFrac <= 0.35;
  const whiteMargin = m.edgeWhite >= 0.6 && m.edgeMean >= 0.75;
  return lightPage || whiteMargin;
}

function run(file, args) {
  return new Promise((res, rej) => {
    execFile(MAGICK, args, { maxBuffer: 8 << 20 }, (err, stdout, stderr) => {
      if (err) rej(new Error(file + ": " + (stderr || err.message)));
      else res(stdout);
    });
  });
}

/* Fallback for an image the in-process decoder does not cover: ask ImageMagick
   for a 48x48 dump and apply the same judgement. */
async function paperScoreMagick(file) {
  const txt = await run(file, [file, "-resize", "48x48!", "-colorspace", "sRGB", "-depth", "8", "txt:-"]);
  const px = [];
  for (const line of txt.split("\n")) {
    const m = /^(\d+),(\d+): \((\d+),(\d+),(\d+)/.exec(line);
    if (!m) continue;
    px.push([+m[3], +m[4], +m[5]]);
  }
  return px.length ? measureSamples(px, 48, 48) : null;
}

async function classifyFigure(file) {
  let m = null;
  const png = pngSamples(file);
  if (png) m = measureSamples(png.px, png.w, png.h);
  if (!m) {
    try { m = await paperScoreMagick(file); } catch (e) { m = null; }
  }
  return m;
}

/* ---------------------------------------------------------------- renditions */

function variantName(rel, width, ext) {
  return rel.replace(/\.[a-z0-9]+$/i, "") + ".w" + width + "." + ext;
}

function widthsFor(srcWidth) {
  const out = WIDTHS.filter((w) => w <= srcWidth);
  if (!out.length) out.push(srcWidth);
  return out;
}

async function encode(src, rel, width, ext) {
  const outRel = variantName(rel, width, ext);
  const outAbs = join(root, outRel);
  if (!force && existsSync(outAbs)) {
    const a = statSync(outAbs), b = statSync(src);
    if (a.mtimeMs >= b.mtimeMs) return { rel: outRel, skipped: true };
  }
  const tmp = outAbs + ".tmp." + ext;
  const args = [src, "-resize", width + "x", "-strip"];
  if (ext === "webp") args.push("-quality", String(WEBP_Q), "-define", "webp:method=6");
  else args.push("-quality", String(AVIF_Q), "-define", "heic:speed=8", "-define", "heic:chroma=444");
  args.push(tmp);
  await run(src, args);
  renameSync(tmp, outAbs);
  return { rel: outRel, bytes: statSync(outAbs).size };
}

/* ------------------------------------------------------------------- inputs */

const contentDir = join(root, "content");
const paths = new Set();
for (const file of readdirSync(contentDir).filter((f) => f.endsWith(".js"))) {
  const text = readFileSync(join(contentDir, file), "utf8");
  for (const m of text.matchAll(/assets\/[A-Za-z0-9._\-\/]+\.(?:png|jpe?g|webp|gif)/g)) paths.add(m[0]);
}

const sizes = {};
const variants = {};
const missing = [];
const unmeasured = [];
const todo = [];

for (const rel of [...paths].sort()) {
  const abs = join(root, rel);
  if (!existsSync(abs)) { missing.push(rel); continue; }
  const size = measure(abs);
  if (!size || !size[0] || !size[1]) { unmeasured.push(rel); continue; }
  sizes[rel] = size;
  const widths = widthsFor(size[0]);
  const stale = force || widths.some((w) => ["webp", "avif"].some((ext) => {
    const f = join(root, variantName(rel, w, ext));
    return !existsSync(f) || statSync(f).mtimeMs < statSync(abs).mtimeMs;
  }));
  variants[rel] = {
    widths,
    paper: null,
    size: size,
  };
  if (stale || !existsSync(join(root, "assets", "figures.js"))) todo.push(rel);
}

/* paper classification is cached in figures.js so a rerun is cheap */
const figuresPath = join(root, "assets", "figures.js");
let previous = {};
if (existsSync(figuresPath)) {
  const txt = readFileSync(figuresPath, "utf8");
  const m = /window\.FIGURE_VARIANTS\s*=\s*(\{[\s\S]*?\});/.exec(txt);
  if (m) { try { previous = JSON.parse(m[1]); } catch (e) { previous = {}; } }
}
const needsPaper = [];
for (const rel of Object.keys(variants)) {
  const prev = previous[rel];
  const src = join(root, rel);
  /* A cached verdict is only reusable when it was reached by this rule. A rule
     change has to re-measure, or every figure keeps the old answer forever. */
  const cached = prev && prev.rule === CLASSIFY && typeof prev.paper === "boolean" &&
    existsSync(figuresPath) && statSync(figuresPath).mtimeMs >= statSync(src).mtimeMs;
  if (cached) {
    variants[rel].paper = prev.paper;
    if (typeof prev.mean === "number") variants[rel].measure = prev;
  } else {
    needsPaper.push(rel);
  }
}

/* -------------------------------------------------------------------- build */

let made = 0, skipped = 0, failed = 0, processed = 0;
const queue = [];

async function worker() {
  for (;;) {
    const job = queue.shift();
    if (!job) return;
    try {
      const r = await encode(job.src, job.rel, job.width, job.ext);
      if (r.skipped) skipped++; else made++;
    } catch (e) {
      failed++;
      console.error("failed:", job.rel, e.message.split("\n")[0]);
    }
  }
}

for (const rel of todo) {
  if (processed >= limit) break;
  processed++;
  const abs = join(root, rel);
  for (const w of variants[rel].widths) {
    queue.push({ src: abs, rel, width: w, ext: "webp" });
    queue.push({ src: abs, rel, width: w, ext: "avif" });
  }
}
if (!checkOnly && queue.length) {
  await Promise.all(Array.from({ length: PARALLEL }, worker));
}

const unjudged = [];
for (const rel of needsPaper) {
  const m = await classifyFigure(join(root, rel));
  if (!m) { unjudged.push(rel); variants[rel].paper = false; continue; }
  variants[rel].paper = isPaper(m);
  variants[rel].measure = m;
}

/* record the pixel size of every rendition we just wrote, for width/height */
for (const rel of Object.keys(variants)) {
  const v = variants[rel];
  v.sizes = v.widths.map((w) => {
    const f = join(root, variantName(rel, w, "webp"));
    if (existsSync(f)) {
      const s = webpSize(readFileSync(f));
      if (s) return [w, s[1]];
    }
    return [w, Math.round((v.size[1] * w) / v.size[0])];
  });
}

const entries = Object.entries(sizes)
  .map(([rel, [w, h]]) => `  ${JSON.stringify(rel)}: [${w}, ${h}]`)
  .join(",\n");

/* Which renditions are actually on disk. js/app.js only points a <source> at
   a file listed here, so a tree that has not been through this script (or a
   deploy that dropped the generated files) falls back to the original PNG
   instead of asking for a rendition that is not there. */
const renditionEntries = {};
for (const rel of Object.keys(variants)) {
  const v = variants[rel];
  const rend = { webp: [], avif: [] };
  for (const w of v.widths) {
    for (const ext of ["webp", "avif"]) {
      const f = join(root, variantName(rel, w, ext));
      if (existsSync(f) && statSync(f).size > 0) rend[ext].push(w);
    }
  }
  renditionEntries[rel] = rend;
}

/* A width is only advertised when a rendition for it is on disk. The manifest
   never promises a file that is not there. */
const advertised = {};
for (const [rel, r] of Object.entries(renditionEntries)) {
  advertised[rel] = [...new Set([...r.webp, ...r.avif])].sort((a, b) => a - b);
}
for (const [rel, r] of Object.entries(renditionEntries)) {
  for (const ext of ["webp", "avif"]) for (const w of r[ext]) {
    if (!existsSync(join(root, variantName(rel, w, ext)))) {
      throw new Error("manifest would reference a missing rendition: " + variantName(rel, w, ext));
    }
  }
}

const variantEntries = Object.entries(variants)
  .map(([rel, v]) => {
    const plain = NO_PLATE.has(rel);
    const o = {
      widths: advertised[rel], sizes: v.sizes,
      paper: plain ? false : !!v.paper, plain, rule: CLASSIFY,
      measure: v.measure || null,
      rend: renditionEntries[rel]
    };
    return `  ${JSON.stringify(rel)}: ${JSON.stringify(o)}`;
  })
  .join(",\n");

const noRendition = Object.entries(renditionEntries).filter(([, r]) => !r.webp.length && !r.avif.length).map(([rel]) => rel);
if (noRendition.length && !checkOnly) {
  console.log(`No rendition on disk for ${noRendition.length} figure(s); those will use their original PNG: ${noRendition.slice(0, 5).join(", ")}${noRendition.length > 5 ? ", …" : ""}`);
}

const body =
  "/* Generated by tools/build-figures.mjs. Do not edit by hand.\n" +
  "   Pixel size of every figure referenced from content/, so the page can\n" +
  "   reserve the space before the image loads, plus the responsive WebP and\n" +
  "   AVIF renditions that sit beside each original and whether the figure is\n" +
  "   paper (a slide on white) so the dark theme can plate it.\n" +
  "   Re-run after adding figures: node tools/build-figures.mjs */\n" +
  "window.FIGURE_SIZES = {\n" + entries + "\n};\n\n" +
  "window.FIGURE_VARIANTS = {\n" + variantEntries + "\n};\n";

if (missing.length) console.error("Referenced but missing on disk:\n  " + missing.join("\n  "));
if (unjudged.length) console.error("Could not judge whether these are paper (no decoder, no ImageMagick):\n  " + unjudged.join("\n  "));
if (unmeasured.length) console.error("Could not read a size for:\n  " + unmeasured.join("\n  "));

const count = Object.keys(sizes).length;
const paperCount = Object.values(variants).filter((v) => v.paper && !NO_PLATE.has(Object.keys(variants).find((k) => variants[k] === v))).length;
if (checkOnly) {
  const haveRend = Object.values(renditionEntries).filter((r) => r.webp.length || r.avif.length).length;
  console.log(`Checked ${count} figures (${paperCount} paper, ${haveRend} with renditions on disk). ${missing.length} missing, ${unmeasured.length} unmeasured, ${queue.length} renditions pending.`);
} else {
  writeFileSync(figuresPath, body);
  console.log(
    `figures.js: ${count} figures, ${paperCount} paper. ` +
    `Renditions written ${made}, already current ${skipped}, failed ${failed}, ` +
    `${queue.length} queued of ${todo.length} images needing work.`
  );
}
if (missing.length || failed || unjudged.length) process.exitCode = 1;

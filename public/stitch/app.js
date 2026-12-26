const $ = (id) => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem("sd." + k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem("sd." + k, JSON.stringify(v)); } catch {} } };
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

// name, icon, and [label, max width in, max height in]
const ITEMS = {
  tshirt: ["T-shirt", "M7 6l5-2c1 3 7 3 8 0l5 2 5 6-5 4-1-2v14H8V14l-1 2-5-4z", [["Left chest", 3.5, 3.5], ["Full front", 10, 11], ["Full back", 11, 12]]],
  polo: ["Polo", "M7 6l5-2 4 5 4-5 5 2 5 6-5 4-1-2v14H8V14l-1 2-5-4zM16 9v7", [["Left chest", 3.5, 3.5], ["Sleeve", 2.5, 2.5], ["Full back", 11, 12]]],
  hoodie: ["Hoodie", "M11 7c0-5 10-5 10 0l5 3 4 13-4 1-2-7v11H8V17l-2 7-4-1L6 10zM11 7c2 5 8 5 10 0M12 21h8l2 5H10z", [["Left chest", 4, 4], ["Full front", 10, 8], ["Full back", 11, 12]]],
  hat: ["Structured hat", "M4 20C4 9 10 6 15 6s11 3 11 13M4 20c6-3 16-3 22-1 3 1 4 3 4 5-6-3-19-4-26-1zM15 6v-1", [["Hat front", 4.5, 2.25], ["Low profile", 4, 1.75], ["Side", 2, 1.5]]],
  tote: ["Tote bag", "M5 12h22l-2 16H7zM11 16V8c0-5 10-5 10 0v8", [["Small", 4, 4], ["Medium", 6, 6], ["Large", 9, 9]]],
  denim: ["Denim or canvas", "M8 4h16l2 24h-7l-3-15-3 15H6zM8 9h16", [["Pocket", 3, 3], ["Jacket chest", 4, 4], ["Jacket back", 11, 12]]],
  towel: ["Towel", "M8 4h16v24H8zM8 20h16M8 23h16M12 4v16", [["Hand towel", 4, 4], ["Bath towel", 6, 6], ["Beach towel", 9, 9]]],
  fleece: ["Fleece", "M6 9c5-4 15-4 20 0v14c-5 4-15 4-20 0zM11 13c1 2 3 2 4 0M17 18c1 2 3 2 4 0M11 21c1 2 3 2 4 0", [["Left chest", 4, 4], ["Blanket corner", 6, 6], ["Full back", 11, 12]]],
  performance: ["Performance wear", "M7 6l5-2c1 3 7 3 8 0l5 2 5 6-5 4-1-2v14H8V14l-1 2-5-4zM12 14l8 8M12 19l6 6", [["Left chest", 3.5, 3.5], ["Sleeve", 2.5, 2.5], ["Full back", 10, 11]]],
};
const ANY = [["Small", 3.5, 3.5], ["Medium", 5, 5], ["Large", 9, 9]];
const HOOPS = [["Round 9 cm", 90, 90, 1], ["Round 12 cm", 120, 120, 1], ["Round 15 cm", 150, 150, 1], ["Round 19 cm", 190, 190, 1], ["Rectangle 43 × 32 cm", 430, 320, 0]];
const MARGIN = 8;        // mm kept clear inside the hoop edge
const CLOTHS = ["#8fa9c4", "#f3f3f0", "#1f2024", "#9a9da3", "#1d2c4d", "#a11f2c", "#2d5d3f", "#e8c9a4"];

const S = {
  bytes: null, name: "simple-daisy", example: "simple", pet: false, trace: null, eyes: [], item: null, width: 127, height: null, unit: store.get("unit", "in"), preset: null,
  colors: 8, keepBg: false, fillInside: false, skip: [], skipped: [], cloth: "#8fa9c4",
  hoop: "auto", own: store.get("own", [200, 200]), rack: store.get("rack", Array(15).fill(null)), needles: {},
  info: null, path: null, dst: null, n: 0, reach: 0, extra: new Set(), stale: false, closeUp: false,
};
const IN = 25.4;
const show = (mm) => S.unit === "in" ? `${+(mm / IN).toFixed(2)} in` : `${Math.round(mm)} mm`;

/* ---------- engine ---------- */
let ready = false, dead = false, seq = 0, latest = 0;
const waiting = new Map();
const worker = new Worker("worker.js", { type: "module" });
worker.onmessage = ({ data: m }) => {
  if (m.type === "boot") { if (!ready) busy(m.text); return; }
  if (m.type === "ready") { ready = true; if (!waiting.size) busy(""); else busy(working()); return; }
  if (m.type === "dead") { dead = true; busy(`The stitch engine did not load. Check the internet connection and reload the page. (${m.text})`, true); return; }
  const w = waiting.get(m.id); waiting.delete(m.id);
  if (m.detail) console.error(m.detail);
  m.type === "done" ? w?.ok(m) : w?.no(new Error(m.text));
};
worker.onerror = () => { dead = true; busy("The stitch engine did not start. Try a current version of Chrome, Safari, Edge or Firefox.", true); };
function engine(options) {
  return new Promise((ok, no) => { const id = ++seq; waiting.set(id, { ok, no }); worker.postMessage({ id, bytes: S.bytes, options }); });
}
function busy(text, bad = false) { $("busy").textContent = text; $("busy").classList.toggle("bad", bad); }
const options = (o = {}) => ({ width: S.width, height: S.height, colors: S.colors, keepBg: S.keepBg, fillInside: S.fillInside, item: S.item, skip: S.skip, name: S.name, pet: S.pet, trace: S.trace, eyes: S.eyes, ...o });
const working = () => S.pet ? "Laying down the fur. This can take up to half a minute." : "Stitching…";

let timer, asked = 0;
function restitch(delay = 60) {
  S.stale = true; $("save").disabled = true;
  clearTimeout(timer); timer = setTimeout(run, delay);
}
async function run() {
  if (!S.bytes || dead) return;
  const mine = ++latest;
  if (ready) busy(working());
  try {
    const r = await engine(options());
    if (mine !== latest) return;
    busy(""); take(r);
  } catch (e) { if (mine === latest) busy(e.message, true); }
}
function take(r, sample = false) {
  S.info = r.info; S.dst = r.dst; S.path = new Int16Array(r.path); S.n = S.path.length / 3; S.stale = false;
  S.reach = 0;
  for (let i = 0; i < S.path.length; i += 3) if (S.path[i + 2] === 0) S.reach = Math.max(S.reach, Math.hypot(S.path[i], S.path[i + 1]) / 10);
  if (sample) { S.info.advice = null; }
  $("save").disabled = false;
  $("scrub").max = S.n; at = S.n; stop(); layout(); render();
}

/* ---------- picture in ---------- */
async function openPicture(file) {
  asked++;
  try {
    const url = URL.createObjectURL(file);
    const img = new Image(); img.src = url;
    await img.decode();
    let w = img.naturalWidth || 1200, h = img.naturalHeight || 1200;
    const vector = /svg/.test(file.type) || /\.svg$/i.test(file.name);
    const k = vector ? 1600 / Math.max(w, h) : Math.min(1, 2400 / Math.max(w, h));
    const c = el("canvas", { width: Math.round(w * k), height: Math.round(h * k) });
    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    S.bytes = new Uint8Array(await blob.arrayBuffer());
    S.name = file.name.replace(/\.[^.]+$/, "") || "design";
    S.skip = []; S.skipped = []; S.needles = {}; S.example = null; S.trace = null; S.eyes = [];
    const again = S.pet; if (again) usePet(false);
    $("thumb").src = url; $("picName").textContent = file.name; $("picHint").textContent = matchMedia("(pointer: coarse)").matches ? "Tap to change it" : "Click to change it";
    if (!again) { restitch(0); return render(); }
    latest++; S.stale = true; $("save").disabled = true; busy(""); await openTracer(true);
  } catch { busy("This browser cannot open that file. Save the picture as a PNG or JPG and try again.", true); }
}
$("pick").onclick = () => $("file").click();
$("file").onchange = (e) => { if (e.target.files[0]) openPicture(e.target.files[0]); e.target.value = ""; };
let depth = 0;
addEventListener("dragenter", (e) => { e.preventDefault(); if (e.dataTransfer?.types.includes("Files")) { depth++; $("drop").hidden = false; } });
addEventListener("dragleave", () => { if (--depth <= 0) { depth = 0; $("drop").hidden = true; } });
addEventListener("dragover", (e) => e.preventDefault());
addEventListener("drop", (e) => { e.preventDefault(); depth = 0; $("drop").hidden = true; const f = e.dataTransfer.files[0]; if (f) openPicture(f); });
addEventListener("paste", (e) => { const f = [...(e.clipboardData?.files || [])][0]; if (f) openPicture(f); });

/* ---------- pet photos: outline the head, tap the eyes ---------- */
const T = { img: null, step: 1, pts: [], eyes: [], r: 0, down: false, k: 1 }, tc = $("trCv"), tx = tc.getContext("2d");
function usePet(on) { S.pet = on; S.colors = on ? 9 : 8; S.skip = []; S.needles = {}; }
async function openTracer(fresh = false) {
  const url = URL.createObjectURL(new Blob([S.bytes], { type: "image/png" }));
  const img = new Image(); img.src = url; await img.decode(); URL.revokeObjectURL(url);
  const whole = S.example === "fur" && !S.trace;
  Object.assign(T, { img, pts: S.trace ? S.trace.map((p) => [...p]) : whole ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [], eyes: S.eyes.map((e) => [...e]), down: false, fresh });
  $("tracer").returnValue = ""; $("tracer").showModal(); trStep(1);
}
function trStep(n) {
  T.step = n;
  const touch = matchMedia("(pointer: coarse)").matches;
  $("trTitle").textContent = n === 1 ? "Draw around the head" : `${touch ? "Tap" : "Click"} each eye`;
  $("trHelp").textContent = n === 1 ? "One loop, close to the fur. The edge gets tidied up for you." : "Hit the middle, then match the ring to the colored part of the eye. Do it again on an eye to remove it.";
  $("trNext").textContent = n === 1 ? "Next: eyes" : "Stitch it";
  $("trRedo").textContent = n === 1 ? "Start over" : "Back";
  $("trWhole").hidden = n !== 1; $("trSizeL").hidden = n !== 2;
  if (n === 2) {
    const xs = T.pts.map((p) => p[0]), w = Math.max(...xs) - Math.min(...xs);
    T.r = T.eyes[0]?.[2] || Math.max(.008, w * .035); $("trSize").value = T.r;
  }
  trFit();
}
function trFit() {
  if (!$("tracer").open || !T.img) return;
  const box = $("trPic"), r = Math.min(2, devicePixelRatio || 1), k = Math.min(box.clientWidth / T.img.naturalWidth, box.clientHeight / T.img.naturalHeight);
  const w = T.img.naturalWidth * k, h = T.img.naturalHeight * k;
  tc.style.width = w + "px"; tc.style.height = h + "px"; tc.width = w * r; tc.height = h * r; T.k = r; trDraw();
}
function trDraw() {
  const W = tc.width, H = tc.height;
  tx.clearRect(0, 0, W, H); tx.fillStyle = "#fff"; tx.fillRect(0, 0, W, H); tx.drawImage(T.img, 0, 0, W, H);
  if (T.pts.length > 1) {
    const path = () => { T.pts.forEach(([x, y], i) => i ? tx.lineTo(x * W, y * H) : tx.moveTo(x * W, y * H)); };
    if (!T.down) { tx.beginPath(); tx.rect(0, 0, W, H); path(); tx.closePath(); tx.fillStyle = "#101b2d99"; tx.fill("evenodd"); }
    tx.beginPath(); path(); if (!T.down) tx.closePath();
    tx.lineJoin = tx.lineCap = "round";
    for (const [w, c] of [[6, "#fff"], [3, "#1f5fbf"]]) { tx.lineWidth = w * T.k; tx.strokeStyle = c; tx.stroke(); }
  }
  if (T.step === 2) for (const [x, y, r] of T.eyes) for (const [w, c] of [[5, "#fff"], [2.5, "#1f5fbf"]]) { tx.beginPath(); tx.arc(x * W, y * H, r * W, 0, 7); tx.lineWidth = w * T.k; tx.strokeStyle = c; tx.stroke(); }
  $("trNext").disabled = T.step === 1 && !trOk();
}
function trOk() {
  let a = 0; T.pts.forEach(([x, y], i) => { const [u, v] = T.pts[(i + 1) % T.pts.length]; a += x * v - u * y; });
  return T.pts.length > 3 && Math.abs(a / 2) > .01;
}
const trAt = (e) => { const b = tc.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height].map((v) => Math.min(1, Math.max(0, v))); };
tc.onpointerdown = (e) => {
  e.preventDefault(); const p = trAt(e);
  if (T.step === 1) { tc.setPointerCapture(e.pointerId); T.down = true; T.pts = [p]; }
  else {
    const near = T.eyes.findIndex(([x, y, r]) => Math.hypot((x - p[0]) * tc.width, (y - p[1]) * tc.height) < Math.max(r * tc.width, 14 * T.k));
    near >= 0 ? T.eyes.splice(near, 1) : T.eyes.length < 4 && T.eyes.push([...p, T.r]);
  }
  trDraw();
};
tc.onpointermove = (e) => { if (!T.down) return; const p = trAt(e), q = T.pts.at(-1); if (Math.hypot(p[0] - q[0], p[1] - q[1]) > .004) { T.pts.push(p); trDraw(); } };
tc.onpointerup = tc.onpointercancel = () => { if (T.down) { T.down = false; trDraw(); } };
$("trSize").oninput = (e) => { T.r = +e.target.value; for (const q of T.eyes) q[2] = T.r; trDraw(); };
$("trRedo").onclick = () => { if (T.step === 2) return trStep(1); T.pts = []; trDraw(); };
$("trWhole").onclick = () => { T.pts = [[0, 0], [1, 0], [1, 1], [0, 1]]; trStep(2); };
$("trCancel").onclick = () => $("tracer").close("cancel");
$("trNext").onclick = () => {
  if (T.step === 1) return trStep(2);
  $("tracer").close("done"); if (!S.pet) usePet(true);
  S.trace = T.pts; S.eyes = T.eyes; restitch(0); render();
};
$("tracer").onclose = () => { if ($("tracer").returnValue !== "done" && T.fresh) restitch(0); render(); };
addEventListener("resize", trFit);
for (const b of $("styles").children) b.onclick = () => {
  if (b.dataset.pet === "1") { if (!S.pet && S.bytes) openTracer(); }
  else if (S.pet) { usePet(false); restitch(0); render(); }
};
$("retrace").onclick = () => openTracer();

/* ---------- hoop ---------- */
function fits([, w, h, round], scale = 1) {
  if (!S.info) return true;
  return round ? S.reach * scale + MARGIN <= w / 2 : S.info.w * scale + 2 * MARGIN <= w && S.info.h * scale + 2 * MARGIN <= h;
}
function hoop() {
  if (S.hoop === "own") return ["Your hoop", ...S.own, 0];
  if (S.hoop === "auto") return HOOPS.find((h) => fits(h)) || HOOPS.at(-1);
  return HOOPS[+S.hoop];
}
function hoopWarning() {
  const h = hoop();
  if (fits(h)) return null;
  let k = 1; while (k > 0.1 && !fits(h, k)) k -= 0.01;
  const mm = Math.floor(S.info.w * k);
  return { text: `This design is too big for the ${h[0].toLowerCase()} hoop with ${MARGIN} mm clear all round.`, fix: { label: `Shrink to ${show(mm)} wide`, width: mm }, spots: [] };
}

/* ---------- threads ---------- */
const lab = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92; });
  const f = (t) => t > .008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  const x = f((.4124 * r + .3576 * g + .1805 * b) / .9505), y = f(.2126 * r + .7152 * g + .0722 * b), z = f((.0193 * r + .1192 * g + .9505 * b) / 1.089);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
};
const far = (a, b) => Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]));
function colorName(hex) {
  const [L, a, b] = lab(hex), c = Math.hypot(a, b), h = (Math.atan2(b, a) * 180 / Math.PI + 360) % 360;
  if (c < 9) return L < 22 ? "Black" : L < 45 ? "Dark gray" : L < 72 ? "Gray" : L < 92 ? "Light gray" : "White";
  if (h > 25 && h < 95 && L < 52) return L < 35 ? "Dark brown" : h < 48 && c > 55 ? "Red" : "Rust brown";
  const base = h < 15 || h >= 345 ? (L > 60 ? "Pink" : "Crimson") : h < 45 ? (L > 62 ? "Coral" : "Red") : h < 72 ? "Orange" : h < 105 ? (c < 40 ? "Tan" : "Yellow") : h < 170 ? "Green" : h < 230 ? "Teal" : h < 295 ? "Blue" : h < 325 ? "Purple" : "Magenta";
  return L < 28 && base === "Blue" ? "Navy" : L < 35 ? "Dark " + base.toLowerCase() : base;
}
/** Needle for each layer: her choice, then a close match on the machine, then the next empty needle. */
function needles() {
  const used = new Set(), out = S.info.layers.map(() => 0);
  const first = S.info.layers.map((l) => S.info.layers.findIndex((q) => q.color === l.color));   // a color that comes back keeps its needle
  S.info.layers.forEach((l, i) => {
    if (first[i] < i) return;
    let n = S.needles[l.color];
    if (!n) {
      const c = S.rack.map((r, j) => [r ? far(r, l.color) : 1e9, j + 1]).filter(([, j]) => !used.has(j)).sort((a, b) => a[0] - b[0])[0];
      if (c && c[0] < 18) n = c[1];
    }
    out[i] = n || 0; if (n) used.add(n);
  });
  out.forEach((n, i) => {
    if (first[i] < i) { out[i] = out[first[i]]; return; }
    if (n) return;
    let j = S.rack.findIndex((r, k) => !r && !used.has(k + 1)) + 1;
    if (!j) for (j = 1; j < 15 && used.has(j); j++);
    out[i] = j; used.add(j);
  });
  return out.map((n, i) => ({ n, loaded: S.rack[n - 1] && far(S.rack[n - 1], S.info.layers[i].color) < 18 }));
}

/* ---------- preview ---------- */
const cv = $("cv"), cx = cv.getContext("2d"), sewn = el("canvas"), sx = sewn.getContext("2d");
let V = { k: 1, x: 0, y: 0, r: 1 }, drawn = 0, layer = 0, at = 0, playing = 0;
function layout() {
  const r = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight, h = hoop();
  cv.width = sewn.width = Math.max(1, W * r); cv.height = sewn.height = Math.max(1, H * r);
  const [w, t] = S.closeUp && S.info ? [S.info.w + 6, S.info.h + 6] : [h[1] + 26, h[2] + 26];
  V = { k: Math.min(W / w, H / t) * r, x: W * r / 2, y: H * r / 2, r };
  drawn = 0; layer = 0; paint();
}
function shades(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return Array.from({ length: 8 }, (_, i) => { const f = .78 + i * .045, a = i * 3.2; return `rgb(${c.map((v) => Math.min(255, v * f + a) | 0)})`; });
}
function sew(to) {
  if (!S.path) return;
  if (to < drawn) { sx.clearRect(0, 0, sewn.width, sewn.height); drawn = 0; layer = 0; }
  const p = S.path, k = V.k / 10, pal = S.info.layers.map((l) => shades(l.color));
  sx.lineCap = "round"; sx.lineWidth = Math.max(1, .42 * V.k);
  for (let i = Math.max(1, drawn); i < to; i++) {
    const c = p[i * 3 + 2];
    if (c === 2) { layer++; continue; }
    if (c === 1 || p[i * 3 - 1] === 2) continue;
    const x0 = p[i * 3 - 3], y0 = p[i * 3 - 2], x1 = p[i * 3], y1 = p[i * 3 + 1];
    // Thread catches light by direction, as real satin does.
    const s = Math.abs(Math.cos(Math.atan2(y1 - y0, x1 - x0) - .9));
    sx.strokeStyle = pal[Math.min(layer, pal.length - 1)][Math.min(7, s * 6 + (i % 3) * .6 | 0)];
    sx.beginPath(); sx.moveTo(x0 * k + V.x, y0 * k + V.y); sx.lineTo(x1 * k + V.x, y1 * k + V.y); sx.stroke();
  }
  drawn = Math.max(to, drawn);
}
function paint() {
  sew(at);
  const [, w, h, round] = hoop(), k = V.k;
  cx.clearRect(0, 0, cv.width, cv.height);
  const ring = (grow) => { cx.beginPath(); const a = w + grow * 2, b = h + grow * 2; round ? cx.arc(V.x, V.y, a / 2 * k, 0, 7) : cx.roundRect(V.x - a / 2 * k, V.y - b / 2 * k, a * k, b * k, 18 * k); };
  cx.save();
  cx.shadowColor = "#0006"; cx.shadowBlur = 14 * V.r; cx.shadowOffsetY = 5 * V.r;
  ring(4); cx.lineWidth = 8 * k; cx.strokeStyle = "#14806e"; cx.stroke(); cx.restore();
  ring(6.4); cx.lineWidth = 1 * k; cx.strokeStyle = "#5cc0ae"; cx.stroke();
  cx.drawImage(sewn, 0, 0);
  if (at >= S.n) for (const q of S.info?.warnings || []) for (const [x, y, rx, ry] of q.spots) {
    for (const [lw, col] of [[5, "#fff"], [2.5, "#c2410c"]]) { const a = Math.max(rx * k + 4 * V.r, 9 * V.r), b = Math.max(ry * k + 4 * V.r, 9 * V.r); cx.beginPath(); cx.roundRect(V.x + x * k - a, V.y + y * k - b, 2 * a, 2 * b, Math.min(a, b, 12 * V.r)); cx.lineWidth = lw * V.r; cx.strokeStyle = col; cx.stroke(); }
  }
  if (at < S.n && at > 0) {
    const x = S.path[at * 3 - 3] * k / 10 + V.x, y = S.path[at * 3 - 2] * k / 10 + V.y, r = V.r;
    cx.fillStyle = "#f4f6f8"; cx.strokeStyle = "#39424f"; cx.lineWidth = r;
    cx.beginPath(); cx.moveTo(x, y); cx.lineTo(x - 4 * r, y - 14 * r); cx.lineTo(x - 4 * r, y - 64 * r); cx.lineTo(x + 4 * r, y - 64 * r); cx.lineTo(x + 4 * r, y - 14 * r); cx.closePath(); cx.fill(); cx.stroke();
  }
  $("scrub").value = at;
}
function stop() { cancelAnimationFrame(playing); playing = 0; $("play").textContent = "Watch it sew"; }
function play(seconds = 14) {
  if (!S.n) return;
  if (at >= S.n) at = 0;
  $("play").textContent = "Pause";
  let last = performance.now(), pos = at;
  const step = (t) => {
    pos += S.n / seconds * Math.min(.1, (t - last) / 1000); last = t; at = Math.min(S.n, Math.max(0, pos | 0)); paint();
    at < S.n ? playing = requestAnimationFrame(step) : stop();
  };
  playing = requestAnimationFrame(step);
}
$("look").onclick = () => $("checks").scrollIntoView({ behavior: still ? "auto" : "smooth" });
$("play").onclick = () => playing ? stop() : play();
$("scrub").oninput = (e) => { stop(); at = +e.target.value; paint(); };
$("zoom").onclick = () => { S.closeUp = !S.closeUp; $("zoom").setAttribute("aria-pressed", S.closeUp); layout(); };
new ResizeObserver(() => layout()).observe($("stage"));

/* ---------- controls ---------- */
const svg = (d) => `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${d}"/></svg>`;
for (const [id, [name, d]] of Object.entries(ITEMS)) {
  const b = el("button", { innerHTML: svg(d) }); b.append(name); b.dataset.item = id;
  b.onclick = () => { S.item = id; S.preset = null; S.extra.clear(); const p = ITEMS[id][2][0]; setPreset(p); };
  $("items").append(b);
}
for (const c of CLOTHS) { const b = el("button", { style: `background:${c};--c:${c}`, title: colorName(c), ariaLabel: `${colorName(c)} fabric` }); b.dataset.c = c; b.onclick = () => { S.cloth = c; render(); }; $("cloths").append(b); }
$("cloths").append(el("input", { type: "color", ariaLabel: "Another fabric color", title: "Another color", oninput: (e) => { S.cloth = e.target.value; render(); } }));
HOOPS.forEach((h, i) => $("hoopSel").append(new Option(h[0], i)));
$("hoopSel").prepend(new Option("Smallest that fits", "auto")); $("hoopSel").append(new Option("My own size", "own")); $("hoopSel").value = "auto";
$("hoopSel").onchange = (e) => { S.hoop = e.target.value; layout(); render(); };
[$("hw").value, $("hh").value] = S.own;
$("hw").onchange = $("hh").onchange = () => { S.own = [+$("hw").value || 200, +$("hh").value || 200]; store.set("own", S.own); layout(); render(); };
function setPreset(p) { S.preset = p[0]; S.width = p[1] * IN; S.height = p[2] * IN; restitch(); render(); }
function setWidth(mm) { S.preset = null; S.width = mm; S.height = null; restitch(); render(); }
$("width").onchange = (e) => { const v = +e.target.value; if (v > 0) setWidth(S.unit === "in" ? v * IN : v); else render(); };
$("unit").value = S.unit; $("unit").onchange = (e) => { S.unit = e.target.value; store.set("unit", S.unit); $("width").step = S.unit === "in" ? .25 : 1; render(); };
$("colors").onchange = (e) => { S.colors = Math.min(15, Math.max(1, Math.round(+e.target.value) || (S.pet ? 9 : 8))); restitch(); render(); };
for (const id of ["keepBg", "fillInside"]) $(id).onchange = (e) => { S[id] = e.target.checked; restitch(); };

const presets = () => S.item ? ITEMS[S.item][2] : ANY;
function applyFix(f) { if (f.width) setWidth(f.width); if (f.fillInside) { S.fillInside = true; restitch(); render(); } if (f.pet || f.trace) openTracer(); }
const allWarnings = () => S.info ? [hoopWarning(), ...S.info.warnings].filter(Boolean) : [];
const minutes = () => Math.max(1, Math.round((S.info.stitches / 700) + S.info.trims * .1 + S.info.layers.length * .2));

function render() {
  document.documentElement.style.setProperty("--cloth", S.cloth);
  for (const b of $("items").children) b.setAttribute("aria-pressed", b.dataset.item === S.item);
  for (const b of $("cloths").querySelectorAll("button")) b.setAttribute("aria-pressed", b.dataset.c === S.cloth);
  $("sizes").replaceChildren(...presets().map((p) => {
    const b = el("button", { onclick: () => setPreset(p) }, p[0], el("small", { textContent: `fits ${show(p[1] * IN)} × ${show(p[2] * IN)}` }));
    b.setAttribute("aria-pressed", S.preset === p[0]); return b;
  }));
  for (const b of $("styles").children) b.setAttribute("aria-pressed", (b.dataset.pet === "1") === S.pet);
  for (const b of $("examples").querySelectorAll("button")) b.setAttribute("aria-pressed", b.dataset.ex === S.example);
  $("retrace").hidden = !S.pet; $("artOnly").hidden = S.pet;
  $("ownHoop").hidden = S.hoop !== "own";
  $("colors").value = S.colors; $("fillInside").checked = S.fillInside; $("keepBg").checked = S.keepBg;
  const extras = presets().filter((p) => p[0] !== S.preset);
  $("extra").replaceChildren(...extras.map((p) => el("label", { className: "tick" },
    el("input", { type: "checkbox", checked: S.extra.has(p[0]), onchange: (e) => { e.target.checked ? S.extra.add(p[0]) : S.extra.delete(p[0]); render(); } }), `${p[0]} (fits ${show(p[1] * IN)} × ${show(p[2] * IN)})`)));
  $("save").textContent = S.extra.size ? `Download ${S.extra.size + 1} sizes` : "Download DST";
  $("cones").replaceChildren(...S.rack.map((c, i) => {
    const set = (v) => { S.rack[i] = v; store.set("rack", S.rack); render(); };
    const d = el("div", { className: c ? "" : "none" }, `${i + 1}`, el("input", { type: "color", value: c || "#ffffff", ariaLabel: `Thread on needle ${i + 1}`, onchange: (e) => set(e.target.value) }));
    if (c) d.append(el("button", { className: "link", textContent: "clear", ariaLabel: `Clear needle ${i + 1}`, onclick: () => set(null) }));
    return d;
  }));
  if (!S.info) return;
  const I = S.info;
  if (document.activeElement !== $("width")) $("width").value = S.stale && !S.height ? +(S.unit === "in" ? S.width / IN : S.width).toFixed(2) : +(S.unit === "in" ? I.w / IN : I.w).toFixed(S.unit === "in" ? 2 : 0);
  $("tall").textContent = S.stale ? "" : `× ${show(I.h)} tall`;
  $("facts").textContent = `${show(I.w)} × ${show(I.h)}, ${I.stitches.toLocaleString()} stitches, about ${minutes()} min`;

  const ws = allWarnings();
  $("checks").hidden = $("look").hidden = !ws.length;
  $("look").textContent = `${ws.length} thing${ws.length > 1 ? "s" : ""} to check`;
  $("warns").replaceChildren(...ws.map((w) => { const d = el("div", { className: "warn" }, el("p", { textContent: w.text })); if (w.fix) d.append(el("button", { textContent: w.fix.label, onclick: () => applyFix(w.fix) })); return d; }));

  const a = S.item && I.advice;
  $("recipe").replaceChildren(...(a ? [
    ...(a.topping ? [ply("film", a.topping, "On top, so stitches do not sink in")] : []),
    ply("fab", a.name, `Use a ${a.needle} needle`), ply("stab", a.stabilizer, "Underneath, hooped with the fabric"),
    el("p", { textContent: [a.why, a.tip].filter(Boolean).join(" ") })] : [el("p", { textContent: "Pick what you are sewing on and this will tell you which stabilizer, topping and needle to use." })]));

  const nd = needles();
  $("threads").replaceChildren(...I.layers.map((l, i) => {
    const sel = el("select", { ariaLabel: `Needle for ${colorName(l.color)}`, onchange: (e) => { S.needles[l.color] = +e.target.value; render(); } }, ...S.rack.map((_, j) => new Option(`Needle ${j + 1}`, j + 1)));
    sel.value = nd[i].n;
    const any = S.rack.some(Boolean);
    return el("li", {}, el("i", { style: `background-color:${l.color}` }),
      el("span", {}, colorName(l.color), el("small", { className: any && !nd[i].loaded ? "need" : "", textContent: any ? (nd[i].loaded ? "On the machine" : "Load this thread") : `${l.stitches.toLocaleString()} stitches` })),
      sel, I.layers.length > 1 && !(S.pet && i >= S.colors) && I.layers.findIndex((q) => q.color === l.color) === i ? el("button", { className: "link", textContent: "Leave out", onclick: () => { S.skip.push(l.color); restitch(); render(); } }) : "");
  }), ...(S.skip.length ? [el("li", {}, el("i", { style: `background-color:${S.skip.at(-1)}` }), `${S.skip.length} left out`, "", el("button", { className: "link", textContent: "Put back", onclick: () => { S.skip = []; restitch(); render(); } }))] : []));
  paint();
}
const ply = (cls, name, sub) => el("div", { className: `ply ${cls}` }, el("i"), el("div", {}, el("b", { textContent: name }), el("span", { textContent: sub })));

/* ---------- download ---------- */
const safe = (s) => s.replace(/[^\w-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40) || "design";
function give(bytes, name, type) { const a = el("a", { href: URL.createObjectURL(new Blob([bytes], { type })), download: name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2e4); }
const table = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc = (b) => { let c = ~0; for (const v of b) c = table[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0; };
function zip(files) {
  const parts = [], dir = []; let off = 0;
  for (const [name, data] of files) {
    const n = new TextEncoder().encode(name), head = (sig, extra) => {
      const v = new DataView(new ArrayBuffer(sig === 0x04034b50 ? 30 : 46)); let o = 0;
      const u2 = (x) => { v.setUint16(o, x, true); o += 2; }, u4 = (x) => { v.setUint32(o, x, true); o += 4; };
      u4(sig); if (extra) u2(20); u2(20); u2(0); u2(0); u2(0); u2(0x5c21); u4(crc(data)); u4(data.length); u4(data.length); u2(n.length); u2(0);
      if (extra) { u2(0); u2(0); u2(0); u4(0); u4(off); }
      return new Uint8Array(v.buffer);
    };
    const local = head(0x04034b50); dir.push(head(0x02014b50, true), n); parts.push(local, n, data); off += local.length + n.length + data.length;
  }
  const size = dir.reduce((s, d) => s + d.length, 0), e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...dir, new Uint8Array(e.buffer)]);
}
$("save").onclick = async () => {
  if (S.stale || !S.dst) return;
  if (!S.extra.size) return give(S.dst, safe(S.name) + ".dst", "application/octet-stream");
  $("save").disabled = true;
  try {
    const label = (n, i) => `${safe(S.name)}_${safe(n)}_${(i.w / IN).toFixed(1)}in.dst`;
    const files = [[label(S.preset || "main", S.info), S.dst]];
    for (const p of presets().filter((q) => S.extra.has(q[0]) && q[0] !== S.preset)) {
      busy(`Stitching ${p[0].toLowerCase()}…`);
      const r = await engine(options({ width: p[1] * IN, height: p[2] * IN }));
      files.push([label(p[0], r.info), r.dst]);
    }
    busy(""); give(zip(files), safe(S.name) + "_sizes.zip", "application/zip");
  } catch (e) { busy(e.message, true); }
  $("save").disabled = S.stale;
};
$("print").onclick = () => {
  if (!S.info) return;
  const keep = S.closeUp; S.closeUp = true; stop(); at = S.n; layout();
  const pic = el("canvas", { width: sewn.width, height: sewn.height }), g = pic.getContext("2d");
  g.fillStyle = S.cloth; g.fillRect(0, 0, pic.width, pic.height); g.drawImage(sewn, 0, 0);
  const I = S.info, a = S.item && I.advice, nd = needles();
  const row = (...c) => el("tr", {}, ...c.map((x) => el("td", {}, x)));
  const img = el("img", { src: pic.toDataURL() });
  $("sheet").replaceChildren(el("h1", { textContent: S.name }), el("p", { textContent: `${$("facts").textContent}. Hoop: ${hoop()[0]}.` }), img,
    el("table", {}, el("tr", {}, ...["Order", "Thread", "Color", "Needle", "Stitches"].map((t) => el("th", { textContent: t }))),
      ...I.layers.map((l, i) => row(`${i + 1}`, el("i", { style: `background:${l.color}` }), `${colorName(l.color)} ${l.color}`, `${nd[i].n}`, l.stitches.toLocaleString()))),
    ...(a ? [el("p", {}, `Sewing on: ${a.name}. Stabilizer: ${a.stabilizer}. Topping: ${a.topping || "none"}. Needle: ${a.needle}.`), el("p", { textContent: a.tip })] : []),
    ...allWarnings().map((w) => el("p", { textContent: "Check: " + w.text })));
  S.closeUp = keep; layout();
  img.decode().finally(() => print());
};

/* ---------- start ---------- */
const chooseHint = matchMedia("(pointer: coarse)").matches ? "Tap to choose your own" : "Click to choose your own, or drop one anywhere";
$("picHint").textContent = chooseHint;
render();
const un64 = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
const EXAMPLES = { simple: ["Simple Daisy", "simple-daisy", "sample"], fur: ["Detailed Daisy", "detailed-daisy", "daisy-fur"] };
async function example(id, first) {
  const [title, name, file] = EXAMPLES[id], mine = ++asked;
  try {
    const [j, png] = await Promise.all([fetch(file + ".json").then((r) => r.json()), fetch(file + ".png").then((r) => r.arrayBuffer())]);
    if (mine !== asked || (first && S.bytes)) return;
    const touched = first && (latest || S.stale);
    S.bytes = new Uint8Array(png); S.name = name; S.example = id;
    usePet(id === "fur"); S.trace = null; S.eyes = j.eyes || [];
    $("thumb").src = file + ".png"; $("picName").textContent = title; $("picHint").textContent = chooseHint;
    if (touched) return restitch(0);
    clearTimeout(timer); latest++;       // drop anything still being stitched
    Object.assign(S, { item: null, preset: null, width: 127, height: null, keepBg: false, fillInside: false }); S.extra.clear(); busy(ready || dead ? "" : $("busy").textContent);
    take({ info: j.info, path: un64(j.path).buffer, dst: un64(j.dst) }, true);
    if (!still) { at = 0; play(5); }
  } catch { if (!first) busy("That example did not load. Check the internet connection and try again.", true); }
}
for (const b of $("examples").querySelectorAll("button")) b.onclick = () => example(b.dataset.ex);
example("simple", true);
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js");

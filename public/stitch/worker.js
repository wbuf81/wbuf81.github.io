// Runs the Python stitch engine off the main thread.
const V = "314.0.8", CDN = `https://cdn.jsdelivr.net/pyodide/v${V}/full/`;
let py;
const boot = (async () => {
  const say = (text) => postMessage({ type: "boot", text });
  say("Loading the stitch engine. The first time takes a little longer.");
  const { loadPyodide } = await import(CDN + "pyodide.mjs");
  py = await loadPyodide({ indexURL: CDN, packageBaseUrl: CDN, lockFileURL: new URL("engine/lock.json", self.location).href });
  say("Threading the needles.");
  await py.loadPackage(["numpy", "scipy", "scikit-image", "shapely", "networkx", "pillow"], { messageCallback() {} });
  const get = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(`${u} did not load (${r.status})`); return r; };
  py.unpackArchive(await (await get("engine/pyembroidery.zip")).arrayBuffer(), "zip");
  py.FS.writeFile("stitch.py", await (await get("engine/stitch.txt")).text());
  py.runPython("import sys; sys.path.insert(0, '.'); import stitch");
  postMessage({ type: "ready" });
})().catch((e) => postMessage({ type: "dead", text: String(e.message || e).split("\n").slice(-3).join(" ") }));

onmessage = async ({ data: m }) => {
  await boot;
  let r;
  try {
    const f = py.globals.get("stitch").web_convert;
    r = f(m.bytes, JSON.stringify(m.options));
    const o = r.toJs({ dict_converter: Object.fromEntries });
    if (o.error) postMessage({ type: "error", id: m.id, text: o.error });
    else postMessage({ type: "done", id: m.id, dst: o.dst.slice(), path: o.path.slice().buffer, info: JSON.parse(o.info) });
  } catch (e) {
    postMessage({ type: "error", id: m.id, text: "The engine could not stitch this picture. Try a simpler or smaller one.", detail: String(e) });
  } finally { r?.destroy?.(); }
};

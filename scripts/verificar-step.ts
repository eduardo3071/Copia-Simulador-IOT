// Reads every STEP of pacote-montagem/mecanica back and compares its volume and size with the STL of the same part.
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import opencascade from "replicad-opencascadejs";
import { importSTEP, measureVolume, setOC } from "replicad";
import { readBinaryStl, stlBounds, stlVolume } from "../packages/adapter-cad/src/stl.ts";

const require = createRequire(import.meta.url);
setOC(await opencascade({ wasmBinary: readFileSync(require.resolve("replicad-opencascadejs/wasm")) }));
const root = new URL("../pacote-montagem/mecanica/", import.meta.url);
let bad = 0;
for (const dir of readdirSync(root)) {
  for (const f of readdirSync(new URL(`${dir}/`, root)).filter((n) => n.endsWith(".step"))) {
    const bytes = readFileSync(new URL(`${dir}/${f}`, root));
    const solid = await importSTEP(new Blob([bytes]));
    const vStep = measureVolume(solid) / 1000;
    const bb = solid.boundingBox;
    const tri = readBinaryStl(readFileSync(new URL(`${dir}/${f.replace(/\.step$/, ".stl")}`, root)).buffer as ArrayBuffer);
    const vStl = stlVolume(tri) / 1000;
    const size = stlBounds(tri).size;
    const dv = Math.abs(vStep - vStl) / vStl;
    // compare the three sizes sorted, so the axis order of each library does not matter
    const sorted = (v: number[]) => [...v].sort((x, y) => x - y);
    const a = sorted([bb.width, bb.depth, bb.height]);
    const b = sorted([size[0]!, size[1]!, size[2]!]);
    const ds = Math.max(...a.map((s, i) => Math.abs(s - b[i]!)));
    const ok = dv < 0.01 && ds < 0.1;
    if (!ok) bad++;
    console.log(`${ok ? "ok " : "ERRO"} ${dir}/${f}: ${vStep.toFixed(2)} cm3 (STL ${vStl.toFixed(2)}), ${bb.width.toFixed(1)} x ${bb.depth.toFixed(1)} x ${bb.height.toFixed(1)} mm`);
  }
}
process.exit(bad ? 1 : 0);

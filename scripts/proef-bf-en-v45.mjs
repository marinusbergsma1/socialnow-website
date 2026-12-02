#!/usr/bin/env node
// Proef, Marinus 2 dec 2026 ("Optie 2 nu"): de Engelse BF-speelpagina speelt story v45 (31,43 s) in plaats van v15 (33,00 s).
// Gebruik: node scripts/proef-bf-en-v45.mjs [--online]   (rood op v15, groen op v45). Vraagt ffprobe.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const duur = (f) => { try { return Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString().trim()); } catch { return NaN; } };
const D = "public/video/black-friday", MP4 = "socialnow-bf-elt-case-5x4-en-v45.mp4", POSTER = "socialnow-bf-elt-case-5x4-en-v45-poster.jpg";
const h = fs.readFileSync(`${D}/elt-case-en.html`, "utf8");
const src = (h.match(/<video[^>]*\ssrc="([^"]+)"/) || [])[1] || "";
eis(src === `/video/black-friday/${MP4}`, `pagina speelt ${MP4} (nu: ${src})`);
eis(h.includes(`poster="/video/black-friday/${POSTER}"`) && fs.existsSync(`${D}/${POSTER}`), "poster v45 staat er en hangt aan de video");
const lokaal = path.join("public", src);
const d = fs.existsSync(lokaal) ? duur(lokaal) : NaN;
eis(Math.abs(d - 31.433) < 0.05, `video duurt 31,43 s (nu: ${d.toFixed(2)} s)`);
eis(fs.existsSync(lokaal) && fs.statSync(lokaal).size < 12e6, "webversie kleiner dan 12 MB");
eis(h.includes('lang="en"') && h.includes("noindex") && h.includes('href="/book?source=mail"'), "taal en, noindex, knop naar /book blijft");
if (process.argv.includes("--online")) {
  const r = await fetch("https://socialnow.nl/video/black-friday/elt-case-en.html");
  const oh = await r.text(); const os_ = (oh.match(/<video[^>]*\ssrc="([^"]+)"/) || [])[1] || "";
  eis(r.status === 200 && os_ === `/video/black-friday/${MP4}`, `online: pagina 200 en speelt ${MP4} (nu: ${r.status} ${os_})`);
  const v = await fetch(`https://socialnow.nl${os_}`); const tmp = path.join(os.tmpdir(), "proef-bf-en-v45.mp4");
  fs.writeFileSync(tmp, Buffer.from(await v.arrayBuffer()));
  const od = duur(tmp);
  eis(v.status === 200 && Math.abs(od - 31.433) < 0.05, `online: video 200 en 31,43 s (nu: ${v.status} ${od.toFixed(2)} s)`);
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);

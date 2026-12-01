#!/usr/bin/env node
// Proef 1 dec 2026 (Marinus: "Zet deze live op SocialNow.nl", bij GROWTH PACKAGE DEAL THUMBNAIL.png): het nieuwe beeld met de
// Growth Package Deal-sticker is het startbeeld van de Black Friday-film (homepage-switch en BlackFridayBlok). Het mailbeeld
// (poster-mail.jpg) blijft ongewijzigd, zodat verstuurde en klaarstaande mails niet veranderen. Rood op main, groen op de tak.
import fs from "node:fs";
import crypto from "node:crypto";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const THUMB = "public/video/black-friday/socialnow-black-friday-thumbnail.jpg";
const MAIL = "public/video/black-friday/socialnow-black-friday-5x4-nl-poster-mail.jpg";
const hash = (p) => (fs.existsSync(p) ? crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex") : "");
const b = fs.existsSync(THUMB) ? fs.readFileSync(THUMB) : Buffer.alloc(0);
// JPEG-afmeting uit het SOF-segment
let w = 0, h = 0;
for (let i = 2; i < b.length - 9; ) { if (b[i] !== 0xff) break; const m = b[i + 1], l = b.readUInt16BE(i + 2);
  if (m >= 0xc0 && m <= 0xc3) { h = b.readUInt16BE(i + 5); w = b.readUInt16BE(i + 7); break; } i += 2 + l; }
eis(hash(THUMB) === "28f65945cde786c15cb00ad6578ab7991820aa17c4f4ad909c5c21b411df9fbc", "thumbnail is het nieuwe Growth Package Deal-beeld");
eis(w === 1350 && h === 1080, "thumbnail is 1350x1080 (5:4, past in het dealkader)");
eis(b.length > 0 && b.length < 250_000, "thumbnail is kleiner dan 250 KB");
eis(hash(MAIL) === "a38042433a6b1fbf80612758fee573feace337cdccf455555299495b100fefaf", "mailbeeld poster-mail.jpg is niet veranderd");
const kop = fs.readFileSync("proposal/HeaderAlgemeen.tsx", "utf8"), blok = fs.readFileSync("proposal/BlackFridayBlok.tsx", "utf8");
eis(/const DEAL_POSTER = "\/video\/black-friday\/socialnow-black-friday-thumbnail\.jpg"/.test(kop) && /const POSTER = "\/video\/black-friday\/socialnow-black-friday-thumbnail\.jpg"/.test(blok), "homepage-switch en Black Friday-blok tonen deze thumbnail");
if (fouten.length) { console.log(`\n${fouten.length} eis(en) rood`); process.exit(1); }
console.log("\nalles groen");

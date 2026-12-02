#!/usr/bin/env node
// Proef, Marinus 2 dec 2026: "Zet maar in de email voor sales ... en bedrijf verplicht in onboarding op website invullen
// en daar ook overal live zetten." NL-speelpagina draait story v43; bedrijf is verplicht in de Black Friday-onboarding
// en in de agenda (/afspraak, /book), zowel in de browser als op de server (api/afspraak.js).
// Gebruik: node scripts/proef-bf-v43-bedrijf.mjs [--online]   (rood op main, groen op de tak)
import fs from "node:fs";
const fouten = [];
const eis = (ok, t) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${t}`); if (!ok) fouten.push(t); };
const lees = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "");
const D = "public/video/black-friday";
const mp4 = `${D}/socialnow-bf-elt-case-5x4-nl-v43.mp4`;
const groot = fs.existsSync(mp4) ? fs.statSync(mp4).size : 0;
eis(groot > 1e6 && groot < 12e6, `v43-webvideo staat er (1–12 MB, nu ${(groot / 1e6).toFixed(1)} MB)`);
if (groot) { const b = fs.readFileSync(mp4); eis(b.indexOf("moov") > 0 && b.indexOf("moov") < b.indexOf("mdat"), "v43-webvideo is faststart (moov vóór mdat)"); }
else eis(false, "v43-webvideo is faststart (moov vóór mdat)");
eis(fs.existsSync(`${D}/socialnow-bf-elt-case-5x4-nl-v43-poster.jpg`) && fs.existsSync(`${D}/socialnow-bf-elt-case-5x4-nl-v43-mail.jpg`), "poster en mailstartbeeld v43 staan er");
const nl = lees(`${D}/elt-case.html`);
eis(nl.includes('src="/video/black-friday/socialnow-bf-elt-case-5x4-nl-v43.mp4"') && nl.includes('poster="/video/black-friday/socialnow-bf-elt-case-5x4-nl-v43-poster.jpg"'), "NL-speelpagina speelt v43 met nieuwe poster");
eis(/aantoonbaar succesvol bedrijf/.test(nl) && /AI-native bedrijf/.test(nl) && nl.includes("noindex"), "NL-speelpagina noemt de nieuwe doelgroep en blijft noindex");
eis(lees(`${D}/elt-case-en.html`).includes('src="/video/black-friday/socialnow-bf-elt-case-5x4-en.mp4"'), "EN-speelpagina ongemoeid");
const gw = lees("proposal/GratisWebsite.tsx");
eis(/<input required[^>]*value=\{a\.bedrijf\}/.test(gw) && gw.includes("a.bedrijf.trim().length < 2"), "Black Friday-onboarding: bedrijfsnaam verplicht (required + controle)");
for (const p of ["public/afspraak/index.html", "public/book/index.html"]) {
  const h = lees(p);
  eis(!/if \(viaMail\) \{\s*const \{ company/.test(h) && /if \(mailTicket\) \{\s*const \{ company/.test(h) && /name="company" required/.test(h),
    `${p}: bedrijf verplicht, ook via ?bron=mail (alleen verborgen bij persoonlijk mailticket)`);
}
// Server: boeken zonder bedrijf mag de agenda nooit bereiken.
const echt = globalThis.fetch; let geroepen = 0;
globalThis.fetch = async () => { geroepen++; return new Response(JSON.stringify({ status: "booked" }), { status: 200 }); };
const { default: handler } = await import("../api/afspraak.js");
const boek = async (extra) => { let uit; const res = { setHeader() {}, status(c) { this.c = c; return this; }, json(j) { uit = j; return this; } };
  await handler({ method: "POST", headers: { "content-type": "application/json" }, body: { operation: "book", token: "t", firstName: "A", lastName: "B", email: "a@b.nl", ...extra } }, res); return uit; };
geroepen = 0; const zonder = await boek({ viaMail: true });
eis(zonder?.status === "invalid" && geroepen === 0, "server: boeking zonder bedrijf → invalid, niet naar de agenda");
geroepen = 0; const leeg = await boek({ company: "  " });
eis(leeg?.status === "invalid" && geroepen === 0, "server: boeking met leeg bedrijf → invalid");
geroepen = 0; const met = await boek({ company: "ELT Live" });
eis(met?.status === "booked" && geroepen === 1, "server: boeking met bedrijf gaat door");
globalThis.fetch = echt;
if (process.argv.includes("--online")) {
  for (const [p, moet] of [["/video/black-friday/elt-case.html", "nl-v43.mp4"], ["/video/black-friday/socialnow-bf-elt-case-5x4-nl-v43.mp4", null], ["/video/black-friday/socialnow-bf-elt-case-5x4-nl-v43-mail.jpg", null], ["/afspraak", "if (mailTicket) {"], ["/book", "if (mailTicket) {"]]) {
    const r = await echt(`https://socialnow.nl${p}`, { headers: moet ? {} : { Range: "bytes=0-100" } });
    const t = moet ? await r.text() : "";
    eis([200, 206].includes(r.status) && (!moet || t.includes(moet)), `online: ${p} (${r.status})`);
  }
  const r = await echt("https://socialnow.nl/api/afspraak", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ operation: "book", token: "proef", firstName: "Proef", lastName: "Proef", email: "proef@example.com" }) });
  eis((await r.json()).status === "invalid", "online: api/afspraak weigert boeking zonder bedrijf");
}
console.log(fouten.length ? `\n${fouten.length} eis(en) rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);

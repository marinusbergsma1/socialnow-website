// Proef zakelijke site (22 december 2026, Marinus). Statisch: leest de bron. Rood op main van voor die dag, groen erna.
import { existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:net";
const lees = (p) => (existsSync(p) ? readFileSync(p, "utf8") : "");
const P = "proposal/";
const home = lees(P + "NieuweHome.tsx"), onder = lees(P + "NieuweHomeOnder.tsx"), dienst = lees(P + "ServicesPage.tsx"), contact = lees(P + "ContactNieuw.tsx"), connect = lees(P + "ConnectPagina.tsx"), gedeeld = lees(P + "Zakelijk.tsx"), css = lees(P + "zakelijk.css"), nav = lees(P + "nav-hero.css"), site = lees(P + "WebsiteProposal.tsx"), prod = lees(P + "Producten.tsx");
// Pil (met pijl) hoort bij /projecten en staat alleen in dit bestand; telt hier niet mee.
const nieuw = home.replace(/^import \{ ArrowUpRight[^\n]*\n/m, "").replace(/export function Pil[\s\S]*?\n}\n/, "") + onder + dienst + contact + connect + gedeeld;
let fout = 0;
const eis = (naam, ok) => { console.log(`${ok ? "groen" : "ROOD "} ${naam}`); if (!ok) fout++; };
// 25 december 2026 (Marinus): "Dit is perfect. Verwerk op mijn website": Custom ERP Software and Human Expertise, met de zin eronder.
eis("kop en zin van de homepage volgen de slogan", home.includes("<h1>ERP-software op maat en menselijke expertise</h1>") && home.includes("Eén AI-systeem, gebouwd rond je bedrijf, met de juiste experts naast je."));
eis("Engelse kop en zin zijn letterlijk de slogan", (() => { const d = JSON.parse(lees(P + "i18n/en.json")); return d["ERP-software op maat en menselijke expertise"] === "Custom ERP Software and Human Expertise" && d["Eén AI-systeem, gebouwd rond je bedrijf, met de juiste experts naast je."] === "One AI-powered system built around your business, with the right experts beside you."; })());
eis("dezelfde slogan in de gegevens voor zoekmachines en AI", ["scripts/brand-schema.mjs", "public/socialnow-facts.json"].every((f) => lees(f).includes("Custom ERP Software and Human Expertise")));
eis("profielen in kleur", css.length > 0 && !/grayscale/.test(css));
eis("menubalk wit, met het logo voor wit", /\.h-header\.nh-balk \{ background: #fff;/.test(nav) && lees(P + "WebsiteProposal.tsx").includes("SocialNow-Logo-2026-licht-400.webp"));
eis("Connect in het menu en als route", prod.includes('["/connect", "Connect"]') && site.includes('path="/connect"'));
eis("het eerste blok legt Connect uit, zonder stappen en zonder tweede Connect-blok", /<Klanten \/>\s*<Connect \/>\s*<Werk \/>/.test(onder) && onder.includes("SocialNow Connect is een besloten online omgeving") && !/ConnectStappen|zk-verschil/.test(onder) && onder.includes("socialnow-connect-2026-op-wit.webp") && existsSync("public/images/home-header/socialnow-connect-2026-op-wit.webp"));
// 25 december 2026 (Marinus): "project tekst, tekst project naast elkaar."
eis("AZ en de films: project met tekst ernaast, daarna tekst met project ernaast", !/zk-paar/.test(onder + css) && /\{GROWTH\.map\(\(w\) => <WerkCase/.test(onder) && /\.zk \.zk-case:nth-of-type\(even\) > :first-child \{ order: 1; \}/.test(css));
eis("softwareprojecten wisselen beeld links en beeld rechts af", /\.zk \.zk-case:nth-of-type\(even\) > :first-child \{ order: 1; \}/.test(css));
eis("kWh toont 100 leads in één week en het ERP-werk in Odoo", onder.includes('["100", "leads in één week"]') && /kWh Garant.*Odoo, het ERP-systeem/.test(onder) && /ERP-systeem zoals Odoo/.test(prod));
// 23 december 2026 (Marinus): het oude Connect-logo stond scheef en de boog bij de roze bol was donker. De oude bestanden mogen niet terugkomen.
// 23 december 2026 (Marinus): "Maak dit meer specialisten en projecten."
eis("Connect gaat over specialisten en projecten, in het meervoud", onder.includes("waarin je met specialisten samenwerkt aan je projecten.") && !onder.includes("met een specialist samenwerkt"));
eis("kop en paginatitel van Connect staan in het meervoud", [onder, connect].every((b) => b.includes("De juiste specialisten voor je projecten.")) && ![onder, connect, lees(P + "WebsiteProposal.tsx"), lees("scripts/brand-meta.mjs"), lees("scripts/postbuild.mjs")].some((b) => /juiste specialist voor je opdracht|right specialist for your project\b|richtige Spezialist für|bon spécialiste pour|especialista adecuado para|specialista giusto per|especialista certo para|właściwy specjalista do|rätt specialist för|rette specialist til/.test(b)));
// 23 december 2026 (Marinus over het blok livecommunicatie): "Dit onderdeel mag eruit. Is verwarrend."
eis("geen blok over livecommunicatie, en reviews staan niet wit op wit onder het team", !/id="livecommunicatie"|<Live \/>/.test(onder) && /<Team \/>\s*<Reviews \/>/.test(onder) && /is-mist" id="ervaring"/.test(onder));
eis("de oude logobestanden zijn weg", ["home-header/socialnow-connect.webp", "home-header/socialnow-connect.png", "home-header/socialnow-connect-op-wit.webp", "merk/socialnow-connect.webp", "klein/SocialNow-Logo-2026-op-wit-400.webp", "klein/socialnow-logo-zwart-horizontaal-48.webp", "SocialNow-OS-Logo.webp", "SocialNow-OS-Logo-transparant.webp", "merk/socialnow-os-bijgesneden.webp"].every((f) => !existsSync("public/images/" + f)) && !/socialnow-connect\.(webp|png)/.test(onder + connect + lees(P + "HomeHeader.tsx")));
eis("nergens een kaal keuzemenu", !/<select\b/.test(nieuw + lees(P + "TeamCallTile.tsx")));
eis("geen pijltjes op de zakelijke pagina's en in het menu", nieuw.length > 0 && !/ArrowUpRight|ArrowRight|Chevron|[↗→]/.test(nieuw.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "") + prod.replace(/\/\/[^\n]*/g, "") + lees(P + "LanguageSwitch.tsx")));
eis("geen prijzen op Diensten", !/€\s?\d/.test(dienst));
eis("geen negatieve letterafstand", css.length > 0 && !/letter-spacing:\s*-/.test(css));
// Tweede ronde van Marinus, 22 december 2026: softwarepartners met logo, lokale en veilige AI, video per case, vijf stappen met iconen.
const heeft = (f) => existsSync(f);
eis("softwarepartners met logo's", onder.includes("Onze softwarepartners.") && ["ethuxLogo", "~/attesso", "signalflow.webp", "komen-operation-systems-licht.webp"].every((l) => onder.includes(l)));
eis("lokale en veilige AI als eigen blok", onder.includes("Lokale en veilige AI."));
eis("veilige AI als één voorbeeld: omgeving, voorstel, logboek", ["is-omgeving", "is-voorstel", "is-log"].every((x) => onder.includes(`zk-vb ${x}`)) && /prefers-reduced-motion: reduce\) \{ [^}]*\.zk-vb \*/.test(lees(P + "zakelijk.css")));
const kb = (f) => (heeft(f) ? statSync(f).size / 1024 : Infinity);
// 23 december 2026 (Marinus): alleen de header van elke klantwebsite, in een loop. Nieuwe namen, zodat niemand de oude video uit de cache ziet.
const FILMS = ["vdz-brigade", "kwh-garant", "elt-live"], film = lees(P + "CaseFilm.tsx");
const samen = (eind) => FILMS.reduce((t, n) => t + kb(`public/video/cases/${n}-header${eind}`), 0);
eis("elke websitecase toont de header als video, met startbeeld en kleine versie", ["-header.mp4", "-header-960.mp4", "-header.webp"].every((x) => film.includes("${naam}" + x) && FILMS.every((n) => heeft(`public/video/cases/${n}${x}`))) && /<video[^>]*\sloop\s/.test(film));
eis("de oude video's die door de pagina scrollen zijn weg", FILMS.every((n) => [".mp4", "-960.mp4", ".webp"].every((x) => !heeft(`public/video/cases/${n}${x}`))));
eis("de drie headervideo's zijn samen lichter dan de oude", samen(".mp4") < 11200 && samen("-960.mp4") < 3950 && samen(".webp") < 300);
eis("Albert is overal Partner ELT Live", home.includes("Partner ELT Live") && !/[Ee]xtern(al)? advis/i.test((home + onder + ["content.ts", "Stappenplan.tsx", "ConnectExperts.tsx", "AdvisoryPartner.tsx"].map((x) => lees(P + x)).join("")).replace(/\/\/[^\n]*/g, "")));
eis("AZ en de films als één breed beeld met drie staande eronder", ["az-champions-league", "az-speler", "az-25k", "az-bedankt", "fast-x", "the-flash", "oppenheimer", "no-hard-feelings"].every((n) => onder.includes(`"${n}"`) && kb(`public/images/cases/groei/${n}.webp`) < 160));
eis("fotomuur in de hero blijft licht", kb("public/images/portrettenmuur-klein.webp") < 40 && kb("public/images/portrettenmuur-1798.webp") < 90 && !/portrettenmuur\.webp/.test(css));
eis("werk in twee groepen in de volgorde van Marinus", (() => { const p = ['titel="Growth Projects."', 'WerkCase']; const v = ['klant: "AZ"', 'klant: "Universal"', 'klant: "VDZ Brigade"', 'klant: "kWh Garant"', 'klant: "ELT Live"'].map((k) => onder.indexOf(k)); return p.every((k) => onder.includes(k)) && onder.includes("Software en ERP Projects.") && onder.includes("€ 100.000") && v.every((x, i) => x > 0 && (!i || x > v[i - 1])); })());
eis("VDZ, kWh en ELT tonen een schermopname van de website, zonder stappen", ["VDZ Brigade", "kWh Garant", "ELT Live"].every((k) => onder.includes(`Schermopname van de website van ${k}`)) && !onder.slice(onder.indexOf("const SOFTWARE"), onder.indexOf("function WerkCase")).includes("stappen: ["));
eis("websitevideo's zonder pauzeknop, stil bij minder beweging", !/<button|filmknop/.test(film) && !/zk-filmknop/.test(lees(P + "zakelijk.css")) && /prefers-reduced-motion/.test(film));
eis("vijf stappen met bewegende iconen", ["basis", "plan", "realisatie", "marketing", "opschalen"].every((n) => lees(P + "Zakelijk.tsx").includes(`icoon: "${n}"`)) && /li-teken/.test(css));
eis("samenwerking zonder schriftelijk akkoord wordt niet genoemd", !/LIVE Collective/i.test(nieuw));
// Livegang 22 december 2026: geen belofte zonder bewijs, geen betaalroute die nog niet draait, en het formulier loopt nooit dood.
const teksten = ["ConnectionLinks.tsx", "MensEnAI.tsx", "Stappenplan.tsx", "brand-faq.ts", "SamenEnVeilig.tsx"].map((f) => lees(P + f)).join("") + ["public/llms.txt", "public/llms-full.txt", "public/socialnow-facts.json", "scripts/partner-entities.mjs", "worker/milo-worker.js", "worker/kennis.txt"].map(lees).join("");
eis("geen winstbelofte binnen drie maanden", !/winstgevend (binnen|in) (3|drie) maanden|(3|drie) maanden winstgevend|profitable (within|in) (3|three)|drei Monaten profitabel/i.test(teksten));
eis("geen belofte over betalingen via Stripe", !/via Stripe/.test(teksten.replace(/\/\/[^\n]*/g, "")));
eis("mislukt versturen opent de mail met het bericht erin", /window\.location\.href = link/.test(contact) && contact.includes("Mail dit bericht"));
eis("twee knoppen in de hero naast elkaar op mobiel", /\.zk-held-tekst \.zk-rij \{ display: grid; grid-template-columns: repeat\(2/.test(css));
for (const taal of ["en", "de", "fr", "es", "it", "pt", "pl", "sv", "da"]) {
  const d = JSON.parse(lees(`${P}i18n/${taal}.json`) || "{}");
  const mist = ["ERP-software op maat en menselijke expertise", "Eén AI-systeem, gebouwd rond je bedrijf, met de juiste experts naast je.", "Van opdracht naar akkoord in vier stappen.", "Je bericht is niet verstuurd.", "Mail dit bericht", "Samen verder bouwen.", "Eén voorstel met een vaste prijs."].filter((k) => !d[k]);
  eis(`vertaald in ${taal}`, !mist.length);
}
// Contact: echte SMTP-uitwisseling met een nepserver op deze computer. Er gaat niets naar buiten.
if (!existsSync("server/contact.mjs")) eis("contactformulier verstuurt via de server", false);
else {
  let mail = "";
  const smtp = createServer((s) => { let data = false; s.write("220 nep\r\n"); s.on("data", (b) => { const t = b.toString(); if (data) { mail += t; if (/\r\n\.\r\n$/.test(mail)) { data = false; s.write("250 ok\r\n"); } return; } for (const r of t.split("\r\n").filter(Boolean)) { if (/^DATA/i.test(r)) { data = true; s.write("354 ga\r\n"); } else if (/^QUIT/i.test(r)) { s.write("221 dag\r\n"); s.end(); } else s.write("250 ok\r\n"); } }); });
  await new Promise((ok) => smtp.listen(0, "127.0.0.1", ok));
  const { default: nodemailer } = await import("nodemailer");
  const m = await import("../server/contact.mjs");
  const transport = nodemailer.createTransport({ host: "127.0.0.1", port: smtp.address().port, secure: false, ignoreTLS: true });
  const a = m.leesBericht({ naam: "Test\r\nBcc: x@x.nl", email: "bezoeker@example.com", bericht: "Hallo", wie: "Steef Komen" });
  eis("goed bericht komt aan bij de gekozen persoon", (await m.verstuurBericht(a, { transport })) && /To: finance@socialnow\.nl/i.test(mail) && /Reply-To: bezoeker@example\.com/i.test(mail));
  eis("geen extra kopregels via de naam", !/^Bcc:/im.test(mail));
  eis("onbekende naam gaat naar info@", m.bouwBericht(m.leesBericht({ wie: "aanvaller@example.com" })).to === "info@socialnow.nl");
  eis("mislukt versturen wordt eerlijk gemeld", (await m.verstuurBericht(a, { transport: { sendMail: async () => { throw Error("stuk"); } }, log: { error() {} } })) === false);
  smtp.close();
}
console.log(fout ? `${fout} rood` : "alles groen");
process.exit(fout ? 1 : 0);

// GEO-inhoud (3 december 2026): socialnow.nl beter citeerbaar voor AI-antwoordmachines.
// Eén vaste omschrijving overal gelijk (sinds 3 december de kerntekst), llms.txt en llms-full.txt met FAQ en casefeiten, FAQ per product in alle talen.
// Draai: node scripts/check-geo-content.mjs (exit 1 bij een rode eis).
import fs from "node:fs";

const lees = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "");
let rood = 0;
const eis = (ok, tekst) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${tekst}`); if (!ok) rood++; };

// Kerntekst van Marinus, 3 december 2026 (07_MARKETING/BIO-LINKEDIN-INSTAGRAM-20261202/KERNTEKST-20261203.md).
// EN is leidend; kort = de openingszin, lang = de volledige tekst zonder de webadressen.
const EN = [
  "We help you implement AI in your company and help you found healthy new companies that work AI native.",
  "Your business runs. That leaves two questions. Where can AI improve your current business? And which new company could you build next to it?",
  "The goal is simple: less manual work, more revenue and room to grow.",
  "In your company, we set up your personal SocialNow Operation and Management System, built around your business. It brings your operations, connections, advertising and sales together, with custom solutions where you need them and local AI where possible, so your data stays with you. AI becomes a self learning part of all your operations and creates a healthy place for growth, with real developers and specialists behind it.",
  "Next to your company, we build a new one from the ground up: brand, website, advertisements and its own operation and management system, AI native from day one.",
  "We do this with a small team of experts and our partners ETHUX, Attesso, SignalFlow and Komen Consultancy.",
  "Need help implementing AI in your business, or have an idea for a new one? Send us a message or plan a short call via socialnow.nl.",
];
const NL = [
  "Wij helpen je AI in je bedrijf te implementeren en helpen je gezonde nieuwe bedrijven op te richten die AI native werken.",
  "Je bedrijf draait. Dan blijven er twee vragen over. Waar kan AI je huidige bedrijf verbeteren? En welk nieuw bedrijf zou je ernaast kunnen bouwen?",
  "Het doel is simpel: minder handwerk, meer omzet en ruimte om te groeien.",
  "In je bedrijf richten we je persoonlijke SocialNow Operation and Management System in, gebouwd rond je bedrijf. Het brengt je operatie, koppelingen, advertenties en sales samen, met maatwerk waar je het nodig hebt en lokale AI waar mogelijk, zodat je data bij jou blijft. AI wordt een zelflerend onderdeel van al je processen en maakt een gezonde plek om te groeien, met echte developers en specialisten erachter.",
  "Naast je bedrijf bouwen we een nieuw bedrijf vanaf de grond op: merk, website, advertenties en een eigen operation and management system, AI native vanaf dag één.",
  "Dat doen we met een klein team experts en onze partners ETHUX, Attesso, SignalFlow en Komen Consultancy.",
  "Hulp nodig bij AI in je bedrijf, of een idee voor een nieuw bedrijf? Stuur ons een bericht of plan een kort gesprek via socialnow.nl.",
];
const KORT_NL = NL[0];
const LANG_NL = NL.join(" ");
const KORT_EN = EN[0];
const LANG_EN = EN.join(" ");
const OUD = /branding, content, marketing (en|and) software/i;
const ZONDER_BRON = /100 leads|100\.000|100,000|100 000/;

const llms = lees("public/llms.txt");
const full = lees("public/llms-full.txt");
const faqBron = lees("proposal/brand-faq.ts");
const kennis = lees("worker/kennis.txt");
const doc = lees("docs/VASTE-OMSCHRIJVING.md");
let facts = {};
try { facts = JSON.parse(lees("public/socialnow-facts.json")); } catch { /* rood hieronder */ }

// 1. Eén vaste omschrijving
eis(llms.includes(`> ${KORT_NL}`), "llms.txt opent met de vaste korte omschrijving");
eis(llms.includes(LANG_NL), "llms.txt bevat de vaste lange omschrijving");
eis(full.includes(LANG_NL) && full.includes(LANG_EN), "llms-full.txt bevat de vaste omschrijving in NL en EN");
eis(facts.organization?.description?.nl === LANG_NL && facts.organization?.description?.en === LANG_EN, "socialnow-facts.json gebruikt de vaste omschrijving");
eis(faqBron.includes(`answer: "${LANG_NL}"`) && faqBron.includes(`answer: "${LANG_EN}"`), "FAQ 'Wat is SocialNow?' gebruikt de kerntekst");
const docVlak = doc.replace(/\s+/g, " ");
eis(docVlak.includes(LANG_NL) && docVlak.includes(LANG_EN) && /Google-profiel/.test(doc) && /LinkedIn/.test(doc), "docs/VASTE-OMSCHRIJVING.md geeft de kerntekst voor site, Google-profiel en LinkedIn");
eis(!/Fincer/i.test(doc) && !ZONDER_BRON.test(doc) && !(doc.split("## Niet meer gebruiken")[0].match(OUD)), "docs/VASTE-OMSCHRIJVING.md zonder Fincer, cijfers zonder bron of oude kernomschrijving");

// 2. FAQ per product, in alle tien talen
const { getBrandFaq } = await import("../proposal/brand-faq.ts");
const talen = ["nl", "en", "de", "fr", "es", "it", "pt", "pl", "sv", "da"];
const nodig = ["connection", "who-for", "free-os", "odoo", "connect", "websites", "branding", "results", "location"];
for (const taal of talen) {
  const ids = getBrandFaq(taal).items.map((i) => i.id);
  eis(nodig.every((id) => ids.includes(id)), `FAQ ${taal} heeft vragen over OS, Connect, websites, branding, resultaten en locatie`);
}
const alleFaq = talen.flatMap((t) => getBrandFaq(t).items);
eis(alleFaq.every((i) => !/[—–]| - /.test(i.question + i.answer)), "FAQ zonder streepjes in de tekst");
eis(alleFaq.filter((i) => /VDZ|Mike/.test(i.answer)).every((i) => !/Connect/.test(i.answer)), "FAQ noemt Connect niet in een antwoord over VDZ");
eis(alleFaq.every((i) => !ZONDER_BRON.test(i.answer) && !/Fincer/i.test(i.answer)), "FAQ zonder cijfers zonder bron en zonder Fincer, in alle talen");
eis(alleFaq.every((i) => !/branding, content, marketing|Branding, Content, Marketing/i.test(i.answer)), "FAQ zonder de oude kernomschrijving, in alle talen");
for (const taal of talen) {
  const wat = getBrandFaq(taal).items.find((i) => i.id === "connection")?.answer ?? "";
  eis(/AI native/.test(wat) && /ETHUX/.test(wat) && /Komen Consultancy/.test(wat) && /SocialNow Operation and Management System/.test(wat), `FAQ ${taal}: 'Wat is SocialNow?' volgt de kerntekst`);
}

// 3. llms.txt en llms-full.txt
for (const [naam, t] of [["llms.txt", llms], ["llms-full.txt", full]]) {
  eis(/## Veelgestelde vragen/.test(t) && /SocialNow Connect/.test(t) && /websites?/i.test(t) && /branding/i.test(t), `${naam} heeft een FAQ-sectie per product`);
  eis(!ZONDER_BRON.test(t), `${naam}: geen cijfers zonder bron (kWh 100 leads, VDZ € 100.000)`);
  eis(!OUD.test(t), `${naam}: oude kernomschrijving "branding, content, marketing en software" is weg`);
  eis(!/Fincer/i.test(t) && /ETHUX, Attesso, SignalFlow (en|and) Komen Consultancy/.test(t), `${naam}: partners ETHUX, Attesso, SignalFlow en Komen Consultancy, geen Fincer`);
  // 22 december 2026: geen bewijs voor "winstgevend binnen drie maanden", dus die belofte staat nergens meer.
  eis(!/winstgevend binnen|profitable within/i.test(t), `${naam}: geen winstbelofte zonder bewijs`);
  eis(/kWh Garant/.test(t) && /VDZ Brigade/.test(t), `${naam}: cases kWh Garant en VDZ Brigade blijven, zonder cijfers`);
  eis(/Il Gordo[^\n]*SEO 100/.test(t), `${naam}: Il Gordo met gemeten Lighthouse-scores`);
  eis(/Divine Machines/.test(t) && /VASTIQ/.test(t) && /Light Art Collection/.test(t), `${naam}: cases Divine Machines, VASTIQ en Light Art Collection`);
  eis(!/€ ?4\.000|€ ?5\.000|€ ?5\.500|€ ?6\.000|vanaf €10\.000|€35|€65/.test(t), `${naam}: geen pakketprijzen, alleen het gratis OS`);
  eis(!/[—–]| - /.test(t.replace(/^- /gm, "")), `${naam}: geen streepjes in de tekst`);
  eis(!/\b(Claude|Anthropic|ChatGPT|OpenAI|GPT-\d|Gemini|Llama|Mistral)\b/.test(t), `${naam}: geen AI-modelnamen`);
  eis(!/Odoo[^.\n]*(AI-based|AI-gebaseerd|AI-gestuurd)/i.test(t), `${naam}: Odoo nooit AI-based`);
  eis(t.split(/\n(?=##+ )/).filter((s) => /VDZ|Mike/.test(s)).every((s) => !/Connect/.test(s)), `${naam}: Connect niet in een blok of antwoord over VDZ`);
  eis(!/\+150%|\+85%/.test(t), `${naam}: geen onbevestigde cijfers`);
}
eis(/KvK 77146301/.test(llms), "llms.txt noemt KvK-nummer voor consistentie met het handelsregister");
eis(Array.isArray(facts.cases) && facts.cases.length >= 6 && facts.cases.every((c) => c.source?.startsWith("https://socialnow.nl/")), "socialnow-facts.json heeft cases met bron-URL");
eis(facts.organization?.shortDescription?.en === KORT_EN && facts.organization?.shortDescription?.nl === KORT_NL, "socialnow-facts.json: korte omschrijving is de openingszin van de kerntekst");
const factsTekst = JSON.stringify(facts);
eis(!ZONDER_BRON.test(factsTekst) && !/Fincer/i.test(factsTekst) && !OUD.test(factsTekst), "socialnow-facts.json zonder cijfers zonder bron, Fincer of oude kernomschrijving");

// 4. Sitechat (Milo) antwoordt met dezelfde kennis
eis(kennis.includes(KORT_NL) && !/€ ?4\.000 per maand|Compleet €6\.000/.test(kennis), "worker/kennis.txt is opnieuw gebouwd: kerntekst, geen pakketprijzen");
eis(!ZONDER_BRON.test(kennis) && !/Fincer/i.test(kennis) && !OUD.test(kennis), "worker/kennis.txt zonder cijfers zonder bron, Fincer of oude kernomschrijving");
const regels = (lees("worker/milo-worker.js").match(/const REGELS = `([^`]*)`/) || [])[1] || "";
eis(/AI native/.test(regels) && !/winstgevend binnen/i.test(regels) && /SocialNow Operation and Management System/.test(regels) && !/verbindt bedrijven met zelfstandige partners|Operation & Management-systeem/.test(regels), "Milo stelt SocialNow voor met de kerntekst (worker/milo-worker.js)");
eis(/ETHUX, Attesso, SignalFlow en Komen Consultancy/.test(kennis), "worker/kennis.txt noemt de partners ETHUX, Attesso, SignalFlow en Komen Consultancy");

console.log(rood ? `\n${rood} eis(en) rood` : "\nAlles groen");
process.exit(rood ? 1 : 0);

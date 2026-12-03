// GEO-inhoud (3 december 2026): socialnow.nl beter citeerbaar voor AI-antwoordmachines.
// Eén vaste omschrijving overal gelijk, llms.txt en llms-full.txt met FAQ en casefeiten, FAQ per product in alle talen.
// Draai: node scripts/check-geo-content.mjs (exit 1 bij een rode eis).
import fs from "node:fs";

const lees = (p) => (fs.existsSync(p) ? fs.readFileSync(p, "utf8") : "");
let rood = 0;
const eis = (ok, tekst) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${tekst}`); if (!ok) rood++; };

const KORT_NL = "SocialNow is een bedrijf en partnernetwerk uit Amsterdam voor branding, content, marketing en software.";
const LANG_NL = `${KORT_NL} Wij helpen ondernemers en bedrijven hun doelen halen, met echte experts en AI. SocialNow Connect verbindt klanten met zelfstandige experts en SocialNow OS is de AI-gestuurde persoonlijke werkplek, met echte professionals en menselijk contact.`;
const KORT_EN = "SocialNow is a company and partner network from Amsterdam for branding, content, marketing and software.";
const LANG_EN = `${KORT_EN} We help entrepreneurs and businesses reach their goals, with real experts and AI. SocialNow Connect links clients with independent experts, and SocialNow OS is the AI-driven personal workspace, with real professionals and human contact.`;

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
eis(faqBron.includes(`answer: "${LANG_NL}"`) && faqBron.includes(`answer: "${LANG_EN}"`), "FAQ 'Wat is SocialNow?' gebruikt de vaste omschrijving");
eis(doc.includes(LANG_NL) && doc.includes(LANG_EN) && /Google-profiel/.test(doc) && /LinkedIn/.test(doc), "docs/VASTE-OMSCHRIJVING.md geeft de tekst voor site, Google-profiel en LinkedIn");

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

// 3. llms.txt en llms-full.txt
for (const [naam, t] of [["llms.txt", llms], ["llms-full.txt", full]]) {
  eis(/## Veelgestelde vragen/.test(t) && /SocialNow Connect/.test(t) && /websites?/i.test(t) && /branding/i.test(t), `${naam} heeft een FAQ-sectie per product`);
  eis(/kWh Garant[^\n]*100 leads in de eerste week/.test(t), `${naam}: kWh Garant, 100 leads in de eerste week`);
  eis(/VDZ Brigade[^\n]*€ 100\.000 omzet in één maand/.test(t), `${naam}: VDZ Brigade, € 100.000 omzet in één maand`);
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

// 4. Sitechat (Milo) antwoordt met dezelfde kennis
eis(kennis.includes(KORT_NL) && !/€ ?4\.000 per maand|Compleet €6\.000/.test(kennis), "worker/kennis.txt is opnieuw gebouwd: vaste omschrijving, geen pakketprijzen");

console.log(rood ? `\n${rood} eis(en) rood` : "\nAlles groen");
process.exit(rood ? 1 : 0);

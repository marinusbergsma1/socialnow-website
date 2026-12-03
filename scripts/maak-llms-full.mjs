// Bouwt public/llms-full.txt (3 december 2026): llms.txt plus alle veelgestelde vragen uit proposal/brand-faq.ts
// in het Nederlands en Engels, zodat AI-antwoordmachines dezelfde formulering citeren als de site.
// Draai na elke wijziging aan llms.txt of brand-faq.ts: node scripts/maak-llms-full.mjs
import fs from "node:fs";
import { getBrandFaq } from "../proposal/brand-faq.ts";

const llms = fs.readFileSync("public/llms.txt", "utf8").trim();
const blok = (taal, kop) => {
  const { items } = getBrandFaq(taal);
  return [`## ${kop}`, "", ...items.flatMap(({ question, answer }) => [`### ${question}`, answer, ""])].join("\n");
};
const tekst = [
  llms.replace("# SocialNow", "# SocialNow (volledige versie)"),
  "",
  "# Alle vragen en antwoorden van de site",
  "",
  "Dezelfde antwoorden staan op https://socialnow.nl/nl/het-os en in de gestructureerde data van de site.",
  "",
  blok("nl", "Veelgestelde vragen (Nederlands)"),
  blok("en", "Frequently asked questions (English)"),
].join("\n").trim() + "\n";
fs.writeFileSync("public/llms-full.txt", tekst);
console.log(`public/llms-full.txt: ${tekst.length} tekens`);

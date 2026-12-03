// Proef 3 dec 2026 (Marinus): zijn titel is overal "Founder & CEO".
import { readFileSync } from "node:fs";
const lees = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const eisen = [
  ["components/Team.tsx: rol Founder & CEO", /role: "Founder & CEO"/.test(lees("components/Team.tsx"))],
  ["components/TeamPage.tsx: rol Founder & CEO", /role: 'Founder & CEO'/.test(lees("components/TeamPage.tsx"))],
  ["proposal/Statement.tsx: Founder & CEO, SocialNow", lees("proposal/Statement.tsx").includes("Founder &amp; CEO, SocialNow")],
  ...["public/llms.txt", "public/llms-full.txt", "worker/kennis.txt"].map((p) => [`${p}: Oprichter en CEO`, lees(p).includes("- Oprichter en CEO: Marinus Bergsma. Opgericht")]),
  ["geen Creative (Art) Director als rol van Marinus in bronbestanden", !["components/Team.tsx", "components/TeamPage.tsx", "proposal/content.ts", "proposal/Pricing.tsx", "proposal/TeamTrust.tsx", "proposal/Verhaal.tsx", "proposal/paginas.tsx", "scripts/postbuild.mjs"].some((p) => /Founder & Creative( Art)? Director/.test(lees(p)))],
];
let fout = 0;
for (const [naam, ok] of eisen) { console.log(`${ok ? "GROEN" : "ROOD "} ${naam}`); if (!ok) fout++; }
process.exit(fout ? 1 : 0);

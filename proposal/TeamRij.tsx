import React from "react";
import { ArrowUpRight } from "lucide-react";
import { people } from "./content";
import { klein } from "./licht";
import { REVIEWS_URL } from "./os-entry";
import "./team-rij.css";

// 3 december 2026 (Marinus): de Directie met "foto'tjes klein ... net als op LinkedIn", "Misschien met daaronder nog client reviews en
// 5 sterren met Google logo." en daarna: "NIET OP EEN WITTE ACHTERgrond. Mag rond zonder functies en op de plek waar nu die logo staan
// bij de landingspagina." Dus in de homepage-hero, onder de knoppen, op zwart: zes kleine ronde foto's zonder functie, en de
// Google-score (zelfde score en link als CustomerReviews.tsx). De partnerlogo's (PartnerLogos) staan nog wel op /producten.
// Proef: scripts/proef-team-rij.mjs.
export const TEAM_RIJ = ["Marinus Bergsma", "Gijsbert Westeneng", "Douwe Kramer", "Tristan Slobben", "Steef Komen", "Albert Deltour"];

export default function TeamRij() {
  const team = TEAM_RIJ.map((naam) => people.find((p) => p.name === naam)).filter((p): p is NonNullable<typeof p> => !!p);
  return <div className="sn-teamrij">
    <ul className="sn-teamrij-fotos" aria-label="Ons team">
      {team.map((p) => <li key={p.name}>
        <a href={p.linkedin ?? "/team"} target={p.linkedin ? "_blank" : undefined} rel={p.linkedin ? "noopener noreferrer" : undefined} title={p.name} aria-label={p.name} translate="no">
          <img {...klein(p.image, "44px", [96, 160])} alt="" width="44" height="44" />
        </a>
      </li>)}
    </ul>
    <a className="sn-teamrij-google" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer" aria-label="5,0 uit 5 sterren, 12 reviews. Bekijk de reviews op Google">
      <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
      </svg>
      <strong>5,0</strong>
      <span className="sn-teamrij-sterren" aria-hidden="true">★★★★★</span>
      <span className="sn-teamrij-aantal">12 klantreviews op Google</span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  </div>;
}

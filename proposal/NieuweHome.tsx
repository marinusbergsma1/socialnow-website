import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { boekingsPlannerUrl } from "./PlanCall";
import ethuxLogo from "./ethux.svg";
import { klein } from "./licht";
import { Knop } from "./Zakelijk";

// 11 december 2026: de nieuwe homepage naar het goedgekeurde ontwerp "Local AI and Growth Consultancy, team rechts" (1440 breed).
// Dit bestand zit in het eerste script: alleen de hero. Alles daaronder staat in NieuweHomeOnder.tsx en laadt via later().
// Opmaak: nieuwe-home.css (statisch geïmporteerd in pages.tsx).

// Pil uit het ontwerp: 48 hoog, rand 2 px, rond icoon van 36 px met de pijl. Groen voor de hoofdactie, wit voor de tweede.
export function Pil({ naar, kleur = "groen", children, className }: { naar: string; kleur?: "groen" | "wit"; children: React.ReactNode; className?: string }) {
  const klasse = `nh-pil nh-pil-${kleur}${className ? ` ${className}` : ""}`;
  const inhoud = <>{children}<span className="nh-pil-rond" aria-hidden="true"><ArrowUpRight size={16} strokeWidth={2.4} /></span></>;
  // De planner (/afspraak) en externe adressen staan buiten de app.
  return naar.startsWith("/") && naar !== boekingsPlannerUrl ? <Link className={klasse} to={naar}>{inhoud}</Link> : <a className={klasse} href={naar}>{inhoud}</a>;
}

export function GoogleG({ maat = 16 }: { maat?: number }) {
  return <svg viewBox="0 0 48 48" width={maat} height={maat} aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>;
}

// Softwarelogo’s voor de voettekst.
export const PARTNERS = [
  { src: "/images/partners/samen/odoo.svg", alt: "Odoo Silver Partner", w: 83 },
  { src: "/images/partners/samen/shopify.svg", alt: "Shopify Partners", w: 241 },
  { src: "/images/partners/samen/salesforce.svg", alt: "Salesforce-partner", w: 107 },
  { src: "/images/partners/samen/adobe.svg", alt: "Adobe-partner", w: 268 },
];

// Het team rechts in de hero: zes mensen als verlichte vakken in dezelfde portrettenmuur als de LinkedIn-banner.
const HERO_TEAM = [
  { naam: "Marinus Bergsma", beeld: "marinus-profiel-blauw.webp", rol: "Founder & CEO" },
  { naam: "Steef Komen", beeld: "Steef-Komen.webp", rol: "Partner · Head of Finance & Data" },
  { naam: "Gijsbert Westeneng", beeld: "Gijsbert-Westeneng.webp", rol: "Full-Stack AI Engineer" },
  { naam: "Douwe Kramer", beeld: "Douwe-Kramer-attesso.webp", rol: "AI & Data Engineer" },
  { naam: "Tristan Slobben", beeld: "Tristan-Slobben.webp", rol: "Data & AI Engineer" },
  { naam: "Albert Deltour", beeld: "Albert-Deltour.webp", rol: "Partner ELT Live" },
];

export function PartnerLinks() {
  return <>
    <a href="https://eltlive.com/" target="_blank" rel="noopener noreferrer">
      <img src="/images/merken/elt-live-licht.webp" alt="ELT Live" width="144" height="36" />
    </a>
    <a href="https://www.komenconsultancy.com/" target="_blank" rel="noopener noreferrer">
      <img src="/images/merken/komen-operation-systems.webp" alt="Komen Consultancy Operation Systems" width="192" height="31" />
    </a>
    <a href="https://www.ethux.net/" target="_blank" rel="noopener noreferrer">
      <img src={ethuxLogo} alt="" width="38" height="38" />ETHUX
    </a>
    <a href="https://www.attesso.com/" aria-label="Attesso" target="_blank" rel="noopener noreferrer"><code>~/attesso</code></a>
  </>;
}

// 22 december 2026 (Marinus): de opening sluit aan op de LinkedIn-banner: hetzelfde donkerblauwe verloop, dezelfde
// portrettenmuur en de groene slotpunt. De muur is één beeld (public/images/portrettenmuur-1798.webp en -klein.webp, vakken van 176 bij 208 met
// 4 px ertussen) en hangt aan het teamraster, zodat de zes portretten altijd precies in het raster vallen. Later die dag (Marinus): "Profielen niet zwart wit graag."
export function HomeHero() {
  return <section className="zk-held is-navy" id="home">
    <div className="zk-held-tekst">
      <h1>Je partner voor AI en groei.</h1>
      <p className="zk-zacht">Wij bouwen je merk, website, marketing en AI-systeem, en laten ze samenwerken. Met veilige AI, lokaal waar het kan. Eén team, één aanspreekpunt.</p>
      <div className="zk-rij">
        <Knop naar={boekingsPlannerUrl}>Plan een gesprek</Knop>
        <Knop naar="/projecten" tweede>Bekijk ons werk</Knop>
      </div>
      <a className="zk-google zk-klein" href="#ervaring"><span className="zk-sterren" aria-hidden="true">★★★★★</span><span>5,0 op Google, 12 klantreviews</span></a>
    </div>
    <div className="zk-held-team">
      <div className="zk-muur" aria-hidden="true" />
      {HERO_TEAM.map((lid, i) => <figure key={lid.naam}>
        {/* Het eerste portret laadt met voorrang. */}
        <img {...klein(lid.beeld, "(max-width: 700px) 50vw, 176px", [320, 480])} width="176" height="208" alt=""
          {...(i === 0 ? { fetchPriority: "high" as const } : { decoding: "async" as const })} />
        <figcaption><b translate="no">{lid.naam}</b><span>{lid.rol}</span></figcaption>
      </figure>)}
    </div>
  </section>;
}

import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { boekingsPlannerUrl } from "./PlanCall";
import ethuxLogo from "./ethux.svg";
import { klein } from "./licht";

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

// Het team rechts in de hero: zes mensen in drie kolommen (variant metAlbert).
const HERO_TEAM = [
  { naam: "Marinus Bergsma", beeld: "marinus-profiel-blauw.webp", rol: "Founder & CEO", vast: true },
  { naam: "Steef Komen", beeld: "Steef-Komen.webp", rol: "Head of Finance & Data", vast: true },
  { naam: "Gijsbert Westeneng", beeld: "Gijsbert-Westeneng.webp", rol: "Full Stack AI Engineer", vast: true },
  { naam: "Douwe Kramer", beeld: "Douwe-Kramer-attesso.webp", rol: "AI & Data Engineer", vast: true },
  { naam: "Tristan Slobben", beeld: "Tristan-Slobben.webp", rol: "Data & AI Engineer", vast: true },
  { naam: "Albert Deltour", beeld: "Albert-Deltour.webp", rol: "Extern adviseur", vast: false },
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

export function HomeHero() {
  // Op korte telefoons mag de vaste contactknop de tekst, partnerlogo’s en reviews niet bedekken.
  const reviews = React.useRef<HTMLAnchorElement>(null);
  const [ruimteVoorContact, zetRuimteVoorContact] = React.useState(false);
  React.useEffect(() => {
    if (!reviews.current || !("IntersectionObserver" in window)) {
      zetRuimteVoorContact(true);
      return;
    }
    const observer = new IntersectionObserver(([regel]) => {
      zetRuimteVoorContact(regel.boundingClientRect.bottom <= (regel.rootBounds?.bottom ?? window.innerHeight) + 1);
    }, { rootMargin: "0px 0px -68px 0px", threshold: [0, 1] });
    observer.observe(reviews.current);
    return () => observer.disconnect();
  }, []);

  return <section className="nh-hero" id="home">
    <div className="nh-hero-tekst">
      <h1>Partner voor AI en groei.</h1>
      <p className="nh-hero-sub">
        <strong>Binnen 3 maanden is AI onderdeel van hoe je je bedrijf runt en laat groeien.</strong>{" "}
        <strong>Wij doen het werk.</strong> Van branding en een interactieve website met realtime statistieken tot marketing en het automatiseren van je bedrijfsprocessen. We brengen alles samen in één AI-systeem op maat dat lokaal draait. Voor elk onderdeel dat voor jouw bedrijf telt, zetten we onze AI-specialisten in.
      </p>
      <div className="nh-hero-knoppen">
        <Pil naar={boekingsPlannerUrl}>Plan een call</Pil>
        <Pil naar="/projecten" kleur="wit">Bekijk projecten</Pil>
      </div>
      <div className="nh-hero-partners" role="group" aria-label="Onze partners">
        <div translate="no"><PartnerLinks /></div>
      </div>
      <a className="nh-google" href="#ervaring" ref={reviews} data-contact-vrij={ruimteVoorContact}>
        <GoogleG maat={14} />
        <span className="nh-sterren" aria-hidden="true">★★★★★</span>
        <span className="nh-google-aantal">12 klantreviews op Google</span>
      </a>
    </div>
    <div className="nh-hero-team">
      {HERO_TEAM.map((lid, i) => <figure key={lid.naam}>
        {/* Het eerste portret is het grootste beeld boven de vouw en laadt met voorrang. */}
        <img {...klein(lid.beeld, "(max-width: 700px) 30vw, 184px", [320, 480])} width="184" height="184" alt={lid.naam} translate="no"
          {...(i === 0 ? { fetchPriority: "high" as const } : { decoding: "async" as const })} />
        <figcaption>
          <span className="nh-hero-naam" translate="no">{lid.naam}</span>
          {lid.vast ? <span className="nh-hero-rol" translate="no">{lid.rol}</span> : <span className="nh-hero-rol">{lid.rol}</span>}
        </figcaption>
      </figure>)}
    </div>
  </section>;
}

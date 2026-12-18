import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Mail, Phone } from "lucide-react";
import { people } from "./content";
import { CONTACTEN } from "./contacten";
import { klein } from "./licht";
import { boekingsPlannerUrl } from "./PlanCall";
import { REVIEWS_URL } from "./os-entry";
import { useLanguage } from "./i18n/context";
import { GoogleG } from "./NieuweHome";
import FeaturedWork from "./FeaturedWork";
import { Doorloop } from "./Webtiles";
import FreeWebsite from "./FreeWebsite";

// 11 december 2026: alles onder de hero van de nieuwe homepage (ontwerp "Local AI and Growth Consultancy, team rechts").
// Laadt via later() in pages.tsx, dus niet in het eerste script. Volgorde: Trusted by, teamstrook, aanpak in vijf stappen
// (wit), in de praktijk met de vier cases, reviews, contact (wit). Opmaak: nieuwe-home.css.

// Trusted by: dezelfde route en logobestanden als het startbeeld van de OS-film (ExplainerPlayer.tsx): AZ en Supperclub
// direct, daarna Crafture en via Crafture Universal, Warner Bros., MOJO, IMAX en Marvel. Optisch even groot via --maat.
const DIRECT = [
  { naam: "AZ", src: "/images/merken/AZ-LOGO-KLEUR.svg", w: 235, h: 115, maat: 1.15 },
  { naam: "Supperclub", src: "/images/merken/SUPPERCLUB-LOGO.webp", w: 109, h: 120, maat: 1.55 },
];
const CRAFTURE = { naam: "Crafture", src: "/images/merken/CRAFTURE-LOGO.svg", w: 527, h: 707, maat: 2.1 };
const VIA_CRAFTURE = [
  { naam: "Universal", src: "/images/merken/UNIVERSAL-LOGO-WIT.svg", w: 128, h: 79, maat: 1.55 },
  { naam: "Warner Bros.", src: "/images/merken/WARNER-BROS-KLEUR.svg", w: 57, h: 80, maat: 1.3 },
  { naam: "MOJO", src: "/images/merken/MOJO-LOGO.webp", w: 441, h: 120, maat: 0.8 },
  { naam: "IMAX", src: "/images/merken/IMAX-LOGO-WIT.svg", w: 151, h: 33, maat: 0.7 },
  { naam: "Marvel", src: "/images/merken/MARVEL-LOGO.svg", w: 1000, h: 402, maat: 0.85 },
];
type Merk = typeof CRAFTURE;
const merk = (m: Merk) => <img key={m.naam} src={m.src} alt={m.naam} translate="no" width={Math.round(m.w * 24 * m.maat / m.h)} height={Math.round(24 * m.maat)} loading="lazy" style={{ height: Math.round(24 * m.maat) }} decoding="async" />;

// 12 december 2026 (Marinus): "de logo's van AZ etc hoe ze waren, geen slider". Vaste rij zoals op 11 december, gecentreerd.
function TrustedBy() {
  return <div className="nh-trusted">
    <p className="nh-trusted-kop">Ons merkwerk en onze advertenties worden vertrouwd door</p>
    <div className="nh-trusted-rij">
      {DIRECT.map(merk)}
      <i aria-hidden="true" />
      {merk(CRAFTURE)}
      <i aria-hidden="true" />
      {VIA_CRAFTURE.map(merk)}
    </div>
  </div>;
}

// Teamstrook: specialisten en partners, in de volgorde van het ontwerp.
const STROOK: Array<{ naam: string; beeld: string; rol: string; vertaal?: boolean }> = [
  { naam: "Steven Goudsblom", beeld: "Steven-Goudsblom.webp", rol: "Nieuwe partner · Vermogensbeheer", vertaal: true },
  { naam: "Daniel Schotman", beeld: "Daniel-Schotman.webp", rol: "Content & Personal Branding · Creator Code" },
  { naam: "Yvo Overhoff", beeld: "Yvo-Overhoff.webp", rol: "Lead Flow Engineer · Signal Flow" },
  { naam: "Maurits Poppelaars", beeld: "Maurits-Poppelaars.webp", rol: "Lead Flow Analyst · Signal Flow" },
  { naam: "Thomas Huijsmans", beeld: "Thomas-Huijsmans.webp", rol: "AI Strategy & Consulting" },
  { naam: "Hossam Hassan", beeld: "Hossam-Hassan-portret.webp", rol: "Brand and Marketing Consultant" },
  { naam: "Jos Hollenberg", beeld: "Jos-Hollenberg-1.webp", rol: "Head of Meta Ads" },
  { naam: "Sergio Jovovic", beeld: "Sergio-Jovovic.webp", rol: "Head of Meta Ads" },
  { naam: "Carmel Boon", beeld: "Carmel-Boon-V2.webp", rol: "Head of Video Production" },
  { naam: "Jelle Ursem", beeld: "Jelle-Ursem.webp", rol: "Videograaf", vertaal: true },
  { naam: "Sam van der Sluis", beeld: "Sam-van-der-Sluis.webp", rol: "Lead Videographer" },
  { naam: "Emma Peperkamp", beeld: "Emma-Peperkamp-V2.webp", rol: "Lead Photographer" },
  { naam: "Isa Zoer", beeld: "Isa-Zoer.jpg", rol: "UGC & Content Creation · Social Media" },
];

// 12 december 2026: de strook loopt weer door, zoals de teamslider op de vorige homepage (Stappenplan.tsx, st-team-loop): stil bij
// aanwijzen of aanraken, stil bij minder beweging (dan met de hand te scrollen).
type Lid = (typeof STROOK)[number];
function TeamStrook() {
  return <section className="nh-strook" aria-label="Ons team">
    <Doorloop items={STROOK} sleutel={(lid: Lid) => lid.naam} duur={55} className="nh-strook-baan" kaart={(lid: Lid) => <>
      <img {...klein(lid.beeld, "128px", [160, 320])} width="128" height="160" alt="" loading="lazy" decoding="async" draggable={false} />
      <b translate="no">{lid.naam}</b>
      {lid.vertaal ? <span>{lid.rol}</span> : <span translate="no">{lid.rol}</span>}
    </>} />
  </section>;
}

// Vijf lichte illustraties, 160 bij 100, overgenomen uit het ontwerp.
const RAND = "#0b0e0d26";
const STAPBEELDEN: React.ReactNode[] = [
  <>
    <rect x="10" y="12" width="140" height="80" rx="10" fill="#fff" stroke={RAND} strokeWidth="2" />
    <line x1="10" y1="28" x2="150" y2="28" stroke={RAND} strokeWidth="2" />
    <circle cx="22" cy="20" r="3" fill={RAND} /><circle cx="32" cy="20" r="3" fill={RAND} />
    <rect className="nh-a-bouw" x="24" y="40" width="64" height="8" rx="4" fill="#0b0e0d" />
    <rect className="nh-a-bouw nh-d1" x="24" y="54" width="44" height="5" rx="2.5" fill={RAND} />
    <rect className="nh-a-bouw nh-d2" x="24" y="68" width="32" height="12" rx="6" fill="#2D9CFF" />
    <rect className="nh-a-pop nh-d3" x="102" y="40" width="36" height="40" rx="6" fill="#1760CC59" />
  </>,
  <>
    <defs>{[30, 55, 80, 105, 130].map((x, i) => <clipPath key={x} id={`nh-stap-c${i}`}><circle cx={x} cy="40" r="15" /></clipPath>)}</defs>
    {["marinus-profiel-blauw", "Steef-Komen", "Douwe-Kramer-attesso", "Gijsbert-Westeneng", "Tristan-Slobben"].map((stam, i) => {
      const x = 30 + i * 25;
      return <g key={stam} className="nh-a-pop" style={{ animationDelay: `${i * 0.18}s` }}>
        <circle cx={x} cy="40" r="17" fill="#fff" stroke="#2D9CFF" strokeWidth="2" />
        <image href={`/images/klein/${stam}-96.webp`} x={x - 15} y="25" width="30" height="30" clipPath={`url(#nh-stap-c${i})`} preserveAspectRatio="xMidYMid slice" />
      </g>;
    })}
    <rect className="nh-a-bouw nh-d3" x="24" y="68" width="112" height="7" rx="3.5" fill={RAND} />
    <rect className="nh-a-bouw nh-d4" x="24" y="81" width="76" height="7" rx="3.5" fill="#2D9CFF" />
  </>,
  <>
    {(() => {
      const punten: Array<[number, number]> = [[120, 52], [100, 83.2], [60, 83.2], [40, 52], [60, 20.8], [100, 20.8]];
      return <>
        {punten.map(([x, y], i) => { const [x2, y2] = punten[(i + 1) % 6]; return <line key={`r${i}`} className="nh-a-teken" pathLength={1} style={{ animationDelay: `${i * 0.12}s` }} x1={x} y1={y} x2={x2} y2={y2} stroke="#2D9CFF" strokeWidth="2" />; })}
        {punten.map(([x, y], i) => <line key={`s${i}`} className="nh-a-teken nh-d4" pathLength={1} x1="80" y1="52" x2={x} y2={y} stroke="#2D9CFF" strokeOpacity=".45" strokeWidth="1.5" />)}
        {punten.map(([x, y], i) => <circle key={`c${i}`} className="nh-a-pop" style={{ animationDelay: `${0.2 + i * 0.12}s` }} cx={x} cy={y} r="9" fill="#fff" stroke="#2D9CFF" strokeWidth="2" />)}
      </>;
    })()}
    <circle className="nh-a-puls" cx="80" cy="52" r="16" fill="#2D9CFF" />
    <text x="80" y="57" fontSize="13" fontWeight="800" fill="#fff" textAnchor="middle" translate="no">AI</text>
  </>,
  <>
    {/* Advertentie → aanvraag → opvolging. Geen tweede groeigrafiek naast stap 05. */}
    <path d="M47 48h14m-5-4 5 4-5 4m43-4h14m-5-4 5 4-5 4" fill="none" stroke="#7186a8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <g className="nh-flow nh-flow-ad">
      <rect x="10" y="23" width="37" height="50" rx="8" fill="#1760CC1a" stroke="#1760CC8c" />
      <path d="M19 48v-5l11-4 5-4v18l-5-4-11-1zm5 1 2 6" fill="none" stroke="#1760CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M19 62h19" stroke="#7186a8" strokeWidth="2" strokeLinecap="round" />
    </g>
    <g className="nh-flow nh-flow-lead">
      <rect x="62" y="23" width="37" height="50" rx="8" fill="#1760CC1a" stroke="#1760CC8c" />
      <circle cx="80.5" cy="40" r="4" fill="none" stroke="#1760CC" strokeWidth="2" />
      <path d="M73 53v-2a7.5 7.5 0 0 1 15 0v2m-13 9h11" fill="none" stroke="#1760CC" strokeWidth="2" strokeLinecap="round" />
    </g>
    <g className="nh-flow nh-flow-reply">
      <rect x="114" y="23" width="37" height="50" rx="8" fill="#1760CC26" stroke="#1760CC" />
      <path d="M123 39h19v12h-9l-5 4v-4h-5z" fill="none" stroke="#1760CC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m128 45 3 3 6-6" fill="none" stroke="#1760CC" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M124 62h17" stroke="#7186a8" strokeWidth="2" strokeLinecap="round" />
    </g>
  </>,
  <>
    <line x1="14" y1="58" x2="146" y2="58" stroke="#0b0e0d4d" strokeWidth="1.5" strokeDasharray="4 4" />
    <path className="nh-a-teken" pathLength={1} d="M14 84 C50 90 70 76 92 58 S124 26 146 16" fill="none" stroke="#2D9CFF" strokeWidth="3" strokeLinecap="round" />
    <circle className="nh-a-punt" cx="146" cy="16" r="6" fill="#25D366" />
  </>,
];
const STAPPEN = [
  { titel: "Fundament", tekst: "We ontwerpen je huisstijl, advertenties en website zodat klanten zien wat je biedt en waarom ze je kunnen vertrouwen." },
  { titel: "Scope en plan op maat", tekst: "Spreek met ons team precies af wat we bouwen." },
  { titel: "Bouw en structuur", tekst: "Alle onderdelen verbonden, met AI in het midden." },
  { titel: "Marketing", tekst: "Advertenties en opvolging die nieuwe klanten opleveren." },
  { titel: "Opschalen", tekst: "Meten, leren en opschalen tot het rendeert." },
];

function Aanpak() {
  return <section className="nh-wit nh-aanpak" id="aanpak" aria-labelledby="nh-aanpak-kop">
    <p className="nh-ey nh-ey-stip">Onze aanpak</p>
    <h2 id="nh-aanpak-kop">5 bewezen stappen naar een gezond bedrijf.</h2>
    <p className="nh-intro">Eén team verantwoordelijk voor het geheel. Winstgevend binnen 3 maanden.</p>
    <ol className="nh-stappen">
      {STAPPEN.map((stap, i) => <li key={stap.titel} className={i === 4 ? "is-laatste" : undefined}>
        <svg viewBox="0 0 160 100" aria-hidden="true">{STAPBEELDEN[i]}</svg>
        <span className="nh-stap-nr">0{i + 1}</span>
        <b>{stap.titel}</b>
        <span className="nh-stap-tekst">{stap.tekst}</span>
      </li>)}
    </ol>
  </section>;
}

function Praktijk() {
  return <section className="nh-praktijk" id="in-de-praktijk" aria-labelledby="nh-praktijk-kop">
    <div className="nh-kopregel">
      <div>
        <p className="nh-ey nh-ey-stip">In de praktijk</p>
        <h2 id="nh-praktijk-kop">Ons werk en wat klanten zeggen.</h2>
      </div>
      <a className="nh-google nh-google-groot" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer">
        <GoogleG />
        <strong>5,0</strong>
        <span className="nh-sterren" aria-hidden="true">★★★★★</span>
        <span className="nh-google-aantal">12 reviews</span>
        <span className="nh-google-lees">Lees de reviews op Google</span>
        <ArrowUpRight size={14} strokeWidth={2.4} aria-hidden="true" />
      </a>
    </div>
    {/* Twee delen: eerst ons werk (de cases hieronder), dan wat klanten zeggen (de reviews). De pijl springt naar de reviews. */}
    <div className="nh-pager">
      <div className="nh-pager-stippen" aria-hidden="true"><i className="is-actief" /><i /><span>01 / 02</span></div>
      <div className="nh-pager-knoppen">
        <span className="nh-pager-knop is-uit" aria-hidden="true"><ArrowLeft size={20} /></span>
        <a className="nh-pager-knop" href="#ervaring" aria-label="Volgende: wat klanten zeggen"><ArrowRight size={20} /></a>
      </div>
    </div>
    {/* 12 december 2026 (Marinus): "de tiles die ik had": dezelfde FeaturedWork-tegels als op de vorige homepage. */}
    <FeaturedWork kop={false} alleen={["universal-sony-banners", "az-alkmaar-socials"]} eind={{ tekst: "Meer werk en resultaten van onze klanten.", knop: "Bekijk onze Client Cases" }} />
  </section>;
}

// Dezelfde vier reviews als CustomerReviews.tsx, met de opmaak van het ontwerp.
const REVIEWS = [
  { naam: "Ellen Sluijs", bedrijf: "kWh Garant", beeld: "/images/Ellen-Sluijs.webp", tekst: "Wij zijn heel erg blij met Marinus. Denkt goed mee en levert op tijd. Topper!" },
  { naam: "Mike Breggeman", bedrijf: "VDZ Brigade", beeld: "/images/klantlogos/vdz-beeldmerk-donker.png", logo: true, tekst: "Zeer tevreden over dit bedrijf. Wat deze mannen neerzetten in zo’n korte tijd ongelofelijk. Wij gaan zomaar niet weg. Echt een aanrader. Inmiddels al zakenrelaties doorgestuurd. Ga zo door!!" },
  { naam: "Hussein Awqati", bedrijf: "Divine Machines", beeld: "/images/Hussein.webp", tekst: "Erg tevreden met de ervaring en kennis van de team van socialnow. Via via zijn wij in contact gekomen en sindsdien is socialnow de designer van Divine Machines. Ga zo door!" },
  { naam: "Albert Deltour", bedrijf: "ELT Live", beeld: "/images/klein/Albert-Deltour-160.webp", tekst: "Van ambitieuze en talentvolle stagiair tot een betrouwbare partner. Zo zou ik Marinus omschrijven." },
];
const Ster = () => <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="#F5B300" d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>;

function Reviews() {
  return <section className="nh-reviews" id="ervaring" aria-labelledby="nh-reviews-kop">
    <div className="nh-kopregel">
      <div>
        <p className="nh-ey nh-ey-stip">Reviews</p>
        <h2 id="nh-reviews-kop">Wat onze klanten zeggen.</h2>
      </div>
      {/* 12 december 2026 (Marinus): "die 5,0 mag weg en die andere meer uitgebreid in de plaats". */}
      <a className="nh-google nh-google-groot" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer">
        <GoogleG />
        <strong>5,0</strong>
        <span className="nh-sterren" aria-hidden="true">★★★★★</span>
        <span className="nh-google-aantal">12 reviews</span>
        <span className="nh-google-lees">Lees de reviews op Google</span>
        <ArrowUpRight size={14} strokeWidth={2.4} aria-hidden="true" />
      </a>
    </div>
    <div className="nh-review-rij">
      {REVIEWS.map((r) => <figure key={r.naam} className="nh-review">
        <div className="nh-review-boven"><span className="nh-review-sterren" aria-hidden="true"><Ster /><Ster /><Ster /><Ster /><Ster /></span><span translate="no">Google</span></div>
        <blockquote>{r.tekst}</blockquote>
        <figcaption>
          <img className={r.logo ? "is-logo" : undefined} src={r.beeld} alt="" width="48" height="48" loading="lazy" decoding="async" />
          <span><b translate="no">{r.naam}</b><span translate="no">{r.bedrijf}</span></span>
        </figcaption>
      </figure>)}
    </div>
  </section>;
}

const contactpersonen = CONTACTEN.map((c) => ({ ...c, lid: people.find((p) => p.name === c.naam)! })).filter((c) => c.lid);
const MARINUS = "Marinus Bergsma";

function Kennismaken() {
  const { t } = useLanguage();
  const keuzeId = useId();
  const [naam, zetNaam] = useState(MARINUS);
  const gekozen = contactpersonen.find((c) => c.naam === naam)!;
  const direct = naam === MARINUS;
  const actie = direct ? boekingsPlannerUrl : `mailto:${gekozen.mail}?subject=${encodeURIComponent(`${t("Kennismaking met")} ${naam}`)}`;
  return <div className="nh-kennis" id="kennismaken">
    <div className="nh-kennis-tekst">
      <p className="nh-ey nh-kennis-ey"><CalendarDays size={16} aria-hidden="true" />Kennismaking</p>
      <h3>Kies met wie je wilt praten.</h3>
      <p>Vertel ons waar je aan werkt en kies de persoon die bij jouw vraag past.</p>
      <Link className="nh-kennis-team" to="/team">Ontmoet het hele team<ArrowUpRight size={16} aria-hidden="true" /></Link>
    </div>
    <div className="nh-kennis-kaart">
      <label className="nh-ey" htmlFor={keuzeId}>Jouw gesprekspartner</label>
      <span className="nh-keuze">
        <select id={keuzeId} value={naam} onChange={(e) => zetNaam(e.target.value)} translate="no">
          {contactpersonen.map((c) => <option key={c.naam} value={c.naam}>{c.naam}</option>)}
        </select>
        <ChevronDown size={18} aria-hidden="true" />
      </span>
      <div className="nh-kennis-persoon" aria-live="polite">
        <img {...klein(gekozen.lid.image, "56px", [96, 160])} width="56" height="56" alt="" loading="lazy" decoding="async" />
        <span><b translate="no">{gekozen.naam}</b><span>{gekozen.lid.role}</span></span>
      </div>
      <a className="nh-kennis-knop" href={actie}>
        <span>{direct ? <><CalendarDays size={18} aria-hidden="true" />Bekijk vrije tijden</> : <><Mail size={18} aria-hidden="true" />Vraag een call aan</>}</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
      <p className="nh-kennis-status">{direct ? "30 minuten via Google Meet" : "We stemmen het moment samen af."}</p>
    </div>
  </div>;
}

function Contact() {
  return <section className="nh-wit nh-contact" id="contact-team" aria-labelledby="nh-contact-kop">
    <p className="nh-ey nh-ey-stip">Contact</p>
    <h2 id="nh-contact-kop">Neem contact met ons op.</h2>
    <div className="nh-contact-rij">
      {contactpersonen.map((c) => <article key={c.naam} className="nh-contact-kaart">
        <div className="nh-contact-wie">
          <img {...klein(c.lid.image, "64px", [96, 160])} width="64" height="64" alt="" loading="lazy" decoding="async" />
          <span><b translate="no">{c.naam}</b><span>{c.lid.role}</span></span>
        </div>
        <div className="nh-contact-hoe">
          <a href={`mailto:${c.mail}`} translate="no"><Mail size={16} aria-hidden="true" />{c.mail}</a>
          {c.tel && <a href={`tel:${c.tel}`} translate="no"><Phone size={16} aria-hidden="true" />{c.telTekst}</a>}
        </div>
      </article>)}
    </div>
    <Kennismaken />
  </section>;
}

export default function NieuweHomeOnder() {
  return <>
    <TrustedBy />
    <TeamStrook />
    <Aanpak />
    {/* Stap 01 van de aanpak (fundament) direct onder de stappen, zoals de websites op de vorige homepage stap 01 waren. */}
    {/* 12 december 2026 (Marinus): de websitetegels met de echte screenrecords van de sites, zoals op de vorige homepage. */}
    <FreeWebsite stap />
    <Praktijk />
    <Reviews />
    <Contact />
  </>;
}

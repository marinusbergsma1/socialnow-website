import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "./i18n/context";
import { REVIEWS_URL } from "./os-entry";
import { ArrowUpRight } from "lucide-react";
import "./cases-tegels.css";

// 3 december 2026 (Marinus): cases als live tegels met een schermopname van de site,
// een echt verhaal per case, en sterren met link naar de Google-reviews.
type Case = {
  name: string;
  company: string;
  slug: string;
  video: string;
  poster: string;
  badge: string;
  badgeLicht?: boolean;
  meta: string;
  lead: string;
  did: string[];
  tags: string[];
  image: string;
  logo?: boolean;
  text: string;
};

const cases: Case[] = [
  {
    name: "Ellen Sluijs",
    company: "kWh Garant",
    slug: "kwh-garant-website",
    video: "kwh",
    poster: "/video/cases/kwh-poster.jpg",
    badge: "Merk, website en Odoo in één lijn",
    meta: "Thuisbatterijen · Veenendaal · 2026",
    lead: "Eén lijn van eerste indruk tot opvolging in Odoo.",
    did: [
      "Nieuw logo, complete huisstijl, offerte en productbladen en een brochure van 16 pagina's",
      "Een nieuwe kwhgarant.nl die vooraf doorrekent wat een systeem oplevert",
      "Een eigen OS met contentsysteem, en elke aanvraag van de site direct in Odoo",
    ],
    tags: ["Branding", "Website", "Content", "Odoo"],
    image: "/images/Ellen-Sluijs.webp",
    text: "Wij zijn heel erg blij met Marinus. Denkt goed mee en levert op tijd. Topper!",
  },
  {
    name: "Mike Breggeman",
    company: "VDZ Brigade",
    slug: "vdz-brigade-website",
    video: "vdz",
    poster: "/video/cases/vdz-poster.jpg",
    badge: "Van deur aan deur naar online",
    meta: "Verduurzaming · 2026",
    lead: "Van deur aan deur naar een merk dat online zelf aanvragen binnenhaalt.",
    did: [
      "Een herkenbare huisstijl voor De Verduurzaming Brigade",
      "Een website met een werkwijze in vier stappen en gratis advies direct bereikbaar",
      "Meta-campagnes per product, een animatie over de brigades en 100 uitingen in september",
    ],
    tags: ["Huisstijl", "Website", "Campagnes"],
    image: "/images/klantlogos/vdz-beeldmerk-donker.png",
    logo: true,
    text: "Zeer tevreden over dit bedrijf. Wat deze mannen neerzetten in zo’n korte tijd ongelofelijk. Wij gaan zomaar niet weg. Echt een aanrader. Inmiddels al zakenrelaties doorgestuurd. Ga zo door!!",
  },
  {
    name: "Hussein Awqati",
    company: "Divine Machines",
    slug: "divine-machines-website",
    video: "divine",
    poster: "/video/cases/divine-poster.jpg",
    badge: "Vaste designpartner sinds 2025",
    meta: "Eiwitautomaten · sinds 2025",
    lead: "Van een ontwerp op papier naar een merk dat laat zien wat de machine kan.",
    did: [
      "Een webdesignstrategie en de realisatie van de site",
      "Ontwerpen van de machines zelf en productbeelden van de whey",
      "Een promovideo en een klantbrochure, samen met Jacinto en Hussein",
    ],
    tags: ["Webdesign", "Productbeeld", "Video"],
    image: "/images/Hussein.webp",
    text: "Erg tevreden met de ervaring en kennis van de team van socialnow. Via via zijn wij in contact gekomen en sindsdien is socialnow de designer van Divine Machines. Ga zo door!",
  },
  {
    name: "Albert Deltour",
    company: "ELT Live",
    slug: "light-art-collection",
    video: "elt",
    poster: "/video/cases/elt-poster.jpg",
    badge: "Jaren samenwerking, begonnen als stage",
    badgeLicht: true,
    meta: "Light Art Collection en ELT Live",
    lead: "Van stagiair tot vaste partner, van lichtkunst tot live events.",
    did: [
      "Begonnen als stage bij Amsterdam Light Festival",
      "Internationale presentaties en artist impressions voor Light Art Collection",
      "Nieuwe branding en een website voor ELT Live in het Engels, Nederlands, Italiaans en Chinees",
    ],
    tags: ["Presentaties", "Branding", "Website"],
    image: "/images/klein/Albert-Deltour-160.webp",
    text: "Van ambitieuze en talentvolle stagiair tot een betrouwbare partner. Zo zou ik Marinus omschrijven.",
  },
];

function useSpeelInBeeld() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        const v = e.target as HTMLVideoElement;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }),
      { threshold: 0.25 },
    );
    root.querySelectorAll("video").forEach(v => io.observe(v));
    return () => io.disconnect();
  }, []);
  return ref;
}

function Sterren({ klein = false }: { klein?: boolean }) {
  return <span className={klein ? "cs-stars cs-stars-klein" : "cs-stars"} aria-hidden="true">★★★★★</span>;
}

export default function CustomerReviews({ resultaten = false }: { resultaten?: boolean }) {
  const { language } = useLanguage();
  const Heading = resultaten ? "h1" : "h2";
  const ref = useSpeelInBeeld();

  return (
    <section className="h-customer-reviews cs-cases" id="ervaring" aria-labelledby="customer-reviews-title">
      <div className="h-wrap">
        <header className="cs-head">
          <div>
            <p className="cs-eyebrow">Uit de praktijk</p>
            <Heading id="customer-reviews-title" className="cs-title">
              Ons werk en wat klanten zeggen<span className="cs-punt">.</span>
            </Heading>
          </div>
          <a className="cs-google" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer"
             aria-label="5,0 uit 5 sterren, 12 reviews. Bekijk de reviews op Google">
            <span className="cs-score">5,0</span>
            <Sterren />
            <span className="cs-count">12 reviews</span>
            <span className="cs-link">Bekijk de reviews op Google <ArrowUpRight size={16} aria-hidden="true" /></span>
          </a>
        </header>

        <div className="cs-grid" id="klantcases" ref={ref}>
          {cases.map(c => (
            <article key={c.slug} className="cs-card" aria-labelledby={`case-${c.slug}`}>
              <Link className="cs-media" to={`/project/${c.slug}`} tabIndex={-1} aria-hidden="true">
                <video muted loop playsInline preload="metadata" poster={c.poster}>
                  <source src={`/video/cases/${c.video}.webm`} type="video/webm" />
                  <source src={`/video/cases/${c.video}.mp4`} type="video/mp4" />
                </video>
                <span className="cs-media-title" translate="no">{c.company}</span>
                <span className={c.badgeLicht ? "cs-badge cs-badge-licht" : "cs-badge"}>{c.badge}</span>
              </Link>
              <div className="cs-body">
                <p className="cs-meta">{c.meta}</p>
                <h3 id={`case-${c.slug}`} className="cs-lead">{c.lead}</h3>
                <p className="cs-label">Wat we deden</p>
                <ul className="cs-did">{c.did.map(d => <li key={d}>{d}</li>)}</ul>
                <div className="cs-tags">{c.tags.map(t => <span key={t}>{t}</span>)}</div>
                <figure className="cs-quote">
                  <blockquote lang={language}>“{c.text}”</blockquote>
                </figure>
                <div className="cs-foot">
                  <div className="cs-who">
                    <img src={c.image} alt="" className={c.logo ? "cs-logo" : ""} width="48" height="48" loading="lazy" />
                    <div>
                      <strong translate="no">{c.name}</strong>
                      <a className="cs-review" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer"
                         aria-label={`5 sterren, review van ${c.name} op Google`}>
                        <Sterren klein /><span>Google</span>
                      </a>
                    </div>
                  </div>
                  <Link className="cs-link" to={`/project/${c.slug}`}>
                    Bekijk de case <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

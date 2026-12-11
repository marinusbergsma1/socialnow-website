import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import PraktijkCases, { CasesEinde } from "./PraktijkCases";

// 11 december 2026: /projecten naar het nieuwe ontwerp. Eerst de websitecarrousel (stap 01, fundament), dan Recent werk in
// twee rijen, dan dezelfde vier cases als op de homepage. De films (VideoSlider) en de lijst met alle cases zet
// ProjectsPage (paginas.tsx) eronder.
const SITES = [
  { domein: "vastiq.ai", url: "https://vastiq.ai/", beeld: "/images/cases/vastiq-hero.webp", klein: "/images/klein/vastiq-hero-640.webp", breed: 1600 },
  { domein: "kwhgarant.nl", url: "https://kwhgarant.nl", beeld: "/screenshots/kwhgarant-hero.webp", klein: "/images/klein/kwhgarant-hero-640.webp", breed: 1280 },
  { domein: "ilgordo.nl", url: "https://ilgordo.nl", beeld: "/screenshots/ilgordo-hero.webp", klein: "/images/klein/ilgordo-hero-640.webp", breed: 1440 },
  { domein: "vdz-brigade.nl", url: "https://vdz-brigade.nl", beeld: "/screenshots/vdz-brigade-hero.webp", klein: "/images/klein/vdz-brigade-hero-640.webp", breed: 1440 },
  { domein: "newblack", url: "https://newblack.client-demo.socialnow.nl/", beeld: "/screenshots/newblack-hero.webp", klein: "/images/klein/newblack-hero-640.webp", breed: 1440 },
  { domein: "divinemachines.nl", url: "https://divinemachines.nl", beeld: "/screenshots/divine-machines-hero.webp", klein: "/images/klein/divine-machines-hero-640.webp", breed: 1440 },
];
const START = 1; // kwhgarant.nl in het midden, zoals in het ontwerp

function Websites() {
  const baan = useRef<HTMLDivElement>(null);
  const [actief, zetActief] = useState(START);
  const naar = (i: number, gedrag: ScrollBehavior = "smooth") => {
    const el = baan.current?.children[i] as HTMLElement | undefined;
    const b = baan.current;
    if (!el || !b) return;
    b.scrollTo({ left: el.offsetLeft - (b.clientWidth - el.offsetWidth) / 2, behavior: gedrag });
  };
  useEffect(() => { naar(START, "instant" as ScrollBehavior); }, []);
  const bijScroll = () => {
    const b = baan.current;
    if (!b) return;
    const midden = b.scrollLeft + b.clientWidth / 2;
    let beste = 0, afstand = Infinity;
    Array.from(b.children).forEach((c, i) => {
      const el = c as HTMLElement;
      const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - midden);
      if (d < afstand) { afstand = d; beste = i; }
    });
    if (beste !== actief) zetActief(beste);
  };
  return <section className="np-sectie" aria-labelledby="np-sites-kop">
    <div className="np-kop">
      <div>
        <p className="nh-ey nh-ey-stip np-ey-groen">Stap 01 · Fundament</p>
        <h2 id="np-sites-kop">We beginnen bij je website en je merk.</h2>
      </div>
      <p>Vertrouwen en herkenning zijn je grootste kracht. Daarom maken we altijd eerst een gratis websitedemo, persoonlijk en zonder AI slop.</p>
    </div>
    <div className="np-sites" ref={baan} onScroll={bijScroll}>
      {SITES.map((s, i) => <div key={s.domein} className={`np-site${i === actief ? " is-actief" : ""}`}>
        <div className="np-balk">
          <span><span aria-hidden="true"><i /><i /><i /></span><span translate="no">{s.domein}</span></span>
          <a href={s.url} target="_blank" rel="noopener noreferrer" tabIndex={i === actief ? 0 : -1}>Bekijk live<ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
        <img src={s.klein} srcSet={`${s.klein} 640w, ${s.beeld} ${s.breed}w`} sizes="(max-width: 700px) 90vw, 912px" width="912" height="570"
          alt={s.domein} translate="no" loading={Math.abs(i - START) <= 1 ? undefined : "lazy"} decoding="async" />
      </div>)}
    </div>
    <div className="np-stand">
      <div className="np-stippen">
        {SITES.map((s, i) => <button key={s.domein} type="button" aria-label={s.domein} translate="no" aria-current={i === actief} onClick={() => naar(i)} />)}
      </div>
      <p className="nh-ey" aria-live="polite"><span translate="no">{SITES[actief].domein}</span> · {actief + 1} / {SITES.length}</p>
    </div>
  </section>;
}

const RIJ_1 = [
  ["Light-Art-Collection", "Light Art Collection"], ["CRAFTURE-FASTX-PERSWAND-400x2200-1", "Fast X"], ["C4-FEED-30-korting", "C4"],
  ["header-Bouadu-v2-1", "AZ · Boadu"], ["RAVEG-Hyperpower", "RAVEG · Hyperpower"],
];
const RIJ_2 = [
  ["1400-Mark-Johnson-LUV-YOU-STILL-1", "Mark Johnson · Luv You Still"], ["Soulful-Special-Event-Header-1", "Soulful"], ["THE-HEALTH-HOUSE-CONCEPT-1", "The Health House"],
  ["THH-VALENTINE-SALE-STORY-2024-1200x1200-1200x1200-1", "The Health House · Valentijn"], ["AZ-Champions-Leageu-Header", "AZ · Champions League"],
];

function RecentWerk() {
  const rij = (items: string[][]) => <ul className="np-rij">
    {items.map(([stam, naam]) => <li key={stam}><img src={`/images/klein/${stam}-640.webp`} alt={naam} translate="no" width="384" height="240" loading="lazy" decoding="async" /></li>)}
  </ul>;
  return <section className="np-sectie" aria-labelledby="np-werk-kop">
    <div className="np-werk-kop">
      <p className="nh-ey nh-ey-stip">Portfolio / Creatie in de praktijk</p>
      <h2 id="np-werk-kop">Recent werk.<br /><span>Een eigen gezicht.</span></h2>
      <p>Artworks, campagnes en merkervaringen. De collectie van SocialNow, van digitaal tot op de werkvloer.</p>
    </div>
    <div className="np-rijen">{rij(RIJ_1)}{rij(RIJ_2)}</div>
  </section>;
}

export default function ProjectenNieuw() {
  return <>
    <Websites />
    <RecentWerk />
    <section className="np-sectie np-cases" aria-label="Cases">
      <PraktijkCases />
      <CasesEinde naar="#alle-cases" />
    </section>
  </>;
}

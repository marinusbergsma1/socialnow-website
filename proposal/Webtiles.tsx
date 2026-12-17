import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AmbientVideo, useInView, useMotion } from "./motion";

// 12 december 2026 (Marinus, over de nieuwe homepage en /projecten uit #318): "Het was puur een concept, het gaat erom dat je hem
// beter maakt natuurlijk, en de video's en slides gewoon werken zoals ze deden." Hier alles wat doorloopt: de websitecarrousel
// (stap 01 op de homepage en bovenaan /projecten), de twee rijen Recent werk en de teamstrook. Maatstaf is de live versie van
// 11 december (tag backup-live-20261211): FreeWebsite.tsx (websites, VASTIQ als schermopname), MediaSliders.tsx (ImageSliders:
// twee rijen in tegengestelde richting, stil bij aanwijzen) en Stappenplan.tsx (TeamSlider, st-team-loop). Opmaak: webtiles.css.

// ── Websitecarrousel ─────────────────────────────────────────────────────────────────────────────────────────────────
const VASTIQ_FILM = "/video/vastiq/website-demo-20261123";
const SITES = [
  // VASTIQ eerst en in het midden: die speelt de schermopname van de site (zoals FreeWebsite), de rest toont de header.
  { domein: "vastiq.ai", url: "https://vastiq.ai/", beeld: `${VASTIQ_FILM}.webp`, klein: "/images/klein/vastiq-hero-640.webp", breed: 1600, film: true },
  { domein: "kwhgarant.nl", url: "https://kwhgarant.nl", beeld: "/screenshots/kwhgarant-hero.webp", klein: "/images/klein/kwhgarant-hero-640.webp", breed: 1280 },
  { domein: "ilgordo.nl", url: "https://ilgordo.nl", beeld: "/screenshots/ilgordo-hero-clean.webp", klein: "/images/klein/ilgordo-hero-clean-640.webp", breed: 1440 },
  { domein: "vdz-brigade.nl", url: "https://vdz-brigade.nl", beeld: "/screenshots/vdz-brigade-hero.webp", klein: "/images/klein/vdz-brigade-hero-640.webp", breed: 1440 },
  { domein: "newblack", url: "https://newblack.client-demo.socialnow.nl/", beeld: "/screenshots/newblack-hero.webp", klein: "/images/klein/newblack-hero-640.webp", breed: 1440 },
  { domein: "divinemachines.nl", url: "https://divinemachines.nl", beeld: "/screenshots/divine-machines-hero.webp", klein: "/images/klein/divine-machines-hero-640.webp", breed: 1440 },
];
const INTERVAL = 5000; // automatisch door naar de volgende site
const RUST_NA_AANRAKEN = 8000; // na vegen of tikken eerst even stil

export function WebsiteCarrousel() {
  const { enabled } = useMotion();
  const { ref: sectie, visible } = useInView<HTMLElement>();
  const baan = useRef<HTMLDivElement>(null);
  const [actief, zetActief] = useState(0);
  const [boven, zetBoven] = useState(false); // muis op de carrousel
  const [focus, zetFocus] = useState(false); // toetsenbordfocus erin
  const rustTot = useRef(0);
  const actiefRef = useRef(actief);
  actiefRef.current = actief;
  const [klein, zetKlein] = useState(false);
  useEffect(() => { zetKlein(window.matchMedia("(max-width: 1100px)").matches); }, []);

  // Positie van een tegel in de baan via de echte schermmaten. (offsetLeft telde vanaf een ander element dan de baan, waardoor
  // de teller en de stippen naast de site in het midden zaten.)
  const midden = (el: Element) => { const b = baan.current!.getBoundingClientRect(); const r = el.getBoundingClientRect(); return r.left - b.left + r.width / 2; };
  const naar = (i: number, gedrag: ScrollBehavior = "smooth") => {
    const b = baan.current;
    const el = b?.children[(i + SITES.length) % SITES.length];
    if (!b || !el) return;
    b.scrollTo({ left: b.scrollLeft + midden(el) - b.clientWidth / 2, behavior: enabled ? gedrag : "auto" });
  };
  const stap = (richting: number) => { rustTot.current = performance.now() + RUST_NA_AANRAKEN; naar(actief + richting); };
  const bijScroll = () => {
    const b = baan.current;
    if (!b) return;
    let beste = 0, afstand = Infinity;
    Array.from(b.children).forEach((c, i) => { const d = Math.abs(midden(c) - b.clientWidth / 2); if (d < afstand) { afstand = d; beste = i; } });
    zetActief((huidig) => (huidig === beste ? huidig : beste));
  };
  useEffect(() => {
    naar(0, "auto");
    const b = baan.current;
    if (!b) return;
    // Bij een andere breedte de actieve site weer in het midden.
    const meet = new ResizeObserver(() => naar(actiefRef.current, "auto"));
    meet.observe(b);
    return () => meet.disconnect();
  }, []);

  // Doorschuiven: elke 5 s, alleen in beeld, niet bij aanwijzen, focus, aanraken of minder beweging. Na de laatste weer de eerste.
  useEffect(() => {
    if (!enabled || !visible || boven || focus) return;
    let klok = 0;
    const plan = () => {
      const wacht = Math.max(INTERVAL, rustTot.current - performance.now());
      klok = window.setTimeout(() => {
        if (document.hidden || performance.now() < rustTot.current) { plan(); return; }
        naar(actiefRef.current + 1);
      }, wacht);
    };
    plan();
    return () => window.clearTimeout(klok);
  }, [enabled, visible, boven, focus, actief]);

  return <section className="np-sectie wt-sites" id="stap-website" ref={sectie} aria-labelledby="np-sites-kop" aria-roledescription="carrousel">
    <div className="np-kop">
      <div>
        <p className="nh-ey nh-ey-stip np-ey-groen">Stap 01 · Fundament</p>
        <h2 id="np-sites-kop">We beginnen bij je website en je merk.</h2>
      </div>
      <p>Vertrouwen en herkenning zijn je grootste kracht. Daarom maken we altijd eerst een gratis websitedemo, persoonlijk en zonder AI slop.</p>
    </div>
    <div className="np-sites" ref={baan} onScroll={bijScroll} tabIndex={0} aria-label="Websitevoorbeelden. Gebruik de pijltjestoetsen om te bladeren."
      onMouseEnter={() => zetBoven(true)} onMouseLeave={() => zetBoven(false)}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) zetFocus(true); }} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) zetFocus(false); }}
      onPointerDown={() => { rustTot.current = performance.now() + RUST_NA_AANRAKEN; }}
      onWheel={() => { rustTot.current = performance.now() + RUST_NA_AANRAKEN; }}
      onKeyDown={(e) => { if (e.target !== e.currentTarget) return; const r = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (r) { e.preventDefault(); stap(r); } }}>
      {SITES.map((s, i) => {
        const isActief = i === actief;
        const beeld = s.film && isActief
          ? <AmbientVideo className="wt-film" src={`${VASTIQ_FILM}${klein ? "-1280" : ""}.mp4`} poster={s.beeld} label="Schermopname van de VASTIQ-website" />
          : <img src={s.film ? s.beeld : s.klein} srcSet={s.film ? undefined : `${s.klein} 640w, ${s.beeld} ${s.breed}w`} sizes="(max-width: 700px) 90vw, 912px"
              width="912" height="570" alt={s.domein} translate="no" loading={i <= 1 ? undefined : "lazy"} decoding="async" draggable={false} />;
        return <div key={s.domein} className={`np-site${isActief ? " is-actief" : ""}`} aria-hidden={isActief ? undefined : true}>
          <div className="np-balk">
            <span><span aria-hidden="true"><i /><i /><i /></span><span translate="no">{s.domein}</span></span>
            <a href={s.url} target="_blank" rel="noopener noreferrer" tabIndex={isActief ? 0 : -1}>Bekijk live<ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
          {/* De site in het midden opent live in een nieuw tabblad; een site ernaast komt eerst naar het midden. */}
          <a className="wt-scherm" href={s.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true"
            onClick={(e) => { if (!isActief) { e.preventDefault(); rustTot.current = performance.now() + RUST_NA_AANRAKEN; naar(i); } }}>{beeld}</a>
        </div>;
      })}
    </div>
    <div className="np-stand">
      <div className="wt-bediening">
        <button type="button" className="wt-pijl" aria-label="Vorige website" onClick={() => stap(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
        <div className="np-stippen" role="group" aria-label="Kies een website">
          {SITES.map((s, i) => <button key={s.domein} type="button" aria-label={s.domein} translate="no" aria-current={i === actief} onClick={() => { rustTot.current = performance.now() + RUST_NA_AANRAKEN; naar(i); }} />)}
        </div>
        <button type="button" className="wt-pijl" aria-label="Volgende website" onClick={() => stap(1)}><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
      <p className="nh-ey" aria-live="polite"><span translate="no">{SITES[actief].domein}</span> · {actief + 1} / {SITES.length}</p>
    </div>
  </section>;
}

// ── Doorlopende strook ───────────────────────────────────────────────────────────────────────────────────────────────
// Eén rij die rustig doorloopt (de herhaalde sets verborgen voor schermlezers), stil bij aanwijzen,
// aanraken of focus, en alleen in beweging als hij in beeld is. Bij minder beweging of gepauzeerde animaties staat hij stil en
// is hij met de hand te scrollen, zoals de strooks eerder.
// De inhoud staat er drie keer in, zodat ook op een breed scherm nooit een gat valt; de rij schuift precies één set op en begint
// dan naadloos opnieuw. duur is de tijd voor één set.
const KOPIEEN = 3;
export function Doorloop<T>({ items, sleutel, kaart, className, duur, terug = false, label }: {
  items: T[]; sleutel: (item: T) => string; kaart: (item: T) => React.ReactNode; className: string; duur: number; terug?: boolean; label?: string;
}) {
  const { enabled } = useMotion();
  const { ref, visible } = useInView<HTMLDivElement>("200px 0px");
  const [vast, zetVast] = useState(false);
  const klok = useRef(0);
  const loopt = enabled;
  useEffect(() => () => window.clearTimeout(klok.current), []);
  const lijst = loopt ? Array.from({ length: KOPIEEN }, () => items).flat() : items;
  return <div ref={ref} className={`wt-doorloop ${className}${loopt ? " is-loop" : ""}${visible && !vast ? " is-aan" : ""}${terug ? " is-terug" : ""}`}
    style={{ "--wt-duur": `${duur}s`, "--wt-kopie": KOPIEEN } as React.CSSProperties} role={label ? "region" : undefined} aria-label={label}
    onPointerDown={(e) => { if (e.pointerType !== "mouse") { window.clearTimeout(klok.current); zetVast(true); } }}
    onPointerUp={(e) => { if (e.pointerType !== "mouse") klok.current = window.setTimeout(() => zetVast(false), 2500); }}
    onPointerCancel={() => { klok.current = window.setTimeout(() => zetVast(false), 2500); }}>
    <ul>
      {lijst.map((item, i) => <li key={`${sleutel(item)}-${i}`} aria-hidden={i >= items.length ? true : undefined}>{kaart(item)}</li>)}
    </ul>
  </div>;
}

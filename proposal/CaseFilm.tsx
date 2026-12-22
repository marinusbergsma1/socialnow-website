import React, { useEffect, useRef, useState } from "react";

// Stille HyperFrames-video per case met de stappen ernaast, 22 december 2026. MARINUS: "kwa use-cases wil ik graag net als de originele
// ELT uiting met Hyperframes video's hoe we die stappen doen". De staptekst staat in de pagina en niet in de video, zodat hij vertaald
// wordt en leesbaar blijft. Bron en bouwscript: 02-SOCIALNOW/01_WEBSITE/ZAKELIJK-20261222/case-videos/bouw.py.
const STAP = 4.5; // seconden per stap, gelijk aan T in bouw.py
export type CaseStap = { titel: string; tekst: string };

export function useCaseFilm() {
  const film = useRef<HTMLVideoElement>(null);
  const zelfGestopt = useRef(false);
  const [stap, zetStap] = useState(0);
  const [speelt, zetSpeelt] = useState(false);
  useEffect(() => {
    const v = film.current;
    if (!v) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) zelfGestopt.current = true;
    const kijker = new IntersectionObserver(([e]) => {
      // Wie snel doorscrolt, ziet anders het bijna lege eerste beeld stilstaan: dan terug naar het startbeeld.
      if (!e.isIntersecting) { v.pause(); if (v.currentTime > 0 && v.currentTime < 1.5) { v.load(); zetSpeelt(false); } }
      else if (!zelfGestopt.current) v.play().catch(() => {});
    }, { threshold: 0.4 });
    kijker.observe(v);
    return () => kijker.disconnect();
  }, []);
  const speel = () => { zelfGestopt.current = false; film.current?.play().catch(() => {}); };
  return {
    film, stap, speelt, zetSpeelt,
    tijd: () => zetStap(Math.min(2, Math.floor((film.current?.currentTime ?? 0) / STAP))),
    naarStap: (i: number) => { const v = film.current; if (!v) return; zetStap(i); v.currentTime = i * STAP + 0.05; speel(); },
    wissel: () => { const v = film.current; if (!v) return; if (v.paused) speel(); else { zelfGestopt.current = true; v.pause(); } },
  };
}

export function CaseFilm({ naam, label, stuur }: { naam: string; label: string; stuur: ReturnType<typeof useCaseFilm> }) {
  return <div className="zk-film">
    <video ref={stuur.film} src={`/video/cases/${naam}.mp4`} poster={`/video/cases/${naam}.webp`} width="1280" height="720" muted loop playsInline preload="none" aria-label={label}
      onTimeUpdate={stuur.tijd} onPlay={() => stuur.zetSpeelt(true)} onPause={() => stuur.zetSpeelt(false)} />
    <button type="button" className="zk-filmknop" onClick={stuur.wissel}>{stuur.speelt ? "Pauzeer" : "Speel af"}</button>
  </div>;
}

export function CaseStappen({ stappen, stuur }: { stappen: readonly CaseStap[]; stuur: ReturnType<typeof useCaseFilm> }) {
  return <ol className="zk-filmstappen">
    {stappen.map((s, i) => <li key={s.titel}>
      <button type="button" aria-current={stuur.stap === i ? "step" : undefined} onClick={() => stuur.naarStap(i)}><b>{s.titel}</b><span className="zk-zacht">{s.tekst}</span></button>
    </li>)}
  </ol>;
}

import React, { useEffect, useRef } from "react";

// Stille schermopname van alleen het eerste scherm (menubalk en hero) van de echte klantwebsite, in een naadloze loop.
// Marinus, 23 december 2026: "een hoogwaardige schermopname van de header" en "in een loop".
// Het startbeeld is gelijk aan het eerste beeldje en staat als gewone afbeelding achter de video, zodat hij pas laadt als hij bijna in beeld is; de video zelf laadt vanaf één scherm ervoor. Telefoons krijgen de kleine versie (-960).
// Geen pauzeknop (Marinus, 23 december 2026). Wie op het toestel minder beweging of dataverkeer kiest, ziet het stilstaande startbeeld.
export function CaseFilm({ naam, label }: { naam: string; label: string }) {
  const film = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = film.current;
    if (!v) return;
    const zuinig = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (zuinig || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const dichtbij = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      dichtbij.disconnect();
      v.preload = "auto";
    }, { rootMargin: "100% 0px" });
    const kijker = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else v.play().catch(() => {});
    }, { threshold: 0.4 });
    dichtbij.observe(v); kijker.observe(v);
    return () => { dichtbij.disconnect(); kijker.disconnect(); };
  }, []);
  return <div className="zk-film">
    <img src={`/video/cases/${naam}-header.webp`} alt="" width="1100" height="619" loading="lazy" decoding="async" fetchPriority="low" />
    <video ref={film} width="1280" height="720" muted loop playsInline preload="none" aria-label={label}>
      <source src={`/video/cases/${naam}-header-960.mp4`} type="video/mp4" media="(max-width: 700px)" />
      <source src={`/video/cases/${naam}-header.mp4`} type="video/mp4" />
    </video>
  </div>;
}

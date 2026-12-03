import React, { useEffect, useRef } from "react";

// 27 november 2026 (Marinus): "Dit mogen ook nog wel even wat meer gekke teksten zijn zoals de video ... KAPITALS ... ÉN REBRANDING
// EN AD CREATIVES!" Kop in kapitalen en zwaar. 2 december 2026: vervangen door een zakelijkere kop, zie BlackFridayKop() hieronder.
// Daarna (Marinus): "Doe maar 1 pijltje die elke keer een ander stuk tekst selecteerd. Deze." (de I-beam-tekstcursor), en: "Deze niet
// zo groot en iets rustiger selecteren en het selecteren in meerdere kleuren en infaden zoals de teksten bij het ELT project." en
// "na selecteren moet ie weer terug veranderen in een muis." Dus: één kleine cursor. Onderweg een muispijl; bij het woord wordt het
// een I-beam die van begin naar eind sleept, terwijl de selectie meegroeit in een van de logokleuren; daarna weer een pijl.
// De woorden faden in met blur, zoals de koppen op de ELT-site (blur-kop .bw). Bij reduced motion: alleen de tekst.
// 27 nov (Marinus): "Het selecteren van de woorden mag nog iets sneller gaan."
// Eén woord dat infadet; i bepaalt de vertraging.
const W = ({ i, children }: { i: number; children: React.ReactNode }) =>
  <span className="gw2-bw" style={{ "--i": i } as React.CSSProperties}>{children}</span>;

export default function BlackFridayKop() {
  // 2 december 2026 (Marinus): "De letters toch meer gewoon zakelijk zoals hier [homepage-hero] misschien iets meer bold of met die
  // effecten en van links naar rechts infaden". Dus dezelfde letterstijl als de hero, iets bolder, en woord voor woord van links naar
  // rechts infaden met een lichte blur (zoals de ondertitels in de video). Geen selectiecursor meer: dat gaf het roze vlak over
  // "AI-native bedrijf". Ook geen glitch. Bij reduced motion staat de tekst er meteen.
  // De zinsdelen blijven heel voor de vertalingen (andere talen hebben een andere woordvolgorde); in de browser worden ze in losse
  // woorden gesplitst, die na elkaar van links naar rechts infaden.
  const kop = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const h = kop.current;
    if (!h || h.dataset.gesplitst) return;
    h.dataset.gesplitst = "ja";
    let i = 0;
    h.querySelectorAll<HTMLElement>(".gw2-bw").forEach((deel) => {
      const tekst = deel.textContent || "";
      if (deel.querySelector(".sn-alg-punt") || !/\s/.test(tekst.trim())) { deel.style.setProperty("--i", String(i++)); return; }
      deel.classList.remove("gw2-bw");
      deel.textContent = "";
      tekst.trim().split(/\s+/).forEach((w, n) => {
        if (n) deel.append(" ");
        const s = document.createElement("span");
        s.className = "gw2-bw";
        s.style.setProperty("--i", String(i++));
        s.textContent = w;
        deel.append(s);
      });
    });
  }, []);
  return <div className="gw2-held-vak">
    <h1 id="gw2-kop" className="gw2-held" ref={kop}>
      <span className="gw2-held-regel"><W i={0}>Groeien met</W> <W i={2}>AI-implementatie</W><W i={3}><span className="sn-alg-punt">.</span></W></span>
      <span className="gw2-held-regel"><W i={4}>Of een</W> <W i={6}>AI-native bedrijf</W> <W i={8}>oprichten</W><W i={9}><span className="sn-alg-punt">.</span></W></span>
    </h1>
  </div>;
}

// 3 december 2026 (Marinus), over het roze vlak achter de kopwoorden: "Dit effect weghalen." Selectiecursor en glitch zijn weg.
// 27 november 2026 (Marinus), bij GROWTH PACKAGE SHOWCASE: "Nog meer BLACK zelfde soort effect als bij de titel zelf met het selecteren
// etc ... En teksten ook infaden." Zelfde cursor en blur-fade, maar pas als de showcase in beeld komt.
export function ShowcaseKop() {
  const vak = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectie = vak.current?.closest<HTMLElement>(".gw2-showcase");
    if (!sectie) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { sectie.classList.add("in-beeld"); io.disconnect(); } }, { rootMargin: "0px 0px -25% 0px" });
    io.observe(sectie);
    return () => io.disconnect();
  }, []);
  // 2 december 2026 (Marinus): zakelijker. Geen GROWTH PACKAGE SHOWCASE in kapitalen meer, maar de case zelf.
  return <div className="gw2-held-vak gw2-showcase-vak" ref={vak}>
    <h2 id="gw2-showcase-kop">
      <span className="gw2-held-regel"><W i={0}>Showcase</W></span>
      <span className="gw2-held-regel"><span translate="no"><W i={1}>ELT Live</W></span><W i={2}><span className="gw2-punt">.</span></W></span>
    </h2>
  </div>;
}

import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useMotion } from "./motion";
import "./in-animatie.css";

// 3 december 2026 (Marinus): in-animatie van content. Eerst versie "Onthullen" per tekstregel en beeld; daarna
// (Marinus, zelfde dag): "is nu iets te traag", en de logostrook en de film in de hero moeten bij het landen meteen
// meekomen. Dus nu per SECTIE als geheel: elke sectie valt 12 px en fadet in, in 400 ms, zonder ademend beeld en
// zonder losse teksten die later binnenkomen. Na afloop staat er geen transform meer op de sectie, zodat sticky
// blokken en de glass-warp van tegels blijven werken. Uitzetten per bezoek kan met ?inanimatie=uit.
const SECTIE = "section,article";
const OVERSLAAN = "[data-geen-inanimatie],[aria-hidden='true'],header,nav,dialog,[role='dialog'],.h-skip";
const DUUR = 400;     // ms, gelijk aan in-animatie.css
const STAP = 40;      // ms tussen secties die tegelijk binnenkomen
const MAX_STAPPEN = 2;

// Secties: de buitenste <section>/<article> in main, plus losse blokken direct in main zonder eigen sectie.
function secties(wortel: ParentNode, main: Element): Element[] {
  const uit: Element[] = [];
  const kandidaten = [
    ...(wortel instanceof Element && wortel.matches(SECTIE) ? [wortel] : []),
    ...wortel.querySelectorAll(SECTIE),
    ...[...main.children].filter((c) => !c.matches(SECTIE) && !c.querySelector(SECTIE)),
  ];
  for (const el of kandidaten) {
    if (!main.contains(el) || el === main || el.closest(OVERSLAAN)) continue;
    const ouder = el.parentElement?.closest(SECTIE);
    if (ouder && main.contains(ouder)) continue;
    uit.push(el);
  }
  return uit;
}

export function InAnimatie() {
  const { reduced, paused } = useMotion();
  const location = useLocation();

  useEffect(() => {
    const main = document.getElementById("inhoud");
    if (!main || reduced || paused) return;
    if (new URLSearchParams(window.location.search).get("inanimatie") === "uit") return;
    document.documentElement.dataset.inanimatie = "aan";
    const gezien = new WeakSet<Element>();
    const wachtrij: Element[] = [];
    let wachtFrame = 0;

    const start = () => {
      wachtFrame = 0;
      const rij = wachtrij.splice(0).sort((x, y) => x.getBoundingClientRect().top - y.getBoundingClientRect().top);
      rij.forEach((el, i) => {
        const html = el as HTMLElement;
        const stap = Math.min(i, MAX_STAPPEN) * STAP;
        html.style.setProperty("--ia-vertraging", `${stap}ms`);
        html.classList.remove("ia-wacht");
        html.classList.add("ia-in");
        const klaar = (e: AnimationEvent) => {
          if (e.target !== html) return;
          html.classList.remove("ia-in", "ia-sectie");
          html.style.removeProperty("--ia-vertraging");
          html.removeEventListener("animationend", klaar);
        };
        html.addEventListener("animationend", klaar);
        // Vangnet: als een eigen regel van het blok onze animatie overschrijft, blijft er niets achter.
        window.setTimeout(() => klaar({ target: html } as unknown as AnimationEvent), DUUR + stap + 200);
      });
    };

    // Drempel 0: ook een sectie hoger dan het scherm komt binnen zodra haar bovenkant in beeld is.
    const kijker = new IntersectionObserver((items) => {
      for (const item of items) {
        if (!item.isIntersecting) continue;
        kijker.unobserve(item.target);
        wachtrij.push(item.target);
      }
      if (wachtrij.length && !wachtFrame) wachtFrame = window.setTimeout(start, 16);
    }, { threshold: 0, rootMargin: "0px 0px -6% 0px" });

    const voegToe = (wortel: ParentNode) => {
      for (const el of secties(wortel, main)) {
        // 22 december 2026: niet op de zakelijke pagina's. Bij snel scrollen bleven hele blokken even wit.
        if (el.closest(".zk")) continue;
        if (gezien.has(el)) continue;
        const stijl = getComputedStyle(el);
        if (stijl.position === "fixed" || stijl.display === "none" || stijl.animationName !== "none") continue;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        gezien.add(el);
        el.classList.add("ia-wacht", "ia-sectie");
        // Wat al in beeld staat start meteen: de hero met kop, knoppen, logostrook en film komt in één keer binnen.
        if (r.top < window.innerHeight * 0.94 && r.bottom > 0) wachtrij.push(el);
        else kijker.observe(el);
      }
      if (wachtrij.length) { if (wachtFrame) window.clearTimeout(wachtFrame); start(); }
    };
    voegToe(main);
    // De homepage laadt onder de vouw later bij (proposal/later.tsx); nieuwe secties krijgen dezelfde behandeling.
    const wacht = new MutationObserver((wijzigingen) => {
      for (const w of wijzigingen) w.addedNodes.forEach((n) => { if (n instanceof Element) voegToe(n); });
    });
    wacht.observe(main, { childList: true, subtree: true });

    return () => {
      kijker.disconnect();
      wacht.disconnect();
      if (wachtFrame) window.clearTimeout(wachtFrame);
      main.querySelectorAll(".ia-wacht,.ia-in").forEach((el) => {
        el.classList.remove("ia-wacht", "ia-in", "ia-sectie");
        (el as HTMLElement).style.removeProperty("--ia-vertraging");
      });
      delete document.documentElement.dataset.inanimatie;
    };
  }, [reduced, paused, location.pathname]);

  return null;
}

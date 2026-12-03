import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useMotion } from "./motion";
import "./in-animatie.css";

// 3 december 2026 (Marinus): in-animatie van content, gekozen versie "Onthullen". Tekst wordt met een zacht
// verloopmasker van links naar rechts zichtbaar en zakt 8 px mee; beeld ademt in en uit (97 % → 101 % → 100 %).
// Na afloop staat er geen transform meer op het element, zodat de glass-warp van tegels blijft werken
// (zie .scroll-reveal in index.css). Uitzetten per bezoek kan met ?inanimatie=uit.
const TEKST = "h1,h2,h3,h4,p,blockquote,figcaption,dt,dd,label,[class*='eyebrow'],[class*='kicker'],a[class*='action'],a[class*='button'],a[class*='knop'],button";
const BEELD = "img,video,picture,canvas,.h-ambient-video";
// De trusted by-balk scrolt horizontaal maar staat stil: die logo's vallen en veren apart binnen.
const LOGO = ".sn-alg-merken img";
const OVERSLAAN = "[data-geen-inanimatie],[aria-hidden='true'],header,nav,dialog,[role='dialog'],.h-skip";

// Lopende banden (teamloop, logobalk) en sliders bewegen al zelf; daar zou elk kaartje los binnen faden.
function inBeweging(el: Element, main: Element) {
  for (let p = el.parentElement; p && p !== main; p = p.parentElement) {
    const s = getComputedStyle(p);
    if (s.animationName !== "none" && s.animationPlayState === "running" && s.animationIterationCount === "infinite") return true;
    if (s.overflowX === "auto" || s.overflowX === "scroll") return true;
  }
  return false;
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
      // Wat tegelijk binnenkomt, komt van linksboven naar rechtsonder binnen, 70 ms na elkaar (max. 9 stappen).
      const rij = wachtrij.splice(0).sort((x, y) => {
        const a = x.getBoundingClientRect(), b = y.getBoundingClientRect();
        return Math.abs(a.top - b.top) > 8 ? a.top - b.top : a.left - b.left;
      });
      // Logo's tellen apart: na de rest van het scherm, 60 ms na elkaar van links naar rechts.
      let logoNr = 0;
      const voorLogo = Math.min(rij.filter((x) => !x.classList.contains("ia-logo")).length, 4) * 70;
      rij.forEach((el, i) => {
        const html = el as HTMLElement;
        const stap = html.classList.contains("ia-logo") ? voorLogo + logoNr++ * 60 : Math.min(i, 9) * 70;
        html.style.setProperty("--ia-vertraging", `${stap}ms`);
        html.classList.remove("ia-wacht");
        html.classList.add("ia-in");
        const klaar = (e: AnimationEvent) => {
          if (e.target !== html) return;
          html.classList.remove("ia-in", "ia-tekst", "ia-beeld", "ia-logo");
          html.style.removeProperty("--ia-vertraging");
          html.removeEventListener("animationend", klaar);
        };
        html.addEventListener("animationend", klaar);
        // Vangnet: als een eigen regel van het blok onze animatie overschrijft, blijft er niets achter.
        window.setTimeout(() => klaar({ target: html } as unknown as AnimationEvent), 2600 + stap);
      });
    };

    const kijker = new IntersectionObserver((items) => {
      for (const item of items) {
        if (!item.isIntersecting) continue;
        kijker.unobserve(item.target);
        wachtrij.push(item.target);
      }
      if (wachtrij.length && !wachtFrame) wachtFrame = window.setTimeout(start, 16);
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    const voegToe = (wortel: ParentNode) => {
      wortel.querySelectorAll(`${TEKST},${BEELD}`).forEach((el) => {
        if (gezien.has(el) || el.closest(OVERSLAAN)) return;
        // Alleen het buitenste doel animeert: een link in een alinea of een logo in een knop gaat mee met zijn ouder.
        const ouder = el.parentElement?.closest(`${TEKST},${BEELD}`);
        if (ouder && main.contains(ouder) && !ouder.closest(OVERSLAAN)) return;
        const stijl = getComputedStyle(el);
        if (stijl.position === "fixed" || stijl.display === "none") return;
        const logo = el.matches(LOGO);
        if (stijl.animationName !== "none" || (!logo && inBeweging(el, main))) return;
        // Naast het scherm (sliders met een transform): die schuiven zelf binnen.
        const r = el.getBoundingClientRect();
        if (r.right < 0 || r.left > window.innerWidth || r.width < 2 || r.height < 2) return;
        gezien.add(el);
        el.classList.add("ia-wacht", logo ? "ia-logo" : el.matches(BEELD) ? "ia-beeld" : "ia-tekst");
        // Wat al in beeld staat start meteen: geen lege hero terwijl de pagina nog laadt.
        if (r.top < window.innerHeight * 0.94 && r.bottom > 0) wachtrij.push(el);
        else kijker.observe(el);
      });
      if (wachtrij.length) { if (wachtFrame) window.clearTimeout(wachtFrame); start(); }
    };
    voegToe(main);
    // De homepage laadt onder de vouw later bij (proposal/later.tsx); nieuwe blokken krijgen dezelfde behandeling.
    const wacht = new MutationObserver((wijzigingen) => {
      for (const w of wijzigingen) w.addedNodes.forEach((n) => { if (n instanceof Element) voegToe(n.parentNode ?? n); });
    });
    wacht.observe(main, { childList: true, subtree: true });

    return () => {
      kijker.disconnect();
      wacht.disconnect();
      if (wachtFrame) window.clearTimeout(wachtFrame);
      main.querySelectorAll(".ia-wacht,.ia-in").forEach((el) => {
        el.classList.remove("ia-wacht", "ia-in", "ia-tekst", "ia-beeld", "ia-logo");
        (el as HTMLElement).style.removeProperty("--ia-vertraging");
      });
      delete document.documentElement.dataset.inanimatie;
    };
  }, [reduced, paused, location.pathname]);

  return null;
}

import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation, useMatch } from "react-router-dom";
import { useLanguage } from "./i18n/context";
import "./hoofdmenu.css";

// 18 oktober 2026 (Marinus, via de coordinator): hoofdnavigatie Producten, Diensten, Resultaten, Prijzen, Team, met rechts
// Plan een call en Inloggen gratis OS. Producten opent een klein menu met de twee producten; Blog en Contact staan in de
// voettekst. Alle oude routes blijven bestaan. Sinds 22 oktober 2026 opent ook Diensten zo'n menu (DienstenMenu).
// 4 november 2026 (Marinus): "verder wil ik producten diensten en website actie". Het menu is Producten, Diensten en Website-actie;
// Resultaten en Team staan in de footer (Ons werk, Ons team).
// 12 november 2026 (Marinus): "Hier wil ik graag nog even team". Team staat in het menu na Website-actie.
// 25 november 2026 (Marinus): "liever gewoon even alleen client cases en contact en website actie zien. Diensten mag dus wel als
// mooie hover en duidelijk de verschillende onderdelen maar zowel in de footer als header kom je bij contact". Het menu is nu
// Client Cases, Diensten (uitklapmenu), Website-actie, Team en Contact. Het team staat ook groot op /contact.
// Later die dag (Marinus, bij het menu): "Ik mis hier team." Team staat weer tussen Website-actie en Contact.
// 12 december 2026 (Marinus, na de nieuwe homepage): rustige balk met Projecten, Diensten, Team en Contact. Black Friday is voorbij en
// staat niet meer in het menu; de pagina /black-friday blijft bestaan.
export const NAV_LINKS: Array<[string, string]> = [
  ["/projecten", "Projecten"],
  ["/diensten", "Diensten"],
  ["/connect", "Connect"],
  ["/team", "Team"],
  ["/contact", "Contact"],
];
// href in plaats van to: Connect is een eigen pagina buiten de app.
export const PRODUCTEN = [
  { naar: "/het-os", naam: "OS", regel: "AI-powered management & operations.", soort: "os" },
  { href: "/connect/", naam: "Connect", regel: "De juiste experts voor jouw bedrijf.", soort: "connect" },
] as const;

// Eén bron voor het Diensten-menu, de footer en de inhoudsopgave op /diensten.
// `naar` is het anker op /diensten (inhoudsopgave daar); menu en footer gebruiken sinds 25 november 2026 `contact`: alles is
// maatwerk, dus elke dienst opent /contact met dat onderwerp al gekozen (ContactNieuw.tsx).
// 22 december 2026: vier vaste namen, gelijk op home, Diensten, Contact en in het menu. Het menu opent het blok op /diensten.
export const DIENSTEN = [
  { naar: "/diensten#management-operations", contact: "/contact?onderwerp=management-operations#bericht", titel: "AI en bedrijfsvoering", regel: "ERP, processen, klantgegevens en cijfers in één systeem.", soort: "management-operations",
    uitleg: "We brengen je processen, klantgegevens en cijfers samen in één ERP-systeem zoals Odoo, of in een eigen systeem. AI neemt terugkerend werk over, lokaal waar het kan. Je team houdt de beslissing." },
  { naar: "/diensten#websites", contact: "/contact?onderwerp=websites#bericht", titel: "Merk en website", regel: "Een huisstijl en website die laten zien wat je doet.", soort: "websites",
    uitleg: "We ontwerpen je huisstijl en bouwen je website. Bezoekers zien direct wat je doet en hoe ze contact opnemen." },
  { naar: "/diensten#groei", contact: "/contact?onderwerp=groei#bericht", titel: "Marketing en groei", regel: "Content, advertenties en opvolging van aanvragen.", soort: "groei",
    uitleg: "We maken content en advertenties, en zorgen dat aanvragen bij de juiste persoon terechtkomen." },
  { naar: "/diensten#cybersecurity", contact: "/contact?onderwerp=cybersecurity#bericht", titel: "Cybersecurity", regel: "Zicht op toegang, koppelingen en back-ups.", soort: "cybersecurity",
    uitleg: "We controleren toegang, koppelingen en back-ups. Je krijgt een kort rapport met wat eerst moet gebeuren." },
] as const;

export function Kleurwoord({ tekst }: { tekst: string }) {
  const { t } = useLanguage();
  return <>{t(tekst).split(/\b(OS|Connect)\b/).map((deel, i) => (deel === "OS" || deel === "Connect" ? <i key={i} className={deel.toLowerCase()}>{deel}</i> : deel))}</>;
}

// Eén uitklapmenu voor Producten en Diensten: zelfde opmaak (de klassen h-producten*), animatie, toetsen en focus.
function Uitklapmenu({ naam, label, actief, children }: { naam: string; label: string; actief: boolean; children: (sluit: () => void) => React.ReactNode }) {
  const [open, zetOpen] = useState(false);
  const plek = useRef<HTMLDivElement>(null);
  const knop = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  useEffect(() => zetOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const buiten = (e: PointerEvent) => { if (!plek.current?.contains(e.target as Node)) zetOpen(false); };
    const toets = (e: KeyboardEvent) => { if (e.key === "Escape") { zetOpen(false); knop.current?.focus(); } };
    document.addEventListener("pointerdown", buiten);
    window.addEventListener("keydown", toets);
    return () => { document.removeEventListener("pointerdown", buiten); window.removeEventListener("keydown", toets); };
  }, [open]);
  // Met de muis opent het menu al bij aanwijzen; de klik die daarop volgt mag het dan niet meteen weer sluiten.
  const viaMuis = useRef(false);
  const muis = (waarde: boolean) => (e: React.PointerEvent) => { if (e.pointerType === "mouse") { viaMuis.current = waarde; zetOpen(waarde); } };
  const menuId = `h-${naam}-menu`;
  return <div className={`h-producten h-uitklap-${naam}${open ? " open" : ""}`} ref={plek} onPointerEnter={muis(true)} onPointerLeave={muis(false)}>
    <button ref={knop} type="button" className={`h-producten-knop${actief ? " active" : ""}`} aria-expanded={open} aria-controls={menuId} onClick={() => zetOpen((v) => (viaMuis.current ? true : !v))}>
      <span>{label}</span>
    </button>
    <div id={menuId} className="h-producten-menu" hidden={!open}>
      {children(() => zetOpen(false))}
    </div>
  </div>;
}

export function ProductenMenu() {
  const actief = Boolean(useMatch("/het-os/*"));
  return <Uitklapmenu naam="producten" label="Producten" actief={actief}>
    {(sluit) => PRODUCTEN.map((p) => {
      const inhoud = <><b translate="no">SocialNow <i className={p.soort}>{p.naam}</i></b><span>{p.regel}</span></>;
      return "naar" in p
        ? <Link key={p.soort} to={p.naar} onClick={sluit}>{inhoud}</Link>
        : <a key={p.soort} href={p.href}>{inhoud}</a>;
    })}
  </Uitklapmenu>;
}

export function DienstenMenu() {
  const actief = Boolean(useMatch("/diensten/*"));
  return <Uitklapmenu naam="diensten" label="Diensten" actief={actief}>
    {(sluit) => <>
      {DIENSTEN.map((d) => <Link key={d.soort} to={d.naar} onClick={sluit}>
        <b>{d.titel}</b><span>{d.regel}</span>
      </Link>)}
      <p className="h-diensten-maatwerk"><span>Je krijgt vooraf een voorstel met een vaste prijs.</span><Link to="/diensten" onClick={sluit}>Bekijk alle diensten</Link></p>
    </>}
  </Uitklapmenu>;
}

// 22 oktober 2026 tot 11 december 2026 stond hier SecurityLink: eerst Security, toen Website-actie en daarna Black Friday Deal.
// 12 december 2026 (Marinus): weg uit het menu. /security en /black-friday blijven bestaan en zijn bereikbaar via directe links.

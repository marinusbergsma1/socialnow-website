import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Search } from "lucide-react";
import { people, expertGroepen } from "./content";
import { klein } from "./licht";
import { mailLink } from "./aanvragen";
import { useLanguage } from "./i18n/context";
import "./connect-experts.css";

// SocialNow Connect op de homepage, 18 oktober 2026.
// Marinus vroeg eerst om "stel je team samen" in vijf tegels, daarna om drie versies voor de telefoon ("de verschillende
// functies niet op elkaar maar naast elkaar"), en koos toen: "Juist VEEL MEER TERUG NAAR DE BASIS." en "Moet wel heel
// duidelijk zijn dat mensen zich kunnen aanmelden en opdrachten kunnen aanvragen etc." en "maar wel graag de witte
// achtergrond." Dus: kop, één rij experts die opzij schuift, één zin en twee keuzes naast elkaar, op wit.
// Alleen echte mensen uit content.ts. De volledige lijst per vakgebied staat op /team.
const VERSIE = "20261015-team";

// 19 oktober 2026 (Marinus): "Verder is het meer zoeken naar expert dan dat je het aan ons over laat." en "Het moet een losstaand
// bedrijf zijn." Daarna koos hij ontwerp 1, "zoeken op zwart": eigen merk, zoekveld, vakgebieden als knoppen en een raster met
// profielen. Wie in een vakgebied zit komt uit expertGroepen; zonder groep valt iemand alleen onder Alles.
// 19 oktober 2026 (Marinus): "dat onderdeel met mensen altijd met een witte achtergrond." Zelfde ontwerp, op wit.
// Later die avond: "Connect gedeelte moet blauw zijn en expertlaag 1 laag die je kan sliden en logo niet 2x staat daarboven
// al." Dus Connect-blauw in plaats van groen, alle experts in één rij die schuift (met pijlen voor de muis), en geen eigen
// woordmerk meer boven de kop: de Connect-band erboven toont het logo al.

// 27 oktober 2026 (Marinus): "het connect onderdeel meer de structuur krijgt van het laatste plan en architecture. Dus met developers
// en weer naar beneden zoals het was dus meer een soort bedrijfsstructuur dan slider. Wel alle foto's lekker klein houden."
// Dus een organogram: bovenaan de vier eindverantwoordelijken uit het plan (plan-site structure.json, 27 oktober), daaronder de
// developers, daaronder de vakgebieden naast elkaar. Iedereen staat er precies één keer, met een kleine vierkante foto.
// Proef: scripts/check-connect-structuur.mjs.
// 30 november 2026 (Marinus): "ik wil hier Directie van maken en Marinus Steef Gijsbert Douwe en Tristan." En: "Doe Steef maar als
// laatst." De bovenste laag heet nu Directie, met Tristan erbij.
const DIRECTIE = ["Marinus Bergsma", "Gijsbert Westeneng", "Douwe Kramer", "Tristan Slobben", "Steef Komen"];
// 4 november 2026 (Marinus): "de developers klopt verder ook niet hier. Haal developers maar gewoon weg." De laag Developers is weg;
// AI development en Web development staan dus ook niet als vakgebied in het organogram.
// 6 november 2026 (Marinus): "Belangrijkste onderdelen zijn Cybersecurity - ERP & CRM en Growth", als drie takken naast elkaar
// onder de eindverantwoordelijken. Cybersecurity: Douwe en Gijsbert. ERP & CRM: Steef, Douwe en Gijsbert met Indexworld als bedrijf,
// en daaronder Lead Flow optimisation (Yvo en Maurits van Signal Flow). Growth krijgt subkoppen per vak, met sales en partnerships
// apart. Hier mogen de eindverantwoordelijken wél terugkomen: dit is hun tak. "Zo moet de hierarchie er ook uitzien."
// Proef: scripts/check-connect-takken.mjs.
const GROWTH = ["Ads & search", "Video, photo & design", "UGC & social media", "Sales", "Partnerships"];
const leden = (groep: string) => (expertGroepen.find((g) => g.name === groep)?.members ?? []).filter((n) => !DIRECTIE.includes(n));
type Deel = { kop?: string; leden: string[]; bedrijven?: { naam: string; href: string; logo: string }[] };
const TAKKEN: { naam: string; delen: Deel[] }[] = [
  { naam: "Cybersecurity", delen: [{ leden: ["Douwe Kramer", "Gijsbert Westeneng"] }] },
  { naam: "ERP & CRM", delen: [
    { leden: ["Steef Komen", "Douwe Kramer", "Gijsbert Westeneng"], bedrijven: [{ naam: "Indexworld", href: "https://indexworld.net", logo: "/images/home-header/indexworld.png" }] },
    { kop: "Lead Flow optimisation", leden: leden("Lead Flow optimisation") },
  ] },
  { naam: "Growth", delen: GROWTH.map((g) => ({ kop: g, leden: leden(g) })) },
  // 6 november 2026 (Marinus): "Finance & operations Moet Wealth Management zijn en zet onder erp en Cybersecurity".
  // Op een breed scherm staat dit vak onder Cybersecurity en ERP & CRM, naast de hoge Growth-kolom (zie .cx-tak.is-wealth).
  { naam: "Wealth Management", delen: [{ leden: leden("Wealth Management") }] },
];
const IN_TAK = new Set(["Lead Flow optimisation", "Wealth Management", ...GROWTH]);
const VAKGEBIEDEN = expertGroepen
  .filter((g) => g.name !== "AI development" && g.name !== "Web development" && !IN_TAK.has(g.name))
  .map((g) => ({ naam: g.name, leden: leden(g.name) }));

// 4 november 2026 (Marinus): "Dit moet ook veel compacter en beter." en later "daaronder het team gewoon gelijk bij connect".
// Dus het organogram staat meteen open. De rij voorbeelden met werk die daarna kwam, mocht weer weg ("Deze weg").

function Persoon({ naam }: { naam: string }) {
  const persoon = people.find((p) => p.name === naam);
  if (!persoon) return null;
  const profiel = persoon.linkedin ?? persoon.instagram;
  const binnen = <>
    <img {...klein(persoon.image, "64px", [96, 160], undefined, VERSIE)} alt="" width="64" height="64" loading="lazy" className={persoon.name === "Jelle Ursem" ? "is-jelle" : undefined} />
    <span className="cx-org-tekst">
      <strong translate="no">{persoon.name}</strong>
      <span>{persoon.name === "Ruben Spyckerelle" ? "B2B Appointment Setting" : persoon.role}</span>
    </span>
    <ArrowUpRight className="cx-org-pijl" size={14} aria-hidden="true" />
  </>;
  return <li className="cx-org-persoon">
    {profiel
      ? <a href={profiel} target="_blank" rel="noopener noreferrer">{binnen}</a>
      : <Link to="/team">{binnen}</Link>}
  </li>;
}

// 4 november 2026: de vier eindverantwoordelijken als vierkante portretten, groter dan de rest van het organogram.
function Leider({ naam }: { naam: string }) {
  const persoon = people.find((p) => p.name === naam);
  if (!persoon) return null;
  const profiel = persoon.linkedin ?? persoon.instagram;
  const binnen = <>
    <span className="cx-leider-foto"><img {...klein(persoon.image, "240px", [320, 480], undefined, VERSIE)} alt="" width="240" height="240" loading="lazy" /></span>
    <strong translate="no">{persoon.name}</strong>
    <span>{persoon.role}</span>
  </>;
  return <li className="cx-leider">
    {profiel ? <a href={profiel} target="_blank" rel="noopener noreferrer">{binnen}</a> : <Link to="/team">{binnen}</Link>}
  </li>;
}

// 25 november 2026 (Marinus, bij een schermafdruk van /team): "bij Team gewoon vanaf hier beginnen. Maar verbeter Vind je Expert."
// /team opent nu met dit blok (paginaKop: de kop is dan de h1). Verbeterd: snelfilters per kernonderdeel onder het zoekveld, een
// teller hoeveel experts er gevonden zijn, en de inleiding zonder "ad-" die op een breed scherm midden in het woord afbrak.
// Proef: scripts/proef-team-vind-expert.mjs.
const FILTERS = ["Cybersecurity", "ERP & CRM", "Growth", "Wealth Management"];

export default function ConnectExperts({ paginaKop = false }: { paginaKop?: boolean }) {
  const { t } = useLanguage();
  const [zoek, zetZoek] = useState("");
  const [filter, zetFilter] = useState("");
  const Kop = paginaKop ? "h1" : "h2";
  const groepVan = (naam: string) => expertGroepen.find((g) => g.members.includes(naam))?.name ?? "";
  const q = zoek.trim().toLowerCase();
  const past = (naam: string) => {
    if (!q) return true;
    const p = people.find((x) => x.name === naam);
    return !!p && `${p.name} ${p.role} ${t(groepVan(p.name))}`.toLowerCase().includes(q);
  };
  const top = filter ? [] : DIRECTIE.filter(past);
  const takken = TAKKEN.filter((t) => !filter || t.naam === filter).map((t) => ({ ...t, delen: t.delen.map((d) => ({ ...d, leden: d.leden.filter(past), bedrijven: (d.bedrijven ?? []).filter((b) => !q || b.naam.toLowerCase().includes(q)) })).filter((d) => d.leden.length || d.bedrijven.length) })).filter((t) => t.delen.length);
  const vakken = filter ? [] : VAKGEBIEDEN.map((v) => ({ ...v, leden: v.leden.filter(past) })).filter((v) => v.leden.length);
  const leeg = !top.length && !takken.length && !vakken.length;
  const gevonden = new Set([...top, ...takken.flatMap((t) => t.delen.flatMap((d) => d.leden)), ...vakken.flatMap((v) => v.leden)]).size;
  return <div className="cx-connect">
    <section id="team" className={`sn-cx h-wrap${paginaKop ? " is-pagina" : ""}`} aria-labelledby="team-titel">
      <div className="cx-boven">
        <p className="cx-label">Ons team</p>
        <Kop id="team-titel">Vind je expert<span className="cx-punt">.</span></Kop>
        <p className="cx-team">Echte mensen die je bij naam kent: strategen, developers, designers, specialisten in advertenties en financiële experts.</p>
      </div>
      <p className="cx-zin"><strong>{people.length}</strong> experts in <strong>{expertGroepen.length}</strong> vakgebieden. Zoek, vergelijk en kies zelf.</p>
      <label className="cx-zoek">
        <Search size={18} aria-hidden="true" />
        <input type="search" value={zoek} onChange={(e) => zetZoek(e.target.value)} placeholder="Zoek op naam of vak, bijvoorbeeld Meta Ads" aria-label="Zoek een expert" />
      </label>
      <div className="cx-filters" role="group" aria-label="Filter op kernonderdeel">
        <button type="button" className="cx-filter" aria-pressed={!filter} onClick={() => zetFilter("")}>Alle experts</button>
        {FILTERS.map((f) => <button key={f} type="button" className="cx-filter" aria-pressed={filter === f} onClick={() => zetFilter(filter === f ? "" : f)}><span translate="no">{f}</span></button>)}
        {(q || filter) && !leeg && <p className="cx-aantal" aria-live="polite"><strong>{gevonden}</strong> <span>{gevonden === 1 ? "expert gevonden" : "experts gevonden"}</span></p>}
      </div>
      <div className="cx-org">
        {top.length > 0 && <div className="cx-org-laag">
          <p className="cx-org-kop">Directie</p>
          <ul className="cx-leiders">{top.map((n) => <Leider key={n} naam={n} />)}</ul>
        </div>}
        {top.length > 0 && takken.length > 0 && <span className="cx-org-lijn" aria-hidden="true" />}
        {takken.length > 0 && <div className="cx-org-laag">
          <p className="cx-org-kop">Kernonderdelen</p>
          <div className="cx-takken">
            {takken.map((t) => <div key={t.naam} className={`cx-tak${t.naam === "Growth" ? " is-groot" : ""}${t.naam === "Wealth Management" ? " is-wealth" : ""}`}>
              <p className="cx-tak-naam">{t.naam}</p>
              <div className="cx-tak-delen">
                {t.delen.map((d, i) => <div key={d.kop ?? i} className={`cx-tak-deel${d.kop && t.naam !== "Growth" ? " is-onder" : ""}`}>
                  {d.kop && <p className="cx-org-vaknaam">{d.kop}</p>}
                  <ul>
                    {d.leden.map((n) => <Persoon key={n} naam={n} />)}
                    {d.bedrijven.map((b) => <li key={b.naam} className="cx-org-persoon is-bedrijf">
                      <a href={b.href} target="_blank" rel="noopener noreferrer">
                        <span className="cx-bedrijf-logo"><img src={b.logo} alt="" width="40" height="40" loading="lazy" /></span>
                        <span className="cx-org-tekst"><strong translate="no">{b.naam}</strong><span>Odoo-partner · bouwt SocialNow OS</span></span>
                        <ArrowUpRight className="cx-org-pijl" size={14} aria-hidden="true" />
                      </a>
                    </li>)}
                  </ul>
                </div>)}
              </div>
            </div>)}
          </div>
        </div>}
        {(top.length > 0 || takken.length > 0) && vakken.length > 0 && <span className="cx-org-lijn" aria-hidden="true" />}
        {vakken.length > 0 && <div className="cx-org-laag">
          <p className="cx-org-kop">Vakgebieden</p>
          {/* 7 november 2026 (Marinus): "Graag 1 blok dus", net als Wealth Management. Staat er één vakgebied, dan loopt het
              blok over de volle breedte met de mensen in twee kolommen naast elkaar. */}
          <div className={`cx-org-vakken${vakken.length === 1 ? " is-een" : ""}`}>
            {vakken.map((v) => <div key={v.naam} className="cx-org-vak">
              <p className="cx-org-vaknaam">{v.naam}</p>
              <ul>{v.leden.map((n) => <Persoon key={n} naam={n} />)}</ul>
            </div>)}
          </div>
        </div>}
      </div>
      {leeg && <p className="cx-leeg">Geen expert gevonden. Probeer een ander woord.</p>}
      {/* 20 oktober 2026 (Marinus): "Vulling hier blauw met witte tekst. Verder moet er ook een gedeelte komen met vraag een
          opdracht aan." Twee vakken naast elkaar: opdracht aanvragen en aanmelden als expert, elk met een blauwe knop. */}
      <div className="cx-onder">
        <div className="cx-onder-vak">
          <p>Heb je een opdracht? Vraag hem aan bij Connect.</p>
          <a className="sn-pill sn-btn3d h-button h-button-secondary cx-blauw-knop" href={mailLink(t("Opdracht aanvragen bij Connect"))}>
            <span>Vraag een opdracht aan</span><span className="h-button-icon"><ArrowUpRight size={18} aria-hidden="true" /></span>
          </a>
        </div>
        <div className="cx-onder-vak">
          <p>Ben je expert met een eigen bedrijf? Meld je aan bij Connect.</p>
          <a className="sn-pill sn-btn3d h-button h-button-secondary cx-blauw-knop" href={mailLink(t("Aanmelden als expert bij Connect"))}>
            <span>Meld je aan als expert</span><span className="h-button-icon"><ArrowUpRight size={18} aria-hidden="true" /></span>
          </a>
        </div>
      </div>
    </section>
  </div>;
}

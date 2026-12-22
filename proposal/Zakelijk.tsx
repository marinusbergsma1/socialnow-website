import React, { useId, useState } from "react";
import { Link } from "react-router-dom";
import { people } from "./content";
import { CONTACTEN } from "./contacten";
import { klein } from "./licht";
import { boekingsPlannerUrl } from "./PlanCall";
import { Lijnicoon, type IcoonNaam } from "./Lijnicoon";

// 22 december 2026 (Marinus): de site zakelijker, passend bij de nieuwe LinkedIn-banner, met een duidelijke uitleg van Connect.
// Gedeelde onderdelen voor home, Diensten, Connect en Contact. Opmaak: zakelijk.css. Regels: donker vlak = groen accent,
// licht vlak = blauw accent, vier lettermaten, afstanden uit 4/8/12/16/24/32/48/64/96, geen pijltjes in knoppen of kaarten.

export function Knop({ naar, tweede = false, breed = false, children }: { naar: string; tweede?: boolean; breed?: boolean; children: React.ReactNode }) {
  const klasse = `zk-knop${tweede ? " is-tweede" : ""}${breed ? " is-breed" : ""}`;
  // De planner (/afspraak), ankers en externe adressen staan buiten de app.
  return naar.startsWith("/") && naar !== boekingsPlannerUrl
    ? <Link className={klasse} to={naar}>{children}</Link>
    : <a className={klasse} href={naar}>{children}</a>;
}

export function Kop({ id, titel, tekst, als: Als = "h2" }: { id: string; titel: string; tekst?: string; als?: "h1" | "h2" }) {
  return <header className="zk-kop"><Als id={id}>{titel}</Als>{tekst && <p className="zk-zacht">{tekst}</p>}</header>;
}

export const GESPREKSPARTNERS = CONTACTEN
  .map((c) => ({ ...c, lid: people.find((p) => p.name === c.naam)! }))
  .filter((c) => c.lid);
export const MARINUS = "Marinus Bergsma";

// Vier zichtbare keuzekaarten in plaats van een keuzemenu. Echte radioknoppen, dus de pijltjestoetsen werken vanzelf.
export function GesprekKiezer() {
  const groep = useId();
  const [naam, zetNaam] = useState(MARINUS);
  const direct = naam === MARINUS;
  return <div className="zk-kiezer">
    <fieldset>
      <legend>Met wie wil je praten?</legend>
      <div className="zk-keuzes">
        {GESPREKSPARTNERS.map((c) => <label key={c.naam} className="zk-keuze">
          <input type="radio" name={groep} value={c.naam} checked={naam === c.naam} onChange={() => zetNaam(c.naam)} />
          <img {...klein(c.lid.image, "56px", [96, 160])} width="56" height="56" alt="" loading="lazy" decoding="async" />
          <span><b translate="no">{c.naam}</b><span>{c.lid.role}</span></span>
        </label>)}
      </div>
    </fieldset>
    <div className="zk-rij">
      {direct && <Knop naar={boekingsPlannerUrl}>Plan een gesprek</Knop>}
      <Knop naar={`/contact?wie=${encodeURIComponent(naam)}#bericht`} tweede={direct}>Stuur een bericht</Knop>
    </div>
    <p className="zk-klein zk-zacht" aria-live="polite">{direct ? "30 minuten via Google Meet" : "We stemmen het moment samen af."}</p>
  </div>;
}

export function ContactBlok({ titel = "Vertel ons waar je aan werkt." }: { titel?: string }) {
  return <section className="zk-blok is-navy zk-twee zk-contact" id="contact-team" data-geen-bel aria-labelledby="zk-contact-kop">
    <div className="zk-stapel" id="kennismaken">
      <h2 id="zk-contact-kop">{titel}</h2>
      <p className="zk-zacht">In een gesprek van 30 minuten bespreken we je vraag en de eerste stap. Dat kan online, via Google Meet.</p>
      <address className="zk-gegevens" translate="no">
        <a href="mailto:info@socialnow.nl">info@socialnow.nl</a>
        <a href="tel:+31637404577">06 37 40 45 77</a>
        <span>Amstelstraat 43G, 1017 DA Amsterdam</span>
      </address>
    </div>
    <GesprekKiezer />
  </section>;
}

// 22 december 2026 (Marinus): "ons 5 stappenplan" terug, met bewegende lijniconen. Titels en regels zijn die uit de presentatie
// (BUSINESSPLAN-6-STAPPEN-20261204), gelijk aan STAPPEN in Stappenplan.tsx.
export const WERKWIJZE: { icoon: IcoonNaam; titel: string; tekst: string }[] = [
  { icoon: "basis", titel: "Basis", tekst: "Merk, design, ad creatives en website in één stijl." },
  { icoon: "plan", titel: "Scope en plan op maat", tekst: "Met ons team vastleggen wat we bouwen." },
  { icoon: "realisatie", titel: "Realisatie", tekst: "Alle onderdelen verbonden, met AI in het midden." },
  { icoon: "marketing", titel: "Marketing", tekst: "Advertenties en opvolging die klanten opleveren." },
  { icoon: "opschalen", titel: "Opschalen", tekst: "Meten, leren en opschalen tot winstgevend." },
];
export function Werkwijze() {
  return <section className="zk-blok is-wit" id="aanpak" aria-labelledby="zk-aanpak-kop">
    <Kop id="zk-aanpak-kop" titel="Zo werken we samen." tekst="We beginnen met een gesprek van 30 minuten. Daarna volgen vijf stappen, met één aanspreekpunt en een vaste prijs vooraf." />
    <ol className="zk-vijf">
      {WERKWIJZE.map((s, i) => <li key={s.titel}><Lijnicoon naam={s.icoon} /><div><h3><span className="zk-nr" aria-hidden="true">{i + 1}</span>{s.titel}</h3><p className="zk-zacht">{s.tekst}</p></div></li>)}
    </ol>
  </section>;
}

export const CONNECT_STAPPEN = [
  { titel: "Leg je opdracht vast", kort: "Beschrijf wat je wilt bereiken.", tekst: "Beschrijf wat je wilt bereiken. Budget en datum mogen erbij, maar hoeven niet." },
  { titel: "Vind je specialist", kort: "SocialNow zoekt met je mee.", tekst: "SocialNow zoekt met je mee. Zie je zelf een passend profiel, dan kies je dat." },
  { titel: "Bespreek het voorstel", kort: "Je ziet wat de specialist gaat doen en wat het kost.", tekst: "Je ziet wat de specialist gaat doen en wat het kost. Vragen stel je in hetzelfde gesprek." },
  { titel: "Geef akkoord", kort: "Pas dan staat de afspraak vast.", tekst: "Pas dan staat de afspraak vast. De betaling en de start regel je daarna apart." },
];
export function ConnectStappen({ kort = false }: { kort?: boolean }) {
  return <ol className="zk-lijst">
    {CONNECT_STAPPEN.map((s, i) => <li key={s.titel}><span className="zk-nr" aria-hidden="true">{i + 1}</span><div><h3>{s.titel}</h3><p className="zk-zacht">{kort ? s.kort : s.tekst}</p></div></li>)}
  </ol>;
}

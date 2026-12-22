import React from "react";
import { DIENSTEN } from "./Producten";
import { boekingsPlannerUrl } from "./PlanCall";
import { ContactBlok, Knop, Werkwijze } from "./Zakelijk";

// 22 december 2026 (Marinus): zakelijker. De labels stonden boven de verkeerde inhoud en er stonden pakketprijzen, terwijl alles
// sinds 6 november op aanvraag is. Nu vier vaste vakgebieden, elk met uitleg, wat je krijgt en één knop.
type Soort = (typeof DIENSTEN)[number]["soort"];
const INHOUD: Record<Soort, { ankers: string[]; kop: string; punten: string[]; knop: string; noot?: string }> = {
  "management-operations": {
    ankers: ["prijs-erp-crm", "ai", "prijs-os-titel"],
    kop: "Meer grip op je dagelijkse werk.",
    punten: ["Doorlichting van processen, rollen en knelpunten", "Werkafspraken en een overzicht van de belangrijkste cijfers", "Begeleiding bij invoering, bijvoorbeeld met Odoo, een CRM of een eigen systeem"],
    knop: "Bespreek je bedrijfsvoering",
  },
  websites: {
    ankers: ["development", "branding"],
    kop: "Een website die direct duidelijk is.",
    punten: ["Ontwerp en bouw voor desktop en mobiel", "Huisstijl die op elke plek hetzelfde is", "Contactformulier en een goede basis voor vindbaarheid", "Oplevering met uitleg voor je team"],
    knop: "Bespreek je website",
  },
  groei: {
    ankers: ["prijs-growth", "seo", "advertising", "content"],
    kop: "Van aandacht naar opvolging.",
    punten: ["Een plan met de acties die eerst komen", "Content en advertenties in je eigen stijl", "Aanvragen direct in je klantsysteem"],
    knop: "Bespreek je marketing",
    noot: "Advertentiebudget en betaalde programma's staan apart in het voorstel.",
  },
  cybersecurity: {
    ankers: ["prijs-cybersecurity"],
    kop: "Weet waar je kwetsbaar bent.",
    punten: ["Controle van toegang, koppelingen en back-ups", "Kort rapport met wat eerst moet gebeuren", "Afgesproken verbeteringen doorvoeren en herstel testen", "Periodieke controle, als je dat wilt"],
    knop: "Bespreek je beveiliging",
    noot: "We spreken vooraf af wat we mogen controleren en wijzigen.",
  },
};
const Ankers = ({ ids }: { ids: string[] }) => <>{ids.map((id) => <span className="zk-anker" id={id} key={id} aria-hidden="true" />)}</>;

export default function ServicesPage() {
  return <div className="zk">
    <section className="zk-paginakop is-navy" aria-labelledby="diensten-kop">
      <div className="zk-stapel">
        <h1 id="diensten-kop">Begin waar het nu nodig is.</h1>
        <p className="zk-zacht">Vier vakgebieden, één team en één aanspreekpunt. Je kunt met één onderdeel starten. Wij zorgen dat de rest erop aansluit.</p>
        <div className="zk-rij">
          <Knop naar={boekingsPlannerUrl}>Plan een gesprek</Knop>
          <Knop naar="/projecten" tweede>Bekijk ons werk</Knop>
        </div>
      </div>
    </section>
    {DIENSTEN.map((d, i) => {
      const v = INHOUD[d.soort];
      return <section key={d.soort} id={d.soort} className={`zk-blok zk-twee ${i % 2 ? "is-mist" : "is-wit"}`} aria-labelledby={`${d.soort}-kop`}>
        <div className="zk-stapel">
          <Ankers ids={v.ankers} />
          <p className="zk-klant">{d.titel}</p>
          <h2 id={`${d.soort}-kop`}>{v.kop}</h2>
          <p className="zk-zacht">{d.uitleg}</p>
          <Knop naar={d.contact} tweede breed>{v.knop}</Knop>
        </div>
        <div className="zk-stapel">
          <h3>Wat je krijgt</h3>
          <ul className="zk-vinken" style={{ width: "100%" }}>{v.punten.map((p) => <li key={p}>{p}</li>)}</ul>
          {v.noot && <p className="zk-klein zk-zacht">{v.noot}</p>}
        </div>
      </section>;
    })}
    <section className="zk-blok is-wit zk-twee zk-midden" id="prijzen" aria-labelledby="zk-prijs-kop">
      <Ankers ids={["prijs-maat-titel", "team"]} />
      <h2 id="zk-prijs-kop">Eén voorstel met een vaste prijs.</h2>
      <p className="zk-zacht">Elk bedrijf vraagt iets anders. Daarom werken we zonder standaardpakketten. Na het eerste gesprek krijg je een voorstel waarin staat wat we maken, wie het doet en wat het kost.</p>
    </section>
    <div className="heeft-lijn"><Werkwijze /></div>
    <ContactBlok titel="Waar wil je mee beginnen?" />
  </div>;
}

import React from "react";
import { ConnectStappen, Knop, Kop } from "./Zakelijk";

// /connect, 22 december 2026 (Marinus: "het Connect goed uitlegt"). Vervangt de losse pagina "Coming November 15th".
// Alleen wat Connect nu echt doet: op uitnodiging, SocialNow zoekt mee, nog geen betalingen, geen open marktplaats.
// 26 december 2026 (Marinus): de pagina linkt door naar Connect zelf. Dit is het adres van productie, connect.socialnow.nl bestaat nog niet.
const CONNECT = "https://socialnow-connect-production.socialnow-marinus.workers.dev";
const UITNODIGING = "/contact?onderwerp=connect#bericht";
const VOOR_WIE = [
  { titel: "Voor bedrijven", tekst: "Je zoekt voor een afgebakende opdracht een specialist, bijvoorbeeld voor een website, huisstijl, video of campagne." },
  { titel: "Voor specialisten", tekst: "We nodigen je uit om je vak en je aanbod te laten zien." },
];
const MERKBAAR = [
  { titel: "Je hoeft niet alleen te zoeken", tekst: "Weet je niet wie je nodig hebt, dan denken we mee." },
  { titel: "Je weet waar je ja op zegt", tekst: "Werk en prijs staan in het voorstel voordat je akkoord geeft." },
  { titel: "Je hoeft niets terug te zoeken", tekst: "Opdracht, gesprek en voorstel staan bij elkaar." },
];
const VRAGEN = [
  { vraag: "Kan iedereen zich aanmelden?", antwoord: "Nee. Connect is op uitnodiging. Vertel ons kort wat je zoekt of wat je vak is, dan bespreken we of Connect past." },
  { vraag: "Kies ik zelf met wie ik werk?", antwoord: "Jij beslist. Het netwerk is nog in opbouw, dus we zoeken met je mee en stellen iemand voor. Zie je zelf een passend profiel in Connect, dan kun je dat kiezen." },
  { vraag: "Kan ik via Connect betalen?", antwoord: "Nee. Connect verwerkt geen betalingen. Over de betaling maak je aparte afspraken voordat het werk begint." },
  { vraag: "Wie kan mijn opdracht zien?", antwoord: "Je opdracht is niet openbaar. Je eigen team in Connect, de gekozen specialist en de beheerders van SocialNow kunnen hem zien." },
];

export default function ConnectPagina() {
  return <div className="zk">
    <section className="zk-paginakop is-navy" aria-labelledby="zk-cp-kop">
      <div className="zk-stapel">
        <img className="zk-connect-logo" src="/images/home-header/socialnow-connect-2026-op-donker.webp" alt="SocialNow Connect" width="1000" height="109" />
        <h1 id="zk-cp-kop">De juiste specialisten voor je projecten.</h1>
        <p className="zk-zacht">SocialNow Connect is een besloten online omgeving waarin je een opdracht vastlegt, samen met ons de juiste specialist vindt en alle afspraken op één plek houdt.</p>
        <div className="zk-rij">
          <Knop naar={CONNECT}>Open Connect</Knop>
          <Knop naar={UITNODIGING} tweede>Vraag een uitnodiging aan</Knop>
        </div>
      </div>
    </section>
    <section className="zk-blok is-wit zk-twee" aria-labelledby="zk-cp-hoe">
      <div className="zk-stapel zk-plak"><h2 id="zk-cp-hoe">Van opdracht naar akkoord in vier stappen.</h2><p className="zk-zacht">Je weet bij elke stap wat er gebeurt en wie er aan zet is.</p></div>
      <ConnectStappen />
    </section>
    <section className="zk-blok is-mist" aria-labelledby="zk-cp-wie">
      <Kop id="zk-cp-wie" titel="Voor wie Connect is." />
      <div className="zk-helft">{VOOR_WIE.map((w) => <div key={w.titel} className="zk-kaart"><h3>{w.titel}</h3><p className="zk-zacht">{w.tekst}</p></div>)}</div>
    </section>
    <section className="zk-blok is-wit" aria-labelledby="zk-cp-merk">
      <Kop id="zk-cp-merk" titel="Wat je ervan merkt." />
      <div className="zk-drie zk-stappen">{MERKBAAR.map((m) => <div key={m.titel}><h3>{m.titel}</h3><p className="zk-zacht">{m.tekst}</p></div>)}</div>
    </section>
    <section className="zk-blok is-mist zk-twee" aria-labelledby="zk-cp-verschil">
      <h2 id="zk-cp-verschil">Het systeem is voor elke dag. Connect is voor een opdracht.</h2>
      <p className="zk-zacht">In het SocialNow-systeem werkt je eigen team met klanten, content en cijfers. In Connect werk je met een specialist aan een opdracht. Het zijn twee aparte omgevingen. Je kunt Connect gebruiken zonder het systeem.</p>
    </section>
    <section className="zk-blok is-wit" aria-labelledby="zk-cp-vragen">
      <Kop id="zk-cp-vragen" titel="Veelgestelde vragen." />
      <dl className="zk-helft zk-vragen">{VRAGEN.map((v) => <div key={v.vraag}><dt>{v.vraag}</dt><dd className="zk-zacht">{v.antwoord}</dd></div>)}</dl>
    </section>
    <section className="zk-blok is-navy zk-twee zk-midden" data-geen-bel aria-labelledby="zk-cp-slot">
      <div className="zk-stapel">
        <h2 id="zk-cp-slot">Heb je een opdracht in gedachten?</h2>
        <p className="zk-zacht">Vertel ons wat je wilt bereiken. We bespreken of Connect past en wie je kan helpen.</p>
      </div>
      <div className="zk-rij">
        <Knop naar={UITNODIGING}>Vraag een uitnodiging aan</Knop>
        <Knop naar="/contact?onderwerp=specialist#bericht" tweede>Stel je voor als specialist</Knop>
      </div>
    </section>
  </div>;
}

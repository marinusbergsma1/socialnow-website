import React from "react";
import { Link } from "react-router-dom";
import { DIENSTEN } from "./Producten";
import { REVIEWS_URL } from "./os-entry";
import { CaseFilm } from "./CaseFilm";
import { Lijnicoon } from "./Lijnicoon";
import ethuxLogo from "./ethux.svg";
import { ConnectStappen, ContactBlok, Knop, Kop, Werkwijze } from "./Zakelijk";

// 22 december 2026 (Marinus): zakelijke homepage. Volgorde: klanten, vier vakgebieden, Connect, werk, vijf stappen, lokale en veilige AI,
// softwarepartners, livecommunicatie, reviews, contact. Laadt via later() in pages.tsx, dus niet in het eerste script. Opmaak: zakelijk.css.

// Optisch even groot: brede woordmerken lager, vierkante merken hoger.
const MERKEN = [
  { naam: "AZ", src: "/images/merken/AZ-LOGO-KLEUR.svg", w: 235, h: 115, hoog: 28 },
  { naam: "Supperclub", src: "/images/merken/SUPPERCLUB-LOGO.webp", w: 109, h: 120, hoog: 38 },
  { naam: "Crafture", src: "/images/merken/CRAFTURE-LOGO.svg", w: 527, h: 707, hoog: 50 },
  { naam: "Universal", src: "/images/merken/UNIVERSAL-LOGO-WIT.svg", w: 128, h: 79, hoog: 37 },
  { naam: "Warner Bros.", src: "/images/merken/WARNER-BROS-KLEUR.svg", w: 57, h: 80, hoog: 31 },
  { naam: "MOJO", src: "/images/merken/MOJO-LOGO.webp", w: 441, h: 120, hoog: 19 },
  { naam: "IMAX", src: "/images/merken/IMAX-LOGO-WIT.svg", w: 151, h: 33, hoog: 17 },
  { naam: "Marvel", src: "/images/merken/MARVEL-LOGO.svg", w: 1000, h: 402, hoog: 20 },
];
function Klanten() {
  return <section className="zk-klanten" aria-labelledby="zk-klanten-kop">
    <p className="zk-klein" id="zk-klanten-kop">Merken waarvoor we werk maakten</p>
    <ul>{MERKEN.map((m) => <li key={m.naam}><img src={m.src} alt={m.naam} translate="no" width={Math.round(m.w * m.hoog / m.h)} height={m.hoog} style={{ height: m.hoog }} loading="lazy" decoding="async" /></li>)}</ul>
  </section>;
}

function Vakgebieden() {
  return <section className="zk-blok is-wit" id="diensten" aria-labelledby="zk-diensten-kop">
    <Kop id="zk-diensten-kop" titel="Vier vakgebieden. Eén team." tekst="Begin waar het nu nodig is. Wij zorgen dat de rest erop aansluit." />
    <div className="zk-vier zk-gebieden">
      {DIENSTEN.map((d) => <Link key={d.soort} className="zk-kaart" to={d.naar}><h3>{d.titel}</h3><p className="zk-zacht">{d.uitleg}</p></Link>)}
    </div>
    <div className="zk-onder">
      <p className="zk-zacht">Wil je naast je bedrijf een nieuw bedrijf starten? Dan bouwen we merk, website, advertenties en systeem vanaf het begin.</p>
      <Knop naar="/diensten" tweede>Bekijk onze diensten</Knop>
    </div>
  </section>;
}

type Case = { klant: string; naam: string; naar: string; label: string; kop: string; tekst: string; cijfer?: [string, string]; beelden?: string[]; stappen?: { titel: string; tekst: string }[] };
// 22 december 2026 (Marinus): "Growth Projects en dan AZ en die Universal en dan Software en ERP Projects en dan VDZ met 100.000 omzet,
// kWh en dan ELT LIVE". The Flash is van Warner Bros. en No Hard Feelings van Sony: daarom staan die apart genoemd.
const GROWTH: Case[] = [
  { klant: "AZ", naam: "az", beelden: ["az-champions-league", "az-speler", "az-25k", "az-bedankt"], naar: "/project/az-alkmaar-socials", label: "Campagnebeelden voor AZ", kop: "De energie van AZ", tekst: "Social artworks, spelersvisuals en campagnebeelden voor AZ. Ontworpen voor de momenten waarop de club en haar supporters samenkomen.",
    stappen: [{ titel: "Champions League", tekst: "Campagnebeeld voor Europese avonden." }, { titel: "Spelers", tekst: "Een eigen beeld voor elk spelersmoment." }, { titel: "Supporters", tekst: "Een post voor de mijlpaal van 25.000 volgers." }] },
  { klant: "Universal", naam: "universal", beelden: ["fast-x", "the-flash", "oppenheimer", "no-hard-feelings"], naar: "/project/universal-sony-banners", label: "Filmposters van Fast X, The Flash, Oppenheimer en No Hard Feelings", kop: "Filmcampagnes van social tot groot formaat", tekst: "Via Crafture maakten we campagnebeelden voor filmreleases van Universal en andere studio’s.",
    stappen: [{ titel: "Groot formaat", tekst: "Een perswand voor Fast X." }, { titel: "Digitale schermen", tekst: "Staand campagnebeeld voor Oppenheimer." }, { titel: "Andere studio’s", tekst: "The Flash voor Warner Bros. en No Hard Feelings voor Sony Pictures." }] },
];
// Later op 22 december (Marinus): bij VDZ, kWh en ELT "gewoon de website zien als hoogwaardige schermopname loop", dus zonder stappen.
const SOFTWARE: Case[] = [
  { klant: "VDZ Brigade", naam: "vdz-brigade", naar: "/project/vdz-brigade-website", label: "Schermopname van de website van VDZ Brigade", kop: "Van nul online zichtbaarheid naar omzet", cijfer: ["€ 100.000", "omzet voor VDZ"], tekst: "Voor VDZ Brigade maakten we de huisstijl, animatie, fotografie, website en een eigen systeem.", },
  { klant: "kWh Garant", naam: "kwh-garant", naar: "/project/kwh-garant-website", label: "Schermopname van de website van kWh Garant", kop: "Van advertentie naar opvolging in Odoo", cijfer: ["100", "leads in één week"], tekst: "Voor deze leverancier van thuisbatterijen maakten we de huisstijl, de website en de advertenties. Aanvragen komen binnen in Odoo, het ERP-systeem waarin het team klanten en verkoop bijhoudt.", },
  { klant: "ELT Live", naam: "elt-live", naar: "", label: "Schermopname van de website van ELT Live", kop: "Een merk voor livecommunicatie", tekst: "Voor dit bureau voor livecommunicatie ontwierpen we een nieuwe huisstijl, een website en advertenties.", },
];
// 22 december 2026 (Marinus, met beeld): AZ en de films "op deze manier": één breed beeld met drie staande beelden eronder.
function Posters({ w }: { w: Case }) {
  return <div className="zk-posters" role="img" aria-label={w.label}>
    {w.beelden!.map((b, i) => <img key={b} src={`/images/cases/groei/${b}.webp`} alt="" width={i ? 480 : 1280} height={i ? (w.naam === "az" ? 600 : 872) : 700} loading="lazy" decoding="async" fetchPriority="low" />)}
  </div>;
}
function WerkCase({ w }: { w: Case }) {
  return <article className="zk-case">
    {w.beelden ? <Posters w={w} /> : <CaseFilm naam={w.naam} label={w.label} />}
    <div>
      <p className="zk-klant" translate="no">{w.klant}</p>
      <h3>{w.kop}</h3>
      {w.cijfer && <p className="zk-cijfer"><b>{w.cijfer[0]}</b> <span>{w.cijfer[1]}</span></p>}
      <p className="zk-zacht">{w.tekst}</p>
      {w.stappen && <ul className="zk-werkstappen">{w.stappen.map((x) => <li key={x.titel}><b>{x.titel}</b><span className="zk-zacht">{x.tekst}</span></li>)}</ul>}
      {w.naar && <Link className="zk-link" to={w.naar}>Bekijk deze opdracht</Link>}
    </div>
  </article>;
}
function Werk() {
  return <>
    <section className="zk-blok is-navy" id="in-de-praktijk" aria-labelledby="zk-growth-kop">
      <Kop id="zk-growth-kop" titel="Growth Projects." tekst="Campagnes en beeld waarmee merken hun publiek bereiken." />
      {/* 23 december 2026 (Marinus): "Deze 2 mogen wel naast elkaar." Beeld boven, tekst eronder. */}
      <div className="zk-paar">{GROWTH.map((w) => <WerkCase key={w.klant} w={w} />)}</div>
    </section>
    <section className="zk-blok is-mist" id="software" aria-labelledby="zk-software-kop">
      <Kop id="zk-software-kop" titel="Software en ERP Projects." tekst="Website, advertenties en ERP op elkaar aangesloten. Met Odoo of een eigen systeem." />
      {SOFTWARE.map((w) => <WerkCase key={w.klant} w={w} />)}
      <div className="zk-onder">
        <p className="zk-zacht">VASTIQ en ander werk vind je bij onze projecten.</p>
        <Knop naar="/projecten" tweede>Bekijk alle projecten</Knop>
      </div>
    </section>
  </>;
}

// 22 december 2026 (Marinus): "De logo's van die merken moeten hier en juist graag benoemen dat dit onze software partners zijn".
// Logo's zoals op hun eigen site. Attesso heeft alleen het woordmerk ~/attesso in Geist Mono (partner-colors.css).
const PARTNERS = [
  { naam: "ETHUX", href: "https://www.ethux.net/", rol: "Open AI-modellen in eigen beheer", logo: <><img src={ethuxLogo} alt="" width="40" height="40" /><b>ETHUX</b></> },
  { naam: "Attesso", href: "https://www.attesso.com/", rol: "AI die betaalt binnen jouw grenzen", logo: <code>~/attesso</code> },
  { naam: "SignalFlow", href: "https://signalflow-systems.com/", rol: "Aanvragen opvolgen in één systeem", logo: <img src="/images/merken/signalflow.webp" alt="" width="86" height="64" loading="lazy" decoding="async" /> },
  { naam: "Komen Consultancy", href: "https://www.komenconsultancy.com/", rol: "Financiën, data en Odoo", logo: <img src="/images/merken/komen-operation-systems-licht.webp" alt="" width="240" height="39" loading="lazy" decoding="async" /> },
];
function Team() {
  return <section className="zk-blok is-wit zk-twee zk-midden" id="ons-team" aria-labelledby="zk-team-kop">
    <div className="zk-stapel">
      <h2 id="zk-team-kop">Onze softwarepartners.</h2>
      <p className="zk-zacht">Vier gespecialiseerde bedrijven werken met ons mee aan AI, betalingen, opvolging en data. Jij houdt één aanspreekpunt bij SocialNow.</p>
      <Knop naar="/team" tweede breed>Ontmoet het team</Knop>
    </div>
    <ul className="zk-partners">
      {PARTNERS.map((p) => <li key={p.naam}><a href={p.href} target="_blank" rel="noopener noreferrer"><span className="zk-partnerlogo" translate="no" aria-hidden="true">{p.logo}</span><span className="zk-alleen-lezer" translate="no">{p.naam}</span><span className="zk-klein zk-zacht">{p.rol}</span></a></li>)}
    </ul>
  </section>;
}

// 23 december 2026 (Marinus): "Waar staat SocialNow Connect op dit moment?" en "Connect als onderdeel van de website is misschien wel
// verstandig". Stond onder alle projecten; nu direct onder de vier vakgebieden, op licht met het logo voor wit.
function Connect() {
  return <section className="zk-blok is-mist zk-twee zk-connect" id="connect" aria-labelledby="zk-connect-kop">
    <div className="zk-stapel">
      <img className="zk-connect-logo" src="/images/home-header/socialnow-connect-op-wit.webp" alt="SocialNow Connect" width="1000" height="125" loading="lazy" decoding="async" />
      <h2 id="zk-connect-kop">De juiste specialist voor je opdracht.</h2>
      <p className="zk-zacht">Heb je voor een opdracht een specialist nodig? In Connect leg je je vraag vast, vinden we samen de juiste persoon en staan alle afspraken bij elkaar. Connect is op uitnodiging.</p>
      <Knop naar="/connect" breed>Lees hoe Connect werkt</Knop>
    </div>
    <ConnectStappen kort />
    <div className="zk-verschil">
      <div><h3>Het systeem is voor elke dag</h3><p className="zk-zacht">Je eigen team werkt er met klanten, content en cijfers.</p></div>
      <div><h3>Connect is voor een opdracht</h3><p className="zk-zacht">Je werkt er met een specialist. Dat kan ook zonder het systeem.</p></div>
    </div>
  </section>;
}

function Live() {
  return <section className="zk-blok is-mist zk-twee zk-midden" id="livecommunicatie" aria-labelledby="zk-live-kop">
    <div className="zk-stapel">
      <h2 id="zk-live-kop">Digitaal werk voor livecommunicatie.</h2>
      <p className="zk-zacht">Een evenement begint vóór de dag zelf en werkt daarna door. SocialNow verzorgt het digitale deel: website, marketing, AI en data. Voor ELT Live ontwierpen we een nieuwe huisstijl en een website in vier talen. Voor Light Art Collection maakten we internationale presentaties en beelden van lichtkunst op locatie.</p>
      <Knop naar="/contact?onderwerp=live#bericht" tweede breed>Bespreek je evenement</Knop>
    </div>
    <img className="zk-beeld" src="/images/Light-Art-Collection.webp" alt="Lichtkunst van Light Art Collection op locatie" width="1920" height="1170" loading="lazy" decoding="async" />
  </section>;
}

// 22 december 2026 (Marinus): "focussen op het stukje lokale en veilige AI dat zie ik nog niet zo goed terug". Alleen beloftes die in
// veiligheid-beloftes.ts en de kerntekst van 3 december staan: "waar het kan" hoort er altijd bij.
// 23 december 2026 (Marinus over de vier iconen): "Hier ben ik nog geen fan van." Nu één voorbeeld in drie beelden: AI leest in je eigen
// omgeving, jij keurt het voorstel goed, en het staat in het logboek. De beelden zijn een voorbeeld; de tekst eronder is de belofte.
const LOG = [["10:02", "Voorstel gemaakt"], ["10:05", "Goedgekeurd door jou"], ["10:05", "Agenda bijgewerkt"]];
function Veiligheid() {
  return <section className="zk-blok is-navy" id="veiligheid" aria-labelledby="zk-veilig-kop">
    <Kop id="zk-veilig-kop" titel="Lokale en veilige AI." tekst="AI werkt met je klanten, cijfers en afspraken. Daarom kijken we per onderdeel wat lokaal kan draaien, en bepaal jij wat AI mag zien en doen." />
    <ul className="zk-drie zk-veilig">
      <li>
        <div className="zk-vb is-omgeving zk-klein" aria-hidden="true">
          <b>Jouw omgeving</b>
          <div className="zk-vb-stroom">
            <div className="zk-vb-bronnen"><span>Klanten</span><span>Cijfers</span><span>Afspraken</span></div>
            <svg viewBox="0 0 64 136" preserveAspectRatio="none" focusable="false"><path d="M0 20 C40 20 24 68 64 68" /><path d="M0 68 H64" /><path d="M0 116 C40 116 24 68 64 68" /></svg>
            <span className="zk-vb-ai">Lokale AI</span>
          </div>
        </div>
        <h3>Lokaal waar het kan</h3>
        <p className="zk-zacht">Draait AI lokaal, dan blijven je gegevens in je eigen omgeving.</p>
      </li>
      <li>
        <div className="zk-vb is-voorstel zk-klein" aria-hidden="true">
          <span className="zk-zacht">Voorstel van AI</span>
          <b className="zk-vb-groot">Afspraak verzetten naar 14:00</b>
          <div className="zk-vb-stand"><span className="is-wacht">Wacht op jouw akkoord</span><span className="is-goed"><svg viewBox="0 0 16 16" width="16" height="16" focusable="false"><path d="M3 8.5 L6.5 12 L13 4.5" /></svg>Goedgekeurd</span></div>
        </div>
        <h3>Jij geeft akkoord</h3>
        <p className="zk-zacht">Het systeem wijzigt pas iets in je andere software nadat jij het voorstel goedkeurt.</p>
      </li>
      <li>
        <div className="zk-vb is-log zk-klein" aria-hidden="true">
          <b>Logboek</b>
          <div className="zk-vb-log">{LOG.map(([tijd, wat]) => <div key={wat}><i /><span className="zk-zacht">{tijd}</span><span>{wat}</span></div>)}</div>
        </div>
        <h3>Elke actie in een logboek</h3>
        <p className="zk-zacht">Je kunt nalezen wat er is gedaan. Gaat er iets mis met je gegevens, dan melden we dat binnen 24 uur.</p>
      </li>
    </ul>
    <div className="zk-onder">
      <p className="zk-zacht">Toegangssleutels zijn versleuteld en gaan nooit mee in een vraag aan AI.</p>
      <Knop naar="/veiligheid">Lees hoe we je gegevens beschermen</Knop>
    </div>
  </section>;
}

const REVIEWS = [
  { naam: "Ellen Sluijs", bedrijf: "kWh Garant", beeld: "/images/Ellen-Sluijs.webp", tekst: "Wij zijn heel erg blij met Marinus. Denkt goed mee en levert op tijd. Topper!" },
  { naam: "Hussein Awqati", bedrijf: "Divine Machines", beeld: "/images/Hussein.webp", tekst: "Erg tevreden met de ervaring en kennis van de team van socialnow. Via via zijn wij in contact gekomen en sindsdien is socialnow de designer van Divine Machines. Ga zo door!" },
  { naam: "Albert Deltour", bedrijf: "Partner ELT Live", beeld: "/images/klein/Albert-Deltour-160.webp", tekst: "Van ambitieuze en talentvolle stagiair tot een betrouwbare partner. Zo zou ik Marinus omschrijven." },
];
function Reviews() {
  return <section className="zk-blok is-wit" id="ervaring" aria-labelledby="zk-reviews-kop">
    <Kop id="zk-reviews-kop" titel="Wat klanten zeggen." />
    <div className="zk-drie">
      {REVIEWS.map((r) => <figure key={r.naam} className="zk-kaart zk-review">
        <blockquote>{r.tekst}</blockquote>
        <figcaption className="zk-klein"><img src={r.beeld} alt="" width="48" height="48" loading="lazy" decoding="async" /><span><b translate="no">{r.naam}</b><span className="zk-zacht">{r.bedrijf}</span></span></figcaption>
      </figure>)}
    </div>
    <p className="zk-na"><a className="zk-link" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer">Lees de reviews op Google</a></p>
  </section>;
}

export default function NieuweHomeOnder() {
  return <>
    <Klanten />
    <Vakgebieden />
    <Connect />
    <Werk />
    <Werkwijze />
    <Veiligheid />
    <Team />
    <Live />
    <Reviews />
    <ContactBlok />
  </>;
}

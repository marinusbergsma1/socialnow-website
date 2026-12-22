import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { klein } from "./licht";
import { appLink } from "./aanvragen";
import { boekingsPlannerUrl } from "./PlanCall";
import { useLanguage } from "./i18n/context";
import { GESPREKSPARTNERS, Knop, Kop, MARINUS, Werkwijze } from "./Zakelijk";

// /contact, 22 december 2026: het formulier verstuurt nu echt (api/contact.js) in plaats van een concept in het mailprogramma van
// de bezoeker te openen. Lukt het niet, dan blijft de tekst staan en verschijnt het mailadres als uitweg. Menu, Diensten en Connect
// openen deze pagina met ?onderwerp=<soort>; de keuzekaarten op home met ?wie=<naam>.
const ONDERWERPEN = [
  { soort: "management-operations", titel: "AI en bedrijfsvoering", regel: "Processen, systemen en Odoo", wie: "Michelle Yang", hint: "Welke processen lopen vast en welke systemen gebruik je nu?" },
  { soort: "finance", titel: "Cijfers en rapportage", regel: "Boekhouding en data", wie: "Steef Komen", hint: "Welke cijfers mis je nu om goed te kunnen sturen?" },
  { soort: "os", titel: "Eigen systeem", regel: "Gebouwd rond je bedrijf", wie: "Steef Komen", hint: "Met hoeveel mensen werk je en welke programma's wil je vervangen?" },
  { soort: "websites", titel: "Merk en website", regel: "Huisstijl, ontwerp en bouw", wie: MARINUS, hint: "Wat is je huidige website en wat moet de nieuwe opleveren?" },
  { soort: "groei", titel: "Marketing en groei", regel: "Content en advertenties", wie: MARINUS, hint: "Wat wil je de komende 90 dagen bereiken?" },
  { soort: "cybersecurity", titel: "Cybersecurity", regel: "Toegang en back-ups", wie: MARINUS, hint: "Welk domein of welke omgeving zullen we bekijken?" },
  { soort: "connect", titel: "Uitnodiging voor Connect", regel: "Een specialist zoeken", wie: MARINUS, hint: "Wat wil je bereiken en wanneer moet het klaar zijn?" },
  { soort: "specialist", titel: "Specialist in Connect", regel: "Stel jezelf voor", wie: MARINUS, hint: "Wat is je vak en waar kunnen we je werk zien?" },
  { soort: "live", titel: "Livecommunicatie", regel: "Evenementen en merken", wie: MARINUS, hint: "Wat voor evenement is het en wanneer vindt het plaats?" },
  { soort: "belgie", titel: "Odoo in België", regel: "Trajecten en partners", wie: "Ben Sterckx", hint: "Gebruik je al Odoo en waar wil je naartoe?" },
  { soort: "anders", titel: "Iets anders", regel: "Pers of een andere vraag", wie: MARINUS, hint: "Vertel kort waar je vraag over gaat." },
];
type Stand = "rust" | "bezig" | "gelukt" | "mislukt";
type Fouten = Partial<Record<"naam" | "email" | "bericht", string>>;

function Veld({ naam, label, fout, kinderen }: { naam: string; label: string; fout?: string; kinderen: (a: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string }) => React.ReactNode }) {
  const id = `zk-veld-${naam}`;
  return <div className="zk-veld">
    <label htmlFor={id}>{label}</label>
    {kinderen({ id, name: naam, ...(fout ? { "aria-invalid": true as const, "aria-describedby": `${id}-fout` } : {}) })}
    {fout && <p className="zk-fout" id={`${id}-fout`}>{fout}</p>}
  </div>;
}

export default function ContactNieuw() {
  const { language } = useLanguage();
  const [params] = useSearchParams();
  const gevraagd = params.get("onderwerp") || "";
  const bekend = ONDERWERPEN.some((o) => o.soort === gevraagd);
  const wieGevraagd = GESPREKSPARTNERS.find((g) => g.naam === params.get("wie"))?.naam;
  // Oude links (?onderwerp=Custom OS, een agentnaam) komen bij het eigen systeem uit, met hun tekst erbij.
  const [soort, zetSoort] = useState(bekend ? gevraagd : gevraagd ? "os" : wieGevraagd ? "anders" : "management-operations");
  const [vasteWie, zetVasteWie] = useState(wieGevraagd);
  const [stand, zetStand] = useState<Stand>("rust");
  const [fouten, zetFouten] = useState<Fouten>({});
  const [mailLink, zetMailLink] = useState("");
  const melding = useRef<HTMLDivElement>(null);
  const onderwerp = ONDERWERPEN.find((o) => o.soort === soort)!;
  const wie = GESPREKSPARTNERS.find((g) => g.naam === (vasteWie ?? onderwerp.wie))!;
  useEffect(() => { if (stand === "gelukt" || stand === "mislukt") melding.current?.focus(); }, [stand]);

  const verstuur = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (stand === "bezig") return;
    const formulier = e.currentTarget;
    const d = Object.fromEntries(new FormData(formulier)) as Record<string, string>;
    const nieuw: Fouten = {};
    if (!d.naam.trim()) nieuw.naam = "Vul je naam in.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) nieuw.email = "Vul een geldig e-mailadres in.";
    if (!d.bericht.trim()) nieuw.bericht = "Vertel kort waar je aan werkt.";
    zetFouten(nieuw);
    const eerste = Object.keys(nieuw)[0];
    if (eerste) { (formulier.elements.namedItem(eerste) as HTMLElement).focus(); return; }
    // Vangnet als versturen niet lukt: hetzelfde bericht, klaar in het mailprogramma van de bezoeker.
    const inhoud = [d.bericht.trim(), "", d.naam.trim(), d.bedrijf.trim(), d.email.trim(), d.telefoon.trim()].filter((w, i) => w || i === 1).join("\n");
    const link = `mailto:${wie.mail}?subject=${encodeURIComponent(`SocialNow: ${d.bedrijf.trim() || d.naam.trim()}`)}&body=${encodeURIComponent(inhoud.slice(0, 1500))}`;
    zetMailLink(link);
    const mislukt = () => { zetStand("mislukt"); window.location.href = link; };
    zetStand("bezig");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, onderwerp: onderwerp.soort, extra: bekend ? "" : gevraagd, wie: wie.naam, taal: language }) });
      const uit = await r.json();
      if (r.ok && uit.ok) zetStand("gelukt"); else mislukt();
    } catch { mislukt(); }
  };

  return <div className="zk">
    <section className="zk-paginakop is-navy" aria-labelledby="zk-ct-kop">
      <div className="zk-stapel">
        <h1 id="zk-ct-kop">Vertel ons waar je aan werkt.</h1>
        <p className="zk-zacht">Plan een gesprek van 30 minuten of stuur een bericht. Je komt direct bij de juiste persoon uit ons team.</p>
        <div className="zk-rij">
          <Knop naar={boekingsPlannerUrl}>Plan een gesprek</Knop>
          <Knop naar="#bericht" tweede>Stuur een bericht</Knop>
        </div>
      </div>
    </section>

    <section className="zk-blok is-wit zk-twee zk-formulier" id="bericht" data-geen-bel aria-labelledby="zk-ct-form">
      <fieldset>
        <h2 id="zk-ct-form">Waar gaat je vraag over?</h2>
        <div className="zk-keuzes zk-onderwerpen" role="radiogroup" aria-labelledby="zk-ct-form" style={{ marginTop: 32 }}>
          {ONDERWERPEN.map((o) => <label key={o.soort} className="zk-keuze">
            <input type="radio" name="zk-onderwerp" value={o.soort} checked={o.soort === soort} onChange={() => { zetSoort(o.soort); zetVasteWie(undefined); }} />
            <span><b>{o.titel}</b><span>{o.regel}</span></span>
          </label>)}
        </div>
      </fieldset>

      <div className="zk-stapel">
        <div className="zk-persoon" aria-live="polite">
          <img {...klein(wie.lid.image, "72px", [96, 160])} width="72" height="72" alt="" />
          <div><b translate="no">{wie.naam}</b><p className="zk-klein zk-zacht">{wie.lid.role}</p></div>
        </div>
        {stand === "gelukt"
          ? <div className="zk-melding" role="status" tabIndex={-1} ref={melding}><h3>Je bericht is verstuurd.</h3><p>We reageren per e-mail.</p></div>
          : <form className="zk-form" style={{ width: "100%" }} onSubmit={verstuur} noValidate>
            <div className="zk-helft">
              <Veld naam="naam" label="Naam" fout={fouten.naam} kinderen={(a) => <input {...a} required autoComplete="name" maxLength={100} />} />
              <Veld naam="bedrijf" label="Bedrijf (mag leeg blijven)" kinderen={(a) => <input {...a} autoComplete="organization" maxLength={150} />} />
              <Veld naam="email" label="E-mail" fout={fouten.email} kinderen={(a) => <input {...a} type="email" inputMode="email" required autoComplete="email" maxLength={200} />} />
              <Veld naam="telefoon" label="Telefoon (mag leeg blijven)" kinderen={(a) => <input {...a} type="tel" autoComplete="tel" maxLength={40} />} />
            </div>
            <Veld naam="bericht" label="Waar werk je aan?" fout={fouten.bericht} kinderen={(a) => <textarea {...a} required maxLength={3000} placeholder={onderwerp.hint} />} />
            <input className="zk-honing" name="website2" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            {stand === "mislukt" && <div className="zk-melding is-fout" role="alert" tabIndex={-1} ref={melding}>
              <h3>Je bericht is niet verstuurd.</h3>
              <p>Je tekst staat er nog. Mail hem in één keer door, of probeer het opnieuw.</p>
              <p><a className="zk-knop" href={mailLink}>Mail dit bericht</a></p>
            </div>}
            <div className="zk-rij"><button className="zk-knop" type="submit" aria-busy={stand === "bezig"} style={{ minWidth: 208 }}>{stand === "bezig" ? "Versturen" : "Verstuur bericht"}</button></div>
            <p className="zk-klein zk-zacht"><span>We gebruiken je gegevens alleen om te reageren.</span> <Link to="/privacy">Privacybeleid</Link></p>
          </form>}
      </div>
    </section>

    <section className="zk-blok is-mist" aria-labelledby="zk-ct-team">
      <Kop id="zk-ct-team" titel="Direct contact." tekst="Je spreekt met de mensen die het werk doen." />
      <ul className="zk-vier">
        {GESPREKSPARTNERS.map((g) => <li key={g.naam} className="zk-kaart">
          <div className="zk-persoon"><img {...klein(g.lid.image, "72px", [96, 160])} width="72" height="72" alt="" loading="lazy" /></div>
          <div><h3 translate="no">{g.naam}</h3><p className="zk-klein zk-zacht">{g.lid.role}</p></div>
          <div className="zk-gegevens zk-klein"><a href={`mailto:${g.mail}`} translate="no">{g.mail}</a>{g.tel && <a href={`tel:${g.tel}`} translate="no">{g.telTekst}</a>}</div>
        </li>)}
      </ul>
      <div className="zk-onder">
        <p className="zk-zacht zk-adres" translate="no"><span>SocialNow, Amstelstraat 43G,</span> <span>1017 DA Amsterdam</span></p>
        <Knop naar={appLink()} tweede>Stuur een WhatsApp</Knop>
      </div>
    </section>
    <Werkwijze />
  </div>;
}

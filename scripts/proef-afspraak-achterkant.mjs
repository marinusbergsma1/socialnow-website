#!/usr/bin/env node
// Proef (3 dec 2026, Marinus: afspraakpagina "veel te traag", en hij wil zien hoe een boeker binnenkwam).
// Gemeten op live (Vercel, 18 nov t/m 3 dec): GET tijden die de functie bereiken mediaan 1,7 s, boeken en vers
// ophalen (POST) mediaan 2,1 s met dagen tot 3,5 s, waarvan de melding aan sales.socialnow.nl alleen al 2,8 s.
// Eisen: tijden uit een gedeelde tussenopslag (Vercel Runtime Cache) die koude starts overleeft, één aanvraag
// tegelijk naar Google, na een boeking direct vervallen, boeken antwoordt zonder op de melding te wachten,
// herkomst (verwijzer, utm, bron, landingspagina) opgeschoond en leesbaar mee in de melding.
// Rood op main 26aa90a, groen met de wijziging. Gebruik: node scripts/proef-afspraak-achterkant.mjs
import { readFileSync } from "node:fs";

const fouten = [];
const eis = (ok, tekst) => { console.log(`${ok ? "GROEN" : "ROOD "}  ${tekst}`); if (!ok) fouten.push(tekst); };
const wacht = (ms) => new Promise((r) => setTimeout(r, ms));

const module = await import("../api/afspraak.js");
const handler = module.default;
const opslag = module.__opslag;           // testhaak: { wis(), wachtOpAchtergrond(), vercel }
const tijden = [{ start: "2026-12-08T10:30:00.000Z", end: "2026-12-08T11:00:00.000Z", token: "t" }];
const geboekt = { status: "booked", invited: true, id: "a".repeat(64), uid: "u@google.com", start: "2026-12-08T10:30:00.000Z" };
process.env.SIGNALFLOW_PLANNER_MELDING_KEY = "k".repeat(40);

const gepurged = [];
if (opslag?.vercel) opslag.vercel.dangerouslyDeleteByTag = async (tag) => { gepurged.push(tag); };

let planner = async () => new Response(JSON.stringify(tijden));
let melding = async () => new Response(null, { status: 204 });
const verstuurd = [];
globalThis.fetch = async (url, init) => {
  const body = init?.body ? JSON.parse(init.body) : undefined;
  verstuurd.push({ url: String(url), body });
  return String(url).includes("sales.socialnow.nl") ? melding(body) : planner(body);
};

async function vraag({ method = "GET", headers = {}, body } = {}) {
  const antwoord = { status: 0, kop: {}, json: undefined };
  const res = {
    setHeader(naam, waarde) { antwoord.kop[naam.toLowerCase()] = waarde; },
    status(code) { antwoord.status = code; return res; },
    json(data) { antwoord.json = data; return res; },
  };
  const begin = performance.now();
  await handler({ method, headers, body, query: {}, url: "/api/afspraak" }, res);
  return { ...antwoord, ms: performance.now() - begin };
}
const json = { "content-type": "application/json" };
const naarGoogle = () => verstuurd.filter((v) => v.url.includes("script.google.com")).length;
const reset = async () => { verstuurd.length = 0; gepurged.length = 0; await opslag?.wis?.(); };
const echtNu = Date.now;

// 1. Tussenopslag: tweede GET binnen 45 s komt niet meer bij Google, ook niet na een koude start van de CDN.
await reset();
planner = async () => { await wacht(300); return new Response(JSON.stringify(tijden)); };
const eerste = await vraag();
const tweede = await vraag();
eis(eerste.status === 200 && tweede.status === 200 && naarGoogle() === 1, "tweede GET komt uit de gedeelde tussenopslag, niet uit Google");
eis(tweede.ms < 50, `GET uit de tussenopslag is direct (${Math.round(tweede.ms)} ms, eis < 50 ms)`);

// 2. Oudere opslag (100 s) wordt direct gegeven en op de achtergrond één keer ververst.
await reset();
await vraag();
verstuurd.length = 0;
Date.now = () => echtNu() + 100_000;
const oud = await vraag();
const nogEen = await vraag();
await opslag?.wachtOpAchtergrond?.();
Date.now = echtNu;
eis(oud.status === 200 && oud.ms < 50 && nogEen.ms < 50, "tijden van 100 s oud komen direct, zonder wachten op Google");
eis(naarGoogle() === 1, "en worden op de achtergrond precies één keer ververst");

// 3. Te oude opslag (5 min) wordt nooit gegeven: tokens zijn 15 min geldig na uitgifte.
await reset();
await vraag();
verstuurd.length = 0;
Date.now = () => echtNu() + 300_000;
await vraag();
Date.now = echtNu;
eis(naarGoogle() === 1, "opslag ouder dan 4 minuten wordt opnieuw bij Google gehaald");

// 4. Gelijktijdige bezoekers bij lege opslag: één aanvraag naar Google.
await reset();
await Promise.all([vraag(), vraag(), vraag(), vraag()]);
eis(naarGoogle() === 1, "vier gelijktijdige GET's geven één aanvraag naar Google");

// 5. Kopregels: CDN kort met verversen op de achtergrond, label voor gericht wissen, totaal nooit ouder dan 6 min.
await reset();
const kop = (await vraag()).kop;
const getal = (k, n) => +(new RegExp(`(?:^|[ ,])${n}=(\\d+)`).exec(k || "")?.[1] ?? NaN);
const cdn = kop["vercel-cdn-cache-control"];
eis(/afspraak-tijden/.test(kop["vercel-cache-tag"] || ""), "CDN-antwoord draagt het label afspraak-tijden");
eis(240 + getal(cdn, "s-maxage") + getal(cdn, "stale-while-revalidate") + getal(kop["cache-control"], "max-age") <= 360,
  "opslag + CDN + browser samen hooguit 6 minuten, zodat er altijd 9 minuten boektijd overblijft");

// 6. Na een boeking vervallen de tijden direct, in de gedeelde opslag en in de CDN.
await reset();
await vraag();
planner = async (b) => new Response(JSON.stringify(b.operation === "website-book" ? geboekt : tijden));
const boekBody = { operation: "book", token: "t", firstName: "Ellen", lastName: "Jansen", email: "e@voorbeeld.nl", company: "Voorbeeld BV", viaMail: false };
await vraag({ method: "POST", headers: json, body: { ...boekBody } });
await opslag?.wachtOpAchtergrond?.();
verstuurd.length = 0;
await vraag();
eis(naarGoogle() === 1, "na een boeking haalt de volgende GET verse tijden bij Google");
eis(gepurged.includes("afspraak-tijden"), "na een boeking wordt het CDN-label afspraak-tijden gewist");

// 7. Ook bij 'taken' (iemand anders was eerder) vervalt de opslag.
await reset();
await vraag();
planner = async (b) => new Response(JSON.stringify(b.operation === "website-book" ? { status: "taken" } : tijden));
await vraag({ method: "POST", headers: json, body: { ...boekBody } });
verstuurd.length = 0;
await vraag();
eis(naarGoogle() === 1, "na 'taken' haalt de volgende GET verse tijden");

// 8. Boeken wacht niet op de melding aan sales (mediaan 2,8 s live).
await reset();
planner = async (b) => { await wacht(300); return new Response(JSON.stringify(b.operation === "website-book" ? geboekt : tijden)); };
let laatMeldingGaan;
// Live mediaan van de melding is 2,8 s: zo lang blijft hij hier ook open.
melding = () => new Promise((r) => { laatMeldingGaan = () => r(new Response(null, { status: 204 })); setTimeout(laatMeldingGaan, 2800); });
const herkomst = {
  verwijzer: "https://www.linkedin.com/feed/?trk=abc&email=geheim@x.nl",
  utm_source: "linkedin", utm_medium: "cpc", utm_campaign: "black_friday",
  landingspagina: "https://socialnow.nl/nl/black-friday?utm_source=linkedin&email=geheim@x.nl",
  bron: "<script>x</script>advertentie",
  rommel: "weg",
};
const boek = await vraag({ method: "POST", headers: json, body: { ...boekBody, herkomst } });
eis(boek.status === 200 && boek.json?.status === "booked", "boeken geeft booked");
eis(boek.ms < 1000, `boeken antwoordt zonder op de melding te wachten (${Math.round(boek.ms)} ms bij Google 300 ms en melding 2800 ms)`);
laatMeldingGaan?.();
await opslag?.wachtOpAchtergrond?.();
const m = verstuurd.find((v) => v.url.includes("signalflow-boeking-melding"))?.body;
eis(Boolean(m) && m.id === geboekt.id && m.email === "e@voorbeeld.nl", "melding gaat alsnog naar sales, na het antwoord");

// 9. Herkomst: opgeschoond, leesbaar, mee in de melding, niet naar Google.
eis(m?.herkomst?.utm_source === "linkedin" && m?.herkomst?.utm_campaign === "black_friday", "utm-velden komen mee in de melding");
eis(m?.herkomst && !("rommel" in m.herkomst), "onbekende velden worden weggelaten");
eis(m?.herkomst?.verwijzer === "https://www.linkedin.com/feed/", "verwijzer zonder query (geen persoonsgegevens)");
eis(m?.herkomst?.landingspagina === "/nl/black-friday?utm_source=linkedin", "landingspagina houdt alleen utm en bron uit de query");
eis(m?.herkomst?.bron && !/[<>]/.test(m.herkomst.bron), "geen HTML in herkomst");
eis(m?.binnengekomenVia === "LinkedIn (advertentie), campagne black friday, landingspagina /nl/black-friday",
  `leesbare regel: "${m?.binnengekomenVia}"`);
eis(m?.bedrijf === "Voorbeeld BV" && m?.naam === "Ellen Jansen", "melding noemt bedrijf en naam");
const naarPlanner = verstuurd.find((v) => v.body?.operation === "website-book")?.body;
eis(naarPlanner && !("herkomst" in naarPlanner), "herkomst gaat niet naar Google Agenda");

// 10. Leesbare regel voor andere ingangen.
const lees = module.leesbareHerkomst;
eis(typeof lees === "function", "leesbareHerkomst is beschikbaar");
if (typeof lees === "function") {
  eis(lees({ verwijzer: "https://www.google.com/" }) === "Google (zoeken)", `Google zonder utm: "${lees({ verwijzer: "https://www.google.com/" })}"`);
  eis(lees({ bron: "mail" }) === "Mail", `bron=mail: "${lees({ bron: "mail" })}"`);
  eis(lees(undefined) === "Direct of onbekend", "zonder herkomst: Direct of onbekend");
  eis(lees({ verwijzer: "https://socialnow.nl/nl/diensten", landingspagina: "/nl" }) === "Website socialnow.nl, landingspagina /nl",
    `interne verwijzer: "${lees({ verwijzer: "https://socialnow.nl/nl/diensten", landingspagina: "/nl" })}"`);
}

// 10b. Schrijfwijze van de voorkant (camelCase, lege strings) wordt ook begrepen.
if (typeof module.schoneHerkomst === "function") {
  const voorkant = module.schoneHerkomst({ referrer: "", landingPage: "https://socialnow.nl/afspraak?utm_source=google&lang=en",
    utmSource: "google", utmMedium: "cpc", utmCampaign: "", bron: "" });
  eis(JSON.stringify(voorkant) === '{"utm_source":"google","utm_medium":"cpc","landingspagina":"/afspraak?utm_source=google"}',
    `voorkant-velden worden omgezet: ${JSON.stringify(voorkant)}`);
  eis(module.leesbareHerkomst(voorkant) === "Google (advertentie), landingspagina /afspraak", `leesbaar: "${module.leesbareHerkomst(voorkant)}"`);
} else eis(false, "schoneHerkomst is beschikbaar");

// 11. Grote of kapotte herkomst breekt een boeking nooit.
await reset();
melding = async () => new Response(null, { status: 204 });
planner = async (b) => new Response(JSON.stringify(b.operation === "website-book" ? geboekt : tijden));
const groot = await vraag({ method: "POST", headers: json, body: { ...boekBody, herkomst: { utm_source: "x".repeat(5000), verwijzer: 42, bron: { a: 1 } } } });
eis(groot.json?.status === "booked", "te grote of verkeerde herkomst: boeking gaat gewoon door");
const kapot = await vraag({ method: "POST", headers: json, body: { ...boekBody, herkomst: "tekst" } });
eis(kapot.json?.status === "booked", "herkomst als tekst: boeking gaat gewoon door");

// 12. Bedrijfsnaam blijft verplicht (2 dec), ook met herkomst.
await reset();
const zonder = await vraag({ method: "POST", headers: json, body: { ...boekBody, company: " ", herkomst } });
eis(zonder.json?.status === "invalid" && naarGoogle() === 0, "zonder bedrijfsnaam: invalid, niets naar de agenda");

// 13. Functie blijft in iad1, naast Google Apps Script. Gemeten op de preview (3 dec): vanuit fra1 duurde
// vers ophalen 2,1 tot 7,0 s, vanuit iad1 (live) 1,7 tot 2,2 s. De gedeelde opslag geeft in iad1 0,1 tot 0,2 s.
const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));
eis(!vercel.regions && !vercel.functions?.["api/afspraak.js"]?.regions, "api/afspraak.js blijft in iad1, dicht bij Google Apps Script");
const pakket = JSON.parse(readFileSync("package.json", "utf8"));
eis(Boolean(pakket.dependencies?.["@vercel/functions"]), "@vercel/functions staat in dependencies");

console.log(fouten.length ? `\n${fouten.length} rood` : "\nalles groen");
process.exit(fouten.length ? 1 : 0);

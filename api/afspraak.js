import { waitUntil, getCache, dangerouslyDeleteByTag, addCacheTag } from '@vercel/functions';

const plannerUrl = 'https://script.google.com/macros/s/AKfycbyqZR6y-lWrbKO-lrkgcwfhH-GAxTlcTrpRHSNy8sI_kSfU2z5A3DTV_CIkhSPBvq2L/exec';
const salesUrl = 'https://sales.socialnow.nl/api/';

// 17 november 2026 (Marinus: "call inplannen moet sneller"): vrije tijden via GET met een korte CDN-opslag.
// 3 december 2026 (Marinus: "veel te traag"): live liep nog steeds een GET op de 2 tot 4 bezoekers die de CDN
// niet raakten 1,7 s (mediaan) mee in Google Apps Script, en boeken wachtte 2,8 s op de melding aan sales.
// Nu: een gedeelde tussenopslag per regio (Vercel Runtime Cache, overleeft koude starts), één aanvraag
// tegelijk naar Google, verversen op de achtergrond, direct vervallen na een boeking en de melding na het antwoord.
// Dubbel boeken kan nooit door de opslag: Planner.gs controleert bij boeken opnieuw de agenda (freebusy + slot).
// Een tijd is 15 minuten boekbaar na uitgifte (Planner.gs). Oudste antwoord: opslag 240 s + CDN 15+60 s +
// browser 30 s = 345 s, dus er blijft altijd ruim 9 minuten over om te kiezen en in te vullen.
const LABEL = 'afspraak-tijden';
const VERS_MS = 45_000;
const HOOGSTENS_MS = 240_000;

export const __opslag = {
  vercel: { waitUntil, dangerouslyDeleteByTag, addCacheTag },
  lopend: new Set(),
  async wis() { await opslag().expireTag(LABEL).catch(() => {}); },
  async wachtOpAchtergrond() { while (this.lopend.size) await Promise.allSettled([...this.lopend]); },
};
const opslag = () => getCache({ namespace: 'afspraak' });

function achtergrond(belofte) {
  const p = Promise.resolve(belofte).catch(() => {}).finally(() => __opslag.lopend.delete(p));
  __opslag.lopend.add(p);
  try { __opslag.vercel.waitUntil(p); } catch { /* buiten Vercel loopt de belofte gewoon door */ }
  return p;
}

let ophalen = null;
function haalTijden() {
  // Eén aanvraag tegelijk per instantie: gelijktijdige bezoekers wachten op hetzelfde antwoord.
  ophalen ??= (async () => {
    const upstream = await fetch(plannerUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ operation: 'website-slots' }),
      signal: AbortSignal.timeout(22000),
    });
    if (!upstream.ok) throw new Error('Planner unavailable');
    const tijden = await upstream.json();
    if (!Array.isArray(tijden)) throw new Error('Planner unavailable');
    const bewaard = { op: Date.now(), tijden };
    await opslag().set('tijden', bewaard, { ttl: HOOGSTENS_MS / 1000, tags: [LABEL] }).catch(() => {});
    return bewaard;
  })().finally(() => { ophalen = null; });
  return ophalen;
}

async function tijdenVervallen() {
  // Wacht kort (de opslag zit in dezelfde regio), maar laat een trage purge nooit een boeking ophouden.
  await Promise.race([
    Promise.allSettled([opslag().expireTag(LABEL), __opslag.vercel.dangerouslyDeleteByTag(LABEL)]),
    new Promise(r => setTimeout(r, 800)),
  ]);
}

async function openbareTijden(req, res) {
  if (req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).json({ status: 'invalid' });
  try {
    let bewaard = await opslag().get('tijden').catch(() => null);
    const leeftijd = bewaard && Array.isArray(bewaard.tijden) ? Date.now() - bewaard.op : Infinity;
    if (!(leeftijd >= 0 && leeftijd < HOOGSTENS_MS)) bewaard = await haalTijden();
    else if (leeftijd > VERS_MS && !ophalen) achtergrond(haalTijden());
    try { await __opslag.vercel.addCacheTag(LABEL); } catch { /* alleen op Vercel */ }
    res.setHeader('Vercel-Cache-Tag', LABEL);
    res.setHeader('Vercel-CDN-Cache-Control', 's-maxage=15, stale-while-revalidate=60');
    res.setHeader('Cache-Control', 'private, max-age=30');
    res.setHeader('X-Tijden-Leeftijd', String(Math.round((Date.now() - bewaard.op) / 1000)));
    return res.status(200).json(bewaard.tijden);
  } catch {
    return res.status(502).json({ status: 'retry' });
  }
}

// Herkomst van een boeker: wat de voorkant meestuurt, opgeschoond. Nooit nodig om te boeken.
const HERKOMST = ['verwijzer', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'bron', 'landingspagina'];
const schoon = waarde => waarde.replace(/[\u0000-\u001f\u007f<>"'`]/g, '').replace(/\s+/g, ' ').trim().slice(0, 200);

function schoonAdres(waarde, landing) {
  let url;
  try { url = new URL(waarde, 'https://socialnow.nl'); } catch { return ''; }
  if (!/^https?:$/.test(url.protocol)) return '';
  if (!landing) return schoon(url.origin + url.pathname);
  const houd = new URLSearchParams();
  for (const [k, v] of url.searchParams) if (/^(utm_[a-z]+|bron)$/.test(k)) houd.append(k, v);
  const query = houd.toString();
  const eigen = /(^|\.)socialnow\.nl$/.test(url.hostname);
  return schoon((eigen ? '' : url.origin) + url.pathname + (query ? '?' + query : ''));
}

// De voorkant (3 dec) stuurt camelCase; beide schrijfwijzen worden aangenomen.
const ANDERE_NAMEN = { referrer: 'verwijzer', landingPage: 'landingspagina', utmSource: 'utm_source', utmMedium: 'utm_medium',
  utmCampaign: 'utm_campaign', utmContent: 'utm_content', utmTerm: 'utm_term' };

export function schoneHerkomst(ruw) {
  if (!ruw || typeof ruw !== 'object' || Array.isArray(ruw)) return undefined;
  ruw = { ...ruw };
  for (const [ander, veld] of Object.entries(ANDERE_NAMEN)) if (!ruw[veld] && typeof ruw[ander] === 'string') ruw[veld] = ruw[ander];
  const uit = {};
  for (const veld of HERKOMST) {
    if (typeof ruw[veld] !== 'string' || !ruw[veld].trim() || ruw[veld].length > 2000) continue;
    const waarde = veld === 'verwijzer' || veld === 'landingspagina' ? schoonAdres(ruw[veld], veld === 'landingspagina') : schoon(ruw[veld]);
    if (waarde) uit[veld] = waarde;
  }
  return Object.keys(uit).length ? uit : undefined;
}

const KANALEN = [
  [/linkedin|lnkd\.in/, 'LinkedIn'], [/google/, 'Google'], [/facebook|^fb$|fb\.com|fb\.me/, 'Facebook'],
  [/instagram|^ig$/, 'Instagram'], [/youtube|youtu\.be/, 'YouTube'], [/tiktok/, 'TikTok'], [/bing/, 'Bing'],
  [/twitter|^x$|(^|\.)x\.com|(^|\.)t\.co$/, 'X'], [/whatsapp|wa\.me/, 'WhatsApp'], [/chatgpt|openai/, 'ChatGPT'],
  [/perplexity/, 'Perplexity'], [/^(e-?mail|mail|nieuwsbrief|newsletter)$|mail\./, 'Mail'],
];
const kanaal = waarde => KANALEN.find(([patroon]) => patroon.test(waarde))?.[1];
const SOORT = [[/^(cpc|ppc|paid|paid_?social|ads?|advertentie|display|sponsored)$/, 'advertentie'],
  [/^(e-?mail|mail|nieuwsbrief)$/, 'mail'], [/^(social|organic_?social)$/, 'social'], [/^organic$/, 'organisch']];

// Leesbaar, bijvoorbeeld "LinkedIn (advertentie), campagne black friday, landingspagina /nl/black-friday".
export function leesbareHerkomst(herkomst) {
  const h = schoneHerkomst(herkomst) || {};
  const delen = [];
  let host = '';
  try { host = h.verwijzer ? new URL(h.verwijzer).hostname.replace(/^www\./, '') : ''; } catch { /* leeg */ }
  const bron = (h.utm_source || h.bron || '').toLowerCase();
  const naam = (bron && (kanaal(bron) || h.utm_source || h.bron)) || (host && (kanaal(host) ||
    (/(^|\.)socialnow\.nl$/.test(host) ? 'Website socialnow.nl' : host)));
  if (naam) {
    const medium = (h.utm_medium || '').toLowerCase();
    const soort = SOORT.find(([p]) => p.test(medium))?.[1] || (medium && medium !== naam.toLowerCase() ? medium : '') ||
      (!h.utm_source && /^(Google|Bing)$/.test(naam) ? 'zoeken' : '');
    delen.push(soort && soort.toLowerCase() !== naam.toLowerCase() ? `${naam} (${soort})` : naam);
  }
  if (h.utm_campaign) delen.push('campagne ' + h.utm_campaign.replace(/[_+-]+/g, ' ').trim());
  if (h.landingspagina) delen.push('landingspagina ' + h.landingspagina.split('?')[0]);
  return delen.length ? delen.join(', ') : 'Direct of onbekend';
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return openbareTijden(req, res);
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ status: 'invalid' });
  }
  if (req.headers['sec-fetch-site'] === 'cross-site' ||
      req.headers['content-type']?.split(';')[0] !== 'application/json') {
    return res.status(403).json({ status: 'invalid' });
  }

  let input;
  let ruweHerkomst;
  try {
    input = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
    // Herkomst telt niet mee voor de groottegrens en gaat nooit naar de agenda.
    if (input && typeof input === 'object' && Object.hasOwn(input, 'herkomst')) {
      ruweHerkomst = input.herkomst;
      delete input.herkomst;
    }
    if (!input || !['slots', 'book'].includes(input.operation) || JSON.stringify(input).length > 4096) {
      return res.status(400).json({ status: 'invalid' });
    }
  } catch {
    return res.status(400).json({ status: 'invalid' });
  }

  const persoonlijk = Object.hasOwn(input, 'mailTicket');
  // 2 dec 2026 (Marinus): "bedrijf verplicht". Een openbare boeking zonder bedrijfsnaam gaat nooit naar de agenda.
  // Een persoonlijke mailafspraak (ticket) hoort bij een lead waarvan het bedrijf al bekend is.
  if (!persoonlijk && input.operation === 'book') {
    if (typeof input.company !== 'string' || input.company.trim().length < 2 || input.company.length > 100) {
      return res.status(200).json({ status: 'invalid' });
    }
    input.company = input.company.trim();
    delete input.viaMail;
  }
  const salesSleutel = process.env.SIGNALFLOW_PLANNER_MELDING_KEY;
  if (persoonlijk && (typeof input.mailTicket !== 'string' || !/^[a-zA-Z0-9_-]{40,1100}$/.test(input.mailTicket))) {
    return res.status(200).json({ status: 'expired' });
  }
  if (persoonlijk && input.operation === 'book' && input.website) {
    return res.status(200).json({ status: 'invalid' });
  }
  const payload = persoonlijk && salesSleutel ? {
    operation: input.operation,
    ticket: input.mailTicket,
    ...(input.operation === 'book' ? { slot: input.token, firstName: input.firstName, lastName: input.lastName } : {}),
  } : persoonlijk ? {
    operation: 'website-mail-' + input.operation,
    mailTicket: input.mailTicket,
    ...(input.operation === 'book' ? { token: input.token, firstName: input.firstName, lastName: input.lastName } : {}),
  } : { ...input, operation: 'website-' + input.operation };

  try {
    const direct = persoonlijk && Boolean(salesSleutel);
    const upstream = await fetch(direct ? salesUrl + 'signalflow-agenda-web' : plannerUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(direct ? { Authorization: 'Bearer ' + salesSleutel } : {}) },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(22000),
    });
    if (direct && upstream.status === 401) return res.status(200).json({ status: 'expired' });
    if (!upstream.ok) throw new Error('Planner unavailable');
    const result = await upstream.json();
    // An older planner must never provide a public response to a personal request.
    if (persoonlijk && (!result || Array.isArray(result) ||
        !['available', 'booked', 'expired', 'taken', 'pending', 'retry', 'invalid'].includes(result.status))) {
      throw new Error('Personal planner unavailable');
    }
    if (!persoonlijk && input.operation === 'slots' && Array.isArray(result)) {
      achtergrond(opslag().set('tijden', { op: Date.now(), tijden: result }, { ttl: HOOGSTENS_MS / 1000, tags: [LABEL] }));
    }
    // Na een boeking (of als iemand anders net eerder was) kloppen de bewaarde tijden niet meer.
    if (input.operation === 'book' && ['booked', 'taken'].includes(result?.status)) await tijdenVervallen();
    if (!persoonlijk && input.operation === 'book' && salesSleutel &&
        result.status === 'booked' && result.invited === true) {
      // Calendar is authoritative. A follow-up outage must never invite a second booking.
      // De melding (live mediaan 2,8 s) loopt na het antwoord door, zodat de boeker niet wacht.
      const herkomst = schoneHerkomst(ruweHerkomst);
      achtergrond((async () => {
        try {
          const bevestiging = await fetch(salesUrl + 'signalflow-boeking-melding', {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + salesSleutel },
            body: JSON.stringify({
              id: result.id, uid: result.uid, start: result.start, email: input.email,
              bedrijf: input.company, naam: [input.firstName, input.lastName].filter(Boolean).join(' ').trim(),
              ...(herkomst ? { herkomst } : {}), binnengekomenVia: leesbareHerkomst(herkomst),
            }),
            signal: AbortSignal.timeout(25000),
          });
          if (!bevestiging.ok) console.error('signalflow_afspraakopvolging', bevestiging.status);
        } catch { console.error('signalflow_afspraakopvolging_onbereikbaar'); }
      })());
    }
    return res.status(200).json(result);
  } catch {
    return res.status(502).json({ status: 'retry' });
  }
}

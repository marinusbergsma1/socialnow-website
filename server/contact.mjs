// Berichten uit het formulier op /contact (22 december 2026). Eén mail naar de gekozen persoon, met Reply-To op de bezoeker.
// Gebruikt dezelfde SMTP-gegevens als server/check-aanvraag.mjs (CHECK_SMTP_* in de env van Vercel). Anders dan daar krijgt de
// bezoeker eerlijk te horen of het gelukt is: lukt versturen niet, dan toont de pagina het mailadres.
import { standaardTransport } from "./check-aanvraag.mjs";

const schoon = (w, max) => String(w ?? "").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
// Vaste lijst: de browser kiest een naam, nooit een adres. Gelijk aan proposal/contacten.ts.
export const ONTVANGERS = { "Marinus Bergsma": "info@socialnow.nl", "Steef Komen": "finance@socialnow.nl", "Michelle Yang": "partners@socialnow.nl", "Ben Sterckx": "ben@socialnow.nl" };

export function leesBericht(b = {}) {
  return {
    naam: schoon(b.naam, 100), bedrijf: schoon(b.bedrijf, 150), email: schoon(b.email, 200).toLowerCase(), telefoon: schoon(b.telefoon, 40),
    bericht: String(b.bericht ?? "").slice(0, 3000).trim(), onderwerp: schoon(b.onderwerp, 40), extra: schoon(b.extra, 80), taal: schoon(b.taal, 5),
    wie: Object.hasOwn(ONTVANGERS, b.wie) ? b.wie : "Marinus Bergsma", honing: schoon(b.website2, 100),
  };
}
export function controleerBericht(a) {
  if (a.honing) return "honing";
  if (!a.naam) return "naam";
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]{2,}$/.test(a.email)) return "email";
  return a.bericht ? "" : "bericht";
}
export function bouwBericht(a, van = process.env.CHECK_MAIL_VAN || process.env.CHECK_SMTP_USER || "info@socialnow.nl") {
  const regels = [["Voor", a.wie], ["Onderwerp", [a.onderwerp, a.extra].filter(Boolean).join(", ")], ["Naam", a.naam], ["Bedrijf", a.bedrijf], ["E-mail", a.email], ["Telefoon", a.telefoon], ["Taal", a.taal]].filter(([, w]) => w);
  return { from: `SocialNow website <${van}>`, to: ONTVANGERS[a.wie], replyTo: a.email, subject: `Bericht via de website: ${a.bedrijf || a.naam}`,
    text: `${regels.map(([k, w]) => `${k}: ${w}`).join("\n")}\n\n${a.bericht}\n\nVia socialnow.nl/contact` };
}
export async function verstuurBericht(a, { transport, log = console } = {}) {
  let reden = "geen SMTP-gegevens in env";
  try {
    const t = transport || (await standaardTransport());
    if (t) { await t.sendMail(bouwBericht(a)); return true; }
  } catch (e) { reden = String(e?.message || e).slice(0, 200); }
  // Geen inhoud of persoonsgegevens in de logs: de bezoeker ziet de fout en houdt de tekst.
  log.error(`CONTACT_NIET_VERSTUURD ${JSON.stringify({ reden, wie: a.wie })}`);
  return false;
}

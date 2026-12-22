import { binnenLimiet } from "../server/php-check.mjs";
import { controleerBericht, leesBericht, verstuurBericht } from "../server/contact.mjs";

// POST /api/contact { naam, email, bericht, bedrijf?, telefoon?, onderwerp?, extra?, wie?, taal?, website2 (honeypot) }
//   → 200 { ok: true } alleen als de mail echt weg is; 400 bij een fout veld; 429 bij te veel; 502 als versturen niet lukt.
const HERKOMST = /^https:\/\/((www\.)?socialnow\.nl|socialnow-website-[a-z0-9-]+-socialnowmarinus-4115s-projects\.vercel\.app)$/;
const LOKAAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Robots-Tag", "noindex");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ ok: false, reden: "methode" }); }
  const origin = String(req.headers.origin || "");
  if (!HERKOMST.test(origin) && !LOKAAL.test(origin)) return res.status(403).json({ ok: false, reden: "herkomst" });
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  const a = leesBericht(body || {});
  const fout = controleerBericht(a);
  if (fout === "honing") return res.status(200).json({ ok: true });
  if (fout) return res.status(400).json({ ok: false, reden: fout });
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || req.socket?.remoteAddress || "?";
  if (!binnenLimiet(`contact-ip:${ip}`, 5, 10 * 60 * 1000)) return res.status(429).json({ ok: false, reden: "limiet" });
  return (await verstuurBericht(a)) ? res.status(200).json({ ok: true }) : res.status(502).json({ ok: false, reden: "versturen" });
}

import { next, rewrite } from "@vercel/functions/middleware";

// 23 december 2026 (Marinus): "ik wil Connect eigenlijk laten runnen als pagina van SocialNow.nl." Alles onder /connect komt van
// Connect zelf. CONNECT_URL is het adres van Connect, CONNECT_KEY de sleutel die alleen de site en Connect kennen (PAGE_KEY daar).
// Zonder die twee doet dit niets en blijft de uitlegpagina /connect staan. Terugzetten: CONNECT_URL weghalen en opnieuw uitrollen.
export const config = { matcher: ["/connect", "/connect/:path*", "/:taal(nl|de|fr|es|it|pt|pl|sv|da)/connect"] };

export default function middleware(request: Request): Response {
  const naar = process.env.CONNECT_URL, sleutel = process.env.CONNECT_KEY ?? "";
  if (!naar || sleutel.length < 32) return next();
  const url = new URL(request.url);
  // Connect is er alleen in het Nederlands, dus op één adres.
  if (!/^\/connect(\/|$)/.test(url.pathname)) return new Response(null, { status: 307, headers: { location: `/connect${url.search}` } });
  const headers = new Headers(request.headers);
  // Het adres van de bezoeker telt mee bij foute wachtwoorden. Vercel zet het zelf; wat een bezoeker meestuurt telt niet.
  headers.set("x-connect-key", sleutel);
  headers.set("x-connect-visitor", request.headers.get("x-real-ip") ?? "");
  return rewrite(new URL(url.pathname + url.search, naar), { request: { headers } });
}

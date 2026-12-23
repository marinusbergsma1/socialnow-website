import { rewrite } from "@vercel/functions/middleware";

// 23 december 2026 (Marinus): "ik wil Connect eigenlijk laten runnen als pagina van SocialNow.nl." Alles onder /connect komt van
// Connect zelf. CONNECT_URL is het adres van Connect, CONNECT_KEY de sleutel die alleen de site en Connect kennen (PAGE_KEY daar).
// Zonder die twee gaat /connect naar de uitleg op /over-connect. Terugzetten: CONNECT_URL weghalen en opnieuw uitrollen.
export const config = { matcher: ["/connect", "/connect/:path*", "/:taal(nl|de|fr|es|it|pt|pl|sv|da)/connect"] };

export default function middleware(request: Request): Response {
  const naar = process.env.CONNECT_URL, sleutel = process.env.CONNECT_KEY ?? "";
  const url = new URL(request.url), taal = /^\/([a-z]{2})\/connect$/.exec(url.pathname)?.[1];
  const door = (pad: string) => new Response(null, { status: 307, headers: { location: pad + url.search } });
  if (!naar || sleutel.length < 32) return door(`${taal ? `/${taal}` : ""}/over-connect`);
  // Connect is er alleen in het Nederlands, dus op één adres.
  if (taal) return door("/connect");
  const headers = new Headers(request.headers);
  // Het adres van de bezoeker telt mee bij foute wachtwoorden. Vercel zet het zelf; wat een bezoeker meestuurt telt niet.
  headers.set("x-connect-key", sleutel);
  headers.set("x-connect-visitor", request.headers.get("x-real-ip") ?? "");
  return rewrite(new URL(url.pathname + url.search, naar), { request: { headers } });
}

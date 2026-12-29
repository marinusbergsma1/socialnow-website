import { rewrite } from "@vercel/functions/middleware";

// 23 december 2026 (Marinus): wie op socialnow.nl op Connect klikt, komt in Connect zelf. Er zijn twee standen.
// 1. Zonder CONNECT_KEY stuurt /connect door naar het eigen adres van Connect. Site en Connect delen dan niets.
// 2. Met CONNECT_KEY (en PUBLIC_URL en PAGE_KEY bij Connect) draait Connect als pagina op /connect: alles eronder komt van Connect.
// CONNECT_URL is alleen nodig als het adres van Connect verandert.
const ADRES = "https://socialnow-connect-production.socialnow-marinus.workers.dev";
export const config = { matcher: ["/connect", "/connect/:path*", "/:taal(nl|de|fr|es|it|pt|pl|sv|da)/connect"] };

export default function middleware(request: Request): Response {
  const naar = process.env.CONNECT_URL || ADRES, sleutel = process.env.CONNECT_KEY ?? "";
  const url = new URL(request.url), taal = !/^\/connect(\/|$)/.test(url.pathname);
  const door = (pad: string) => new Response(null, { status: 307, headers: { location: pad + url.search } });
  if (sleutel.length < 32) return door(new URL("/", naar).href);
  // Connect is er alleen in het Nederlands, dus op één adres.
  if (taal) return door("/connect");
  const headers = new Headers(request.headers);
  // Het adres van de bezoeker telt mee bij foute wachtwoorden. Vercel zet het zelf; wat een bezoeker meestuurt telt niet.
  headers.set("x-connect-key", sleutel);
  headers.set("x-connect-visitor", request.headers.get("x-real-ip") ?? "");
  return rewrite(new URL(url.pathname + url.search, naar), { request: { headers } });
}

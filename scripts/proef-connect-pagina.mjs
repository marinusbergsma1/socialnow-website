// Proef: /connect komt van Connect zelf, met de sleutel en het echte adres van de bezoeker; zonder instelling verandert er niets.
import middleware, { config } from "../middleware.ts";
let fout = 0; const eis = (goed, wat) => { console.log(goed ? "GOED" : "FOUT", wat); if (!goed) fout += 1; };
const vraag = (pad, headers = {}) => middleware(new Request("https://socialnow.nl" + pad, { headers })), sleutel = "fictieve-sleutel-van-meer-dan-32-tekens";
const NU = "https://socialnow-connect-production.socialnow-marinus.workers.dev/";
for (const [url, key, wat, doel] of [["", "", "niets ingesteld", NU], ["https://connect.test", "kort", "te korte sleutel", "https://connect.test/"]]) {
  Object.assign(process.env, { CONNECT_URL: url, CONNECT_KEY: key });
  for (const pad of ["/connect", "/connect/", "/nl/connect", "/connect/api/session"]) { const r = vraag(pad + "?ref=a"); eis(r.status === 307 && r.headers.get("location") === doel + "?ref=a" && !r.headers.get("x-middleware-rewrite"), `${wat}: ${pad} gaat naar Connect zelf`); }
}
Object.assign(process.env, { CONNECT_URL: "", CONNECT_KEY: sleutel }); eis(vraag("/connect").headers.get("x-middleware-rewrite") === NU + "connect", "met alleen de sleutel draait Connect als pagina vanaf het vaste adres");
Object.assign(process.env, { CONNECT_URL: "https://connect.test", CONNECT_KEY: sleutel });
const a = vraag("/connect/api/requests?x=1", { "x-real-ip": "198.51.100.7", "x-connect-key": "nep", "x-connect-visitor": "1.2.3.4", cookie: "a=b" });
eis(a.headers.get("x-middleware-rewrite") === "https://connect.test/connect/api/requests?x=1", "het pad en de vraag gaan ongewijzigd mee");
eis(a.headers.get("x-middleware-request-x-connect-key") === sleutel, "de sleutel komt van de site, niet van de bezoeker");
eis(a.headers.get("x-middleware-request-x-connect-visitor") === "198.51.100.7", "het adres van de bezoeker is niet na te maken");
eis(a.headers.get("x-middleware-request-cookie") === "a=b", "de inlog gaat mee");
eis(vraag("/nl/connect?ref=a").status === 307 && vraag("/nl/connect?ref=a").headers.get("location") === "/connect?ref=a", "andere talen gaan naar het ene adres");
eis(config.matcher.length === 3 && !config.matcher.includes("/(.*)"), "de rest van de site komt hier niet langs");
process.exit(fout ? 1 : 0);

import React, { Suspense, useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Menu, X } from "lucide-react";
import { CLAIM_URL } from "./os-entry";
import { Action } from "./ui";
import { useButtonMagnetism } from "./useButtonMagnetism";
import { Home } from "./pages";
// 30 september 2026 (Marinus: "WIL ECHT INSTANT LOADING"): elke pagina buiten de homepage is een eigen bestand dat pas
// laadt als iemand die pagina opent (proposal/later.tsx). Het eerste script draagt alleen de header en de hero.
import { OnderDeVouw, later } from "./later";
const ProductenPagina = later(() => import("./ProductenPagina").then((m) => m.default));
const BlogPage = later(() => import("./paginas").then((m) => m.BlogPage));
const BlogPostPage = later(() => import("./paginas").then((m) => m.BlogPostPage));
// 25 november 2026: /contact is de nieuwe pagina met maatwerk, onderwerpkeuze en het team (ContactNieuw.tsx).
const ContactPage = later(() => import("./ContactNieuw").then((m) => m.default));
const NotFound = later(() => import("./paginas").then((m) => m.NotFound));
const OsPage = later(() => import("./paginas").then((m) => m.OsPage));
// 22 december 2026, sinds 23 december op /over-connect: legt uit wat Connect is; vervangt de losse pagina in public/connect.
const ConnectPagina = later(() => import("./ConnectPagina").then((m) => m.default));
const ProjectPage = later(() => import("./paginas").then((m) => m.ProjectPage));
const ProjectsPage = later(() => import("./paginas").then((m) => m.ProjectsPage));
const ServicesPage = later(() => import("./ServicesPage").then((m) => m.default));
const TeamPage = later(() => import("./paginas").then((m) => m.TeamPage));
const AuditPage = later(() => import("./AuditPage").then((m) => m.AuditPage));
// 22 oktober 2026: gratis php2shell-check (api/php-check.js).
const PhpCheckPage = later(() => import("./PhpCheck").then((m) => m.PhpCheckPage));
const InvesteerdersPage = later(() => import("./InvesteerdersPage").then((m) => m.InvesteerdersPage));
// Opmaak blijft statisch, op de plek van voorheen (zie pages.tsx).
import "./gratis-website.css";
import "./antwoord-pagina.css";
import "./services.css";
const GratisWebsite = later(() => import("./GratisWebsite").then((m) => m.default));
const GratisOsDemo = later(() => import("./GratisOsDemo").then((m) => m.default));
const AntwoordPagina = later(() => import("./AntwoordPagina").then((m) => m.default));
const VeiligheidPagina = later(() => import("./Veiligheid").then((m) => m.VeiligheidPagina));
// De welkomstdialoog hoort alleen bij een bezoek via de QR-code (?qr=os); alleen dan laadt hij.
const QrOsWelcome = later(() => import("./QrOsWelcome").then((m) => m.default));
const BrandFooter = later(() => import("./BrandFooter").then((m) => m.default));
const BrandFaq = later(() => import("./BrandFaq").then((m) => m.default));
const ConnectionLinks = later(() => import("./ConnectionLinks").then((m) => m.default));
// 11 oktober 2026: de merk-SEO (scripts/brand-meta.mjs, 18 KB) laadt na het eerste script; de build zet dezelfde meta al
// in de html, de app zet hem daarna nog eens zodra het bestand binnen is.
// Projecten en blogposts alleen voor de titel op /project/… en /blog/…; die laden mee met brand-meta.
let projects: typeof import("./projecten").projects = [];
let allPosts: typeof import("../data/posts").allPosts = [];
let brandMeta: typeof import("../scripts/brand-meta.mjs").brandMeta | null = null;
import { MotionProvider } from "./motion";
import { InAnimatie } from "./InAnimatie";
import LanguageSwitch from "./LanguageSwitch";
import { DIENSTEN, DienstenMenu, NAV_LINKS } from "./Producten";
import "./nav-hero.css";
import { boekingsPlannerUrl, PlanCallHost } from "./PlanCall";
import { BelApp } from "./BelApp";
import { LanguageProvider, LANGUAGES, languagePrefix, type Language, useLanguage } from "./i18n/context";
const PrivacyPage = later(() => import("../components/PrivacyPage").then((m) => m.default));
const TermsPage = later(() => import("../components/TermsPage").then((m) => m.default));
// 19 september 2026: de juridische laag is van twee naar zeven documenten gegaan. DocumentPage
// dient ze alle zeven; JuridischPage is de hub waar ze bij elkaar staan.
const DocumentPage = later(() => import("../components/DocumentPage").then((m) => m.default));
const JuridischPage = later(() => import("../components/JuridischPage").then((m) => m.default));
// Staat uit tot er een script op de site komt dat toestemming nodig heeft; de afweging staat
// in het bestand zelf.
import Cookiebot from "./Cookiebot";
// 17 oktober 2026 (Marinus): "zodat ik bezoekers zie". Vercel Web Analytics telt bezoeken zonder
// cookies en zonder iets in de browser op te slaan, dus er hoeft geen toestemming voor gevraagd te
// worden. Het script komt van socialnow.nl zelf (/_vercel/insights), de CSP hoeft niet te wijzigen.
import { Analytics } from "@vercel/analytics/react";

// 18 oktober 2026: Producten, Diensten, Resultaten, Prijzen, Team (proposal/Producten.tsx). Blog en Contact staan in de voettekst.
// /check en /php-check (oude campagnelinks en mails) naar /security, met ?domein= en #aanvraag erbij.
function NaarSecurity() {
  const { search, hash } = useLocation();
  return <Navigate to={`/security${search}${hash}`} replace />;
}

// 27 nov (Marinus): "socialnow.nl/BLACK-FRIDAY. Dit moet m nu zijn. Moet écht de titel zijn ook niet alleen verwijzen." /black-friday is het
// echte adres; /gratis-website (oude mails, deellinks met ?ref=) gaat erheen, met zoekdeel en anker.
function NaarBlackFriday() {
  const { search, hash } = useLocation();
  return <Navigate to={`/black-friday${search}${hash}`} replace />;
}

// 23 december 2026: /connect is Connect zelf en geen scherm van deze app (middleware.ts). Het menu opent
// hem daarom als gewone pagina (reloadDocument), zodat ook de terugknop klopt. Zonder middleware (alleen lokaal) komt deze app terug; dan is de uitleg de pagina.
function NaarConnect() {
  const terug = new URL(performance.getEntriesByType("navigation")[0]?.name || window.location.href).pathname.replace(/\/$/, "") === window.location.pathname.replace(/\/$/, "");
  useEffect(() => { if (!terug) window.location.replace("/connect"); }, [terug]);
  return terug ? <Navigate to="/over-connect" replace /> : <div aria-hidden="true" style={{ minHeight: "100vh" }} />;
}

const nav = NAV_LINKS;
// Pagina's buiten het menu houden hun eigen titel, ook als je ze rechtstreeks opent.
const paginaTitels: Record<string, string> = {
  "/het-os": "Het OS",
  "/blog": "Blog",
  "/contact": "Contact",
  "/over-connect": "SocialNow Connect: de juiste specialisten voor je projecten",
  "/audit": "Gratis Google Ads audit",
  "/security": "Free Website DEMO & Security SCAN",
  "/gratis-website": "BLACK FRIDAY DEAL",
  "/black-friday": "BLACK FRIDAY DEAL",   // 27 nov (Marinus): "En pagina moet heten BLACKFRIDAY DEAL."
  "/gratis-os-demo": "Gratis OS-demo",
  "/antwoord-aanvragen": "Antwoord op aanvragen",
  "/juridisch": "Juridisch en compliance",
  "/privacy": "Privacybeleid",
  "/voorwaarden": "Algemene voorwaarden",
  "/verwerkersovereenkomst": "Verwerkersovereenkomst",
  "/beveiliging": "Beveiliging",
  "/cookies": "Cookieverklaring",
  "/ai": "AI-verklaring",
  "/gebruik": "Aanvaardbaar gebruik",
  "/veiligheid": "Veiligheid en sleutelbelofte",
  "/investeerders": "Investeerders",
};
export default function WebsiteProposal({language="en"}:{language?:Language}) {
  return (
    <LanguageProvider language={language}><MotionProvider>
      <ProposalShell />
    </MotionProvider></LanguageProvider>
  );
}
function ProposalShell() {
  useButtonMagnetism();
  const {language,t}=useLanguage();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  // 30 september 2026 (Marinus): "video aan het begin weglaten", "met os logo animatie gewoon beginnen". Geen introvideo meer.
  const introDone = true;
  // Pas na het monteren, zodat de voorgerenderde HTML (zonder dialoog) en de eerste weergave gelijk blijven.
  const [qrBezoek, zetQrBezoek] = useState(false);
  useEffect(() => { if (new URLSearchParams(window.location.search).get("qr") === "os") zetQrBezoek(true); }, []);
  const menuButton = useRef<HTMLButtonElement>(null);
  const main = useRef<HTMLElement>(null);
  const mounted = useRef(false);
  // 30 september 2026: een pagina die later laadt (proposal/later.tsx) zet via useSEO eerst haar eigen titel en canonical;
  // zetMeta loopt daarna nog een keer (NaLaden hieronder), zodat de uitkomst per taal gelijk blijft aan voorheen.
  const laatsteMeta = useRef(() => {});
  const zetMeta = () => {
    // Tot merk-SEO, projecten en blogposts binnen zijn, blijft de meta uit de html staan; daarna loopt dit opnieuw.
    if (!brandMeta) {
      void Promise.all([import("../scripts/brand-meta.mjs"), import("./projecten"), import("../data/posts")]).then(([m, p, b]) => {
        brandMeta = m.brandMeta; projects = p.projects; allPosts = b.allPosts; laatsteMeta.current();
      });
      return;
    }
    const project = projects.find(
      (item) => location.pathname === `/project/${item.slug}`,
    );
    const post = allPosts.find(
      (item) => location.pathname === `/blog/${item.slug}`,
    );
    // 28 september 2026: GitHub Pages opent een route ook met een slash erachter (/team/); zonder deze regel
    // viel de titel dan terug op "Probeer SocialNow OS" in plaats van de naam van de pagina.
    const pad = location.pathname.replace(/\/+$/, "") || "/";
    const branded = brandMeta(pad, language);
    const title =
      project?.title ||
      post?.title ||
      nav.find(([path]) => path === pad)?.[1] ||
      paginaTitels[pad] ||
      "Van nul naar een draaiend bedrijf in één uur";
    const description =
      project?.description ||
      post?.excerpt ||
      "De AI-gestuurde persoonlijke werkplek, met échte professionals en menselijk contact. WEBSITE → CONTENT → STUDIO. GRATIS tot 10 GB opslag. Hulppakketten met een custom OS en een gratis website, en tokens voor de Studio. Odoo is een optionele koppeling.";
    // 30 september 2026: postbuild.mjs en localize-build.mjs zetten per route en per taal al de eigen title,
    // description en canonical in de html; alleen localize-build zet daarbij hreflang x-default. Daarna zette
    // deze regel op elke route de algemene zin en het menulabel terug, en Google (dat JavaScript uitvoert) zag
    // op 32 route-taalcombinaties de algemene zin. Wijst de canonical al naar deze pagina in deze taal, dan
    // blijft de meta uit de build staan; anders (404-terugval, taal via cookie omgezet, route buiten de
    // sitemap, navigeren binnen de app) zet de app hem zelf. Proef: scripts/check-meta-na-laden.py.
    const hier = `https://socialnow.nl${languagePrefix(language)}${pad}`.replace(/\/+$/, "");
    const vanBuild =
      document.querySelector('link[hreflang="x-default"]') !== null &&
      document.querySelector('link[rel="canonical"]')?.getAttribute("href")?.replace(/\/+$/, "") === hier;
    if (!vanBuild) document.title = `${t(title)} | SocialNow`;
    if (!vanBuild) for (const [selector, content] of [
      ['meta[name="description"]', t(description)],
      ['meta[property="og:title"]', document.title],
      ['meta[property="og:description"]', t(description)],
      ['meta[property="og:url"]', `https://socialnow.nl${languagePrefix(language)}${location.pathname}`],
      ['meta[name="twitter:title"]', document.title],
      ['meta[name="twitter:description"]', t(description)],
    ])
      document.querySelector(selector)?.setAttribute("content", content);
    if (!vanBuild) document
      .querySelector('link[rel="canonical"]')
      ?.setAttribute("href", `https://socialnow.nl${languagePrefix(language)}${location.pathname}`);
    if (!vanBuild) for (const lang of [...LANGUAGES, "x-default"]) document.querySelector(`link[hreflang="${lang}"]`)?.setAttribute("href", `https://socialnow.nl${lang === "x-default" ? "" : languagePrefix(lang as Language)}${location.pathname}`);
    if (branded) {
      document.title = branded.title;
      for (const [selector, content] of [
        ['meta[name="description"]', branded.description],
        ['meta[property="og:title"]', branded.title],
        ['meta[property="og:description"]', branded.description],
        ['meta[name="twitter:title"]', branded.title],
        ['meta[name="twitter:description"]', branded.description],
      ]) document.querySelector(selector)?.setAttribute("content", content);
    }
  };
  laatsteMeta.current = zetMeta;
  useEffect(() => {
    setMenuOpen(false);
    zetMeta();
    const id = window.requestAnimationFrame(() => {
      if (location.hash)
        document
          .getElementById(decodeURIComponent(location.hash.slice(1)))
          ?.scrollIntoView({ block: "start" });
      else {
        window.scrollTo({ top: 0, behavior: "instant" });
        if (mounted.current) main.current?.focus({ preventScroll: true });
      }
      mounted.current = true;
    });
    return () => window.cancelAnimationFrame(id);
  }, [location.pathname, location.hash, language]);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [menuOpen]);
  if (location.pathname.replace(/\/+$/, "") === "/antwoord-aanvragen") return <div className="sn-site" data-style="signature"><main id="inhoud"><Suspense fallback={null}><AntwoordPagina /></Suspense></main></div>;
  return (
    <div className={`sn-site${location.pathname === "/" ? " sn-choice-page" : ""}`} data-style="signature">
      {qrBezoek && <Suspense fallback={null}><QrOsWelcome ready={introDone} /></Suspense>}
      <a className="h-skip" href="#inhoud">
        Ga naar inhoud
      </a>
      {/* 12 december 2026 (Marinus): rustige menubalk. Logo links; rechts Projecten, Diensten, Team en Contact in de gewone
          letter (geen mono), daarna de taalkeuze klein en de groene pil Plan een call. Geen Black Friday meer. Mobiel: logo en
          hamburger, met dezelfde links in het menu. Opmaak: nav-hero.css. */}
      <header className="h-header nh-balk">
        <div className="h-wrap h-nav">
          <Link
            className="h-brand"
            to="/"
            aria-label="SocialNow, naar de homepage"
          >
            <img
              src="/images/klein/SocialNow-Logo-2026-licht-400.webp"
              srcSet="/images/klein/SocialNow-Logo-2026-licht-400.webp 400w, /images/klein/SocialNow-Logo-2026-licht-600.webp 600w, /images/klein/SocialNow-Logo-2026-licht-1200.webp 1200w"
              sizes="(max-width: 760px) 145px, 200px"
              alt="SocialNow" width="200" height="36"
            />
          </Link>
          <nav className="h-desktop-nav" aria-label="Hoofdnavigatie">
            {nav.map(([path, title]) => path === "/diensten" ? <DienstenMenu key={path} /> : (
              <NavLink key={path} to={path} reloadDocument={path === "/connect"}>
                {title}
              </NavLink>
            ))}
          </nav>
          <div className="nh-balk-taal"><LanguageSwitch /></div>
          <a className="nh-balk-call" href={boekingsPlannerUrl}>
            Plan een gesprek
          </a>
          <button
            className="h-menu-toggle"
            type="button"
            ref={menuButton}
            aria-controls="mobile-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Menu sluiten" : "Menu openen"}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <nav
          id="mobile-nav"
          className="h-mobile-nav h-wrap"
          aria-label="Mobiele navigatie"
          hidden={!menuOpen}
        >
          <NavLink end to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          {nav.map(([path, title]) => path === "/diensten" ? (
            <React.Fragment key={path}>
              <p className="h-mobile-groep">{title}</p>
              <div className="h-mobile-kaarten">
                {DIENSTEN.map((d) => <Link key={d.soort} className="h-mobile-product" to={d.naar} onClick={() => setMenuOpen(false)}>
                  <b>{d.titel}</b><span>{d.regel}</span>
                </Link>)}
              </div>
            </React.Fragment>
          ) : (
            <NavLink
              key={path}
              to={path}
              reloadDocument={path === "/connect"}
              onClick={() => setMenuOpen(false)}
            >
              {title}
            </NavLink>
          ))}
          <div className="nh-balk-onder">
            <LanguageSwitch />
            <a className="h-mobile-call" href={boekingsPlannerUrl} onClick={() => setMenuOpen(false)}>
              Plan een gesprek
            </a>
          </div>
        </nav>
      </header>
      <PlanCallHost />
      <BelApp />
      <InAnimatie />
      <main id="inhoud" ref={main} tabIndex={-1}>
        <Suspense fallback={<div aria-hidden="true" style={{ minHeight: "100vh" }} />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/producten" element={<ProductenPagina />} />
          <Route path="/stijlen" element={<Navigate to="/" replace />} />
          <Route path="/het-os" element={<OsPage />} />
          <Route path="/projecten" element={<ProjectsPage />} />
          <Route path="/project/:slug" element={<ProjectPage />} />
          <Route path="/diensten" element={<ServicesPage />} />
          <Route path="/connect" element={<NaarConnect />} />
          <Route path="/over-connect" element={<ConnectPagina />} />
          {/* 19 oktober 2026 (Marinus): "kan het bij diensten ipv prijzen en prijzen weg?" De prijzen staan op /diensten#prijzen. */}
          <Route path="/prijzen" element={<Navigate to="/diensten#prijzen" replace />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/audit" element={<AuditPage />} />
          {/* 22 oktober 2026: de campagnepagina van de php2shell-advertentie. Marinus, middag: "de pagina heet security,
              dit kan wel eens een belangrijke pagina worden." /check en /php-check sturen door, met het anker erbij
              (vercel.json doet hetzelfde met een 308 voordat de app laadt). */}
          <Route path="/security" element={<PhpCheckPage />} />
          <Route path="/check" element={<NaarSecurity />} />
          <Route path="/php-check" element={<NaarSecurity />} />
          {/* 28 september 2026 (Marinus): investeerders doen een aanvraag naar invest@. /investors is een alias. */}
          <Route path="/investeerders" element={<InvesteerdersPage />} />
          <Route path="/investors" element={<Navigate to="/investeerders" replace />} />
          <Route path="/gratis-website" element={<NaarBlackFriday />} />
          {/* 27 nov (Marinus): de Black Friday-pagina ook als /black-friday; /gratis-website blijft werken (mails en deellinks). */}
          <Route path="/black-friday" element={<GratisWebsite />} />
          <Route path="/gratis-os-demo" element={<GratisOsDemo />} />
          <Route path="/antwoord-aanvragen" element={<AntwoordPagina />} />
          {/* 28 september 2026: veiligheidsvideo en sleutelbelofte. Sinds 22 oktober 2026 is /security de securityscan. */}
          <Route path="/veiligheid" element={<VeiligheidPagina />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route
            path="/contact"
            element={
              <ContactPage
                key={location.search}
              />
            }
          />
          <Route
            path="/privacy"
            element={
              <div className="h-privacy">
                <PrivacyPage />
              </div>
            }
          />
          <Route
            path="/voorwaarden"
            element={
              <div className="h-privacy">
                <TermsPage />
              </div>
            }
          />
          <Route path="/juridisch" element={<div className="h-privacy"><JuridischPage /></div>} />
          {["verwerkersovereenkomst", "beveiliging", "cookies", "ai", "gebruik"].map((slug) => (
            <Route key={slug} path={`/${slug}`} element={<div className="h-privacy"><DocumentPage slug={slug} /></div>} />
          ))}
          <Route path="*" element={<NotFound />} />
        </Routes>
        {["/het-os"].includes(location.pathname) && <BrandFaq />}
        {location.pathname === "/het-os" && <ConnectionLinks />}
        <NaLaden key={location.pathname} klaar={() => {
          zetMeta();
          if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({ block: "start" });
        }} />
        </Suspense>
      </main>
      <OnderDeVouw ruimte={false}><BrandFooter /></OnderDeVouw>
      {/* 27 september 2026: de onboarding-popup (ConsentPopup) is op verzoek van Marinus van de site gehaald. */}
      <Cookiebot />
      <Analytics />
      {/* 11 oktober 2026 (Marinus): "Coockie pop up weg". Geen trackingcookies, dus geen melding nodig; de cookieverklaring staat in de voettekst. */}
    </div>
  );
}

// Loopt zodra de pagina van deze route echt op het scherm staat, ook als die later laadde.
function NaLaden({ klaar }: { klaar: () => void }) {
  useEffect(() => { klaar(); }, []);
  return null;
}
import "./product-start.css";

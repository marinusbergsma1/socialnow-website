import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { boekingsPlannerUrl } from "./PlanCall";
import { AtomiumFoto, TrustedBy, PartnerLogos } from "./HeaderAlgemeen";
import GoogleScore from "./GoogleScore";
import "./header-algemeen.css";
import "./home-enthousiast.css";

// Homepage, 4 november 2026. MARINUS: "zoals die nu staat is goed zet maar even live op socialnow.nl en die technische data en huidige
// landingspagina mag naar producten gaan dan is dit meer enthousiasmering en rest inhoudelijk en technisch. verder wil ik producten
// diensten en website actie". Dus de homepage enthousiasmeert: één kop, de film van Odoo Experience, drie deuren (Producten,
// Diensten, Website-actie), de merken en het werk. Alle inhoud en techniek staat op /producten (ProductenPagina in pages.tsx).
// Alleen teksten die Marinus eerder goedkeurde of die al op de site staan.
// Daarna: "verder producten diensten en website actie oid heel simpel meer focus op die websites" en "Nadruk op veiligheidsscan
// kan misschien wel veel kleiner." Dus de website-actie voorop en breed, de websites zelf eronder, en geen scan in de deuren.

// 4 november 2026 (Marinus): "Als CTA ook in de homepage voorkomen is heel belangrijk want daar gaat het nu het meest om nieuwe
// website maken gratis voor klanten." Een opvallende band direct onder de hero en nog een keer verderop. Een ?ref= in het adres van
// de homepage gaat mee naar de onboarding, zodat ieder een eigen deellink kan gebruiken (socialnow.nl/?ref=ben).
export function WebsiteCTA({ tweede = false }: { tweede?: boolean }) {
  const ref = typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("ref") || "";
  const naar = ref ? `/black-friday?ref=${encodeURIComponent(ref)}` : "/black-friday";
  // 4 november 2026 (avond, Marinus): "Deze mobiele vind ik niks je mag daar nog een website tile van maken misschien is 2 wel vet en
  // focus meer op Gratis veiligheidupdates en websitedemo". Twee echte, live klantwebsites als tegels (geen concepten, geen kWh).
  return <section className={`sn-cta-web h-wrap${tweede ? " is-tweede" : ""}`} aria-label="Gratis veiligheidsupdates en websitedemo">
    <div>
      {/* 12 december 2026 (Marinus): Black Friday is voorbij; de band heet weer gewoon websitedemo, zelfde pagina. */}
      <p className="sn-cta-web-label"><i />Gratis websitedemo</p>
      <h2>Gratis veiligheidsupdates en websitedemo<span className="sn-alg-punt">.</span></h2>
      <p className="sn-cta-web-tekst">Wij houden je website veilig met gratis veiligheidsupdates en maken een demo van je nieuwe website op maat. Zes korte vragen, zonder verplichting.</p>
    </div>
    <Link className="sn-pill" to={naar}><span>Gratis demowebsite aanvragen</span><ArrowUpRight size={17} aria-hidden="true" /></Link>
    <span className="sn-cta-web-beeld" aria-hidden="true">
      <img className="is-een" src="/images/cases/vastiq-desktop.webp" alt="" loading="lazy" decoding="async" />
      <img className="is-twee" src="/images/cases/ilgordo-desktop.webp" alt="" loading="lazy" decoding="async" />
    </span>
  </section>;
}

export default function HomeEnthousiast() {
  return <>
    <section className="sn-alg sn-blij" aria-labelledby="sn-blij-kop">
      <div className="sn-alg-wrap">
        <div className="sn-alg-tekst">
          {/* 3 december 2026 (Marinus): alleen de teksten volgens de kerntekst, in de opmaak van daarvoor. Vervangt
              "End-to-end · Experts en AI", "Een betrouwbare groeipartner." en "Wij helpen je met management en operations."
              De vaste spatie tussen de laatste twee woorden van elke zin voorkomt een weeswoord; de slotpunten
              staan in de tekst, zodat de vertaling ze groen maakt (sn-title-dot).
              4 december 2026 (Marinus): "From first talk, to a healthy company within 3 months." vervangt "From idea to a
              healthy company. Profitable within 3 months.", omdat de kop leidt naar een gesprek inplannen.
              10 december 2026 (Marinus, "Deze is top voor beide"): ondertitel "Experts en AI die samen jouw bedrijf laten
              groeien." vervangt "Wij helpen je AI te implementeren ... vanaf dag één.", gelijk aan het voorblad van de deck. */}
          <p className="sn-alg-label sn-blij-label"><i />AI IN JE BEDRIJF · AI NATIVE VENTURES</p>
          <h1 id="sn-blij-kop">Van eerste gesprek naar een gezond bedrijf.<br />Binnen 3 maanden.</h1>
          <p className="sn-alg-uitleg"><strong>Experts en AI die samen jouw bedrijf laten groeien.</strong></p>
          <div className="sn-alg-acties">
            {/* 4 november 2026 (avond, Marinus): "2e knop hier graag blauw maken ook en eerste knop mag zijn website actie". */}
            {/* 26 november 2026 (Black Friday campagne): de Website-actie heet nu Black Friday Deal. */}
            <Link className="sn-pill" to="/black-friday"><span>Gratis websitedemo</span><ArrowUpRight size={17} aria-hidden="true" /></Link>
            <a className="sn-pill sn-pill-blauw" href={boekingsPlannerUrl}><span>Neem contact op</span><ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          {/* 4 november 2026 (Marinus, bij de lege ruimte onder de knoppen): "Hier moeten weer de shopify logo's etc komen." */}
          <PartnerLogos />
          {/* 3 december 2026 (Marinus): de Google-score onder de logo's, met link naar de reviews op deze pagina. Zie GoogleScore.tsx. */}
          <GoogleScore />
        </div>
        <AtomiumFoto />
      </div>
      <TrustedBy />
    </section>
    {/* 4 november 2026 (avond, Marinus): "De landingspagina is wie wij zijn niet dit en hier moet de connect weer komen met daarna
        mooi de websites, daarna de mooie sliders en mobiele slider etc daarna mag wel die deze". De drie deuren en
        de band direct onder de hero zijn weg; de rest van de homepage staat in Home() in pages.tsx. */}
  </>;
}

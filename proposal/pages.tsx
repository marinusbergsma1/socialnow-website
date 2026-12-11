import "./milo-vragen.css";
import "./hero-c.css";
import "./partner-intro.css";
import "./bereikt.css";
import "./mens-en-ai.css";
import "./vacatures-bento.css";
import "./veiligheid.css";
import "./audit.css";
import "./cases.css";
import "./media-bento.css";
import "./pricing.css";
import "./site-visie.css";
import "./free-website.css";
import "./wereldkaart.css";
import "./resultaten-cijfers.css";
// Opmaak van onderdelen die sinds 11 december 2026 later laden (ProductenPagina, oude homepagesecties): blijft hier statisch,
// in de volgorde van voorheen, zodat de css één bestand blijft.
import "./home-header-approved.css";
import "./home-header-choice.css";
import "./header-bestaand.css";
import "./samen-en-veilig.css";
import "./cases-tegels.css";
import "./header-algemeen.css";
import "./stappenplan.css";
import "./google-score.css";
import "./home-enthousiast.css";
import "./experts-geloof.css";
import "./bento.css";
import "./connect-experts.css";
import "./pixel-infrastructure.css";
import "./home-simple.css";
import "./nieuwe-home.css";
import "./cases-video.css";
import "./webtiles.css";
import React from "react";
import { useLanguage } from "./i18n/context";
import { OnderDeVouw, later } from "./later";
import { HomeHero } from "./NieuweHome";

// 11 december 2026: de homepage volgt het goedgekeurde ontwerp "Local AI and Growth Consultancy, team rechts". In het eerste
// script staat alleen de hero (NieuweHome.tsx); alles daaronder laadt via later() uit NieuweHomeOnder.tsx.
// De vorige homepage (HomeEnthousiast, TeamSlider, Stappenplan, FreeWebsite, CustomerReviews, MediaSliders, FeaturedWork) wordt
// hier niet meer getoond; de bestanden blijven staan. /producten staat sinds vandaag in ProductenPagina.tsx.
const HomeOnder = later(() => import("./NieuweHomeOnder").then((m) => m.default));

export function Home() {
  useLanguage();
  return <div className="nh">
    <HomeHero />
    <OnderDeVouw><HomeOnder /></OnderDeVouw>
  </div>;
}

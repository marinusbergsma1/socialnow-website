import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./proposal/WebsiteProposal";
import { isLanguage, laadWoordenboek, type Language } from "./proposal/i18n/context";
import "./proposal/website.css";
import "./proposal/experience.css";
// Concept zakelijk (5 oktober 2026): als laatste, zodat de overrides winnen.
import "./proposal/concept.css";
import "./proposal/concept-tech.css";
import "./proposal/partner-colors.css";
import "./proposal/language-menu.css";
// 11 oktober 2026: stippenraster over de hele site, als laatste zodat het wint.
import "./proposal/stippen.css";
import "./proposal/knopgroen.css";
import "./proposal/button-design.css";
import { applyChosenLanguage } from "./proposal/i18n/detect";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

function pageLanguage(): Language {
  const match = window.location.pathname.match(/^\/([a-z]{2})(?:\/|$)/);
  return match && isLanguage(match[1]) ? match[1] : "en";
}
function site(language: Language) {
  return (
    <React.StrictMode>
      <BrowserRouter key={language} basename={language === "en" ? "/" : `/${language}`}>
        <App language={language} />
      </BrowserRouter>
    </React.StrictMode>
  );
}
// 30 september 2026 (Marinus: "WIL ECHT INSTANT LOADING"): scripts/prerender.mjs zet de pagina al als
// echte HTML in #root, met de taal in data-prerender. Klopt die taal met de taal van deze bezoeker, dan
// hydrateert React die HTML en is er niets opnieuw te tekenen. Zonder prerender (404) bouwt React de pagina zelf op.
// 3 december 2026 (Marinus: standaard Engels): geen browsertaal en geen landopzoeking meer. De taal staat vast vóór
// het tekenen: het pad, anders een eerder zelf gekozen taal (sn-taal-keuze), anders Engels. Geen wachten op het netwerk.
// Een Duitse of Franse pagina haalt eerst de kern van haar woordenboek op (zie scripts/woordenboek-split.mjs).
async function start() {
  applyChosenLanguage();
  const language = pageLanguage();
  await laadWoordenboek(language, "kern");
  if (rootElement!.dataset.prerender === language) {
    ReactDOM.hydrateRoot(rootElement!, site(language));
    return;
  }
  ReactDOM.createRoot(rootElement!).render(site(language));
}
void start();
// Het lichtgevende stippenveld (golven bij hover en klik) laadt pas als de browser even vrij is: niet in het eerste script.
const stippenLater = () => import("./proposal/stippen").then((m) => m.siteVeld());
if ("requestIdleCallback" in window) requestIdleCallback(() => void stippenLater(), { timeout: 2500 });
else setTimeout(() => void stippenLater(), 1200);

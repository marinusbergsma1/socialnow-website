import { isLanguage, languagePrefix, type Language } from './context';

// 3 december 2026 (Marinus): "EN native, dus standaard Engels. Mijn website, tenzij je Nederlands aangeeft."
// Iedere bezoeker krijgt Engels, ongeacht browsertaal of land. Een andere taal alleen als de bezoeker die zelf aangeeft:
// een taalpad (/nl/, /de/ enz.), de taalknop, of een eerder zelf gekozen taal. Geen landopzoeking meer op het netwerk.
//
// De keuze staat in de cookie sn-taal-keuze. De oude cookie sn-taal telt hier niet meer mee: het welkomstvenster schreef
// die ook bij alleen akkoord geven, met het land dat de oude detectie zelf had gevonden. Daarmee is sn-taal geen
// zekere eigen keuze. sn-taal blijft wel bestaan voor het OS (app.socialnow.nl leest die).
const KEUZE = 'sn-taal-keuze';
const ALTIJD_ENGELS_ZONDER_PAD = true;
const TAALPAD = /^\/(nl|de|fr|es|it|pt|pl|sv|da)(?:\/|$)/;

function writePreference(name: string, value: string) {
  const domain = /(^|\.)socialnow\.nl$/.test(location.hostname) ? '; Domain=.socialnow.nl' : '';
  // 22 oktober 2026: opslag kan geblokkeerd zijn (privémodus, strenge instellingen); dan gewoon zonder onthouden verder.
  try { document.cookie = `${name}=${value}; Path=/; Max-Age=31536000; SameSite=Lax${domain}${location.protocol === 'https:' ? '; Secure' : ''}`; } catch { /* niet onthouden */ }
}

// Alleen aanroepen bij een echte keuze van de bezoeker (taalknop, ander land in het welkomstvenster).
export function rememberLanguage(language: Language) {
  writePreference(KEUZE, language);
  writePreference('sn-taal', language);
}

export function chosenLanguage(): Language | null {
  let saved: string | undefined;
  try { saved = document.cookie.match(/(?:^|;\s*)sn-taal-keuze=([a-z]{2})(?:;|$)/)?.[1]; } catch { /* geen cookies */ }
  return saved && isLanguage(saved) ? saved : null;
}

// Zonder taal in het pad: een eerder zelf gekozen taal wint, anders Engels. Synchroon, vóór de router start.
export function applyChosenLanguage(): void {
  // Een taallink wint altijd, ook een gedeelde link naar een bepaalde taal.
  if (TAALPAD.test(location.pathname)) return;
  // 3 december 2026 (Marinus): "Engels standaard. Je kan m op Nederlands zetten als je wil maar Engels standaard."
  // Zonder taalpad is het altijd Engels, ook met een eerder bewaarde keuze. Nederlands alleen via /nl/ of de taalknop.
  if (ALTIJD_ENGELS_ZONDER_PAD) return;
  const language = chosenLanguage();
  if (language && language !== 'en') {
    // Bijwerken vóór de router start; pagina, query en anker blijven staan.
    history.replaceState(history.state, '', `${languagePrefix(language)}${location.pathname}${location.search}${location.hash}`);
  }
}

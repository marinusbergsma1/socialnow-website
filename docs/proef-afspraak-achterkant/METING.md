# Afspraak-achterkant: tijden voor en na (3 dec 2026)

## Voor (main 26aa90a, live socialnow.nl)

Bron: Vercel-observability, project socialnow-website, route `/api/afspraak`, 18 nov t/m 3 dec 2026.

| Wat | Mediaan |
|---|---|
| GET vrije tijden die de functie bereiken (CDN-miss) | 1.703 ms (dagen 1.430 tot 2.588 ms) |
| POST (vers ophalen en boeken samen) | 2.135 ms (dagen tot 3.498 ms) |
| Aanroep Google Apps Script vanuit de functie | 1.696 ms |
| Melding aan sales.socialnow.nl, waar boeken op wachtte | 2.768 ms |

Losse metingen vanaf deze Mac, 3 dec:
- GET bij CDN-HIT: 0,10 tot 0,21 s (`x-vercel-id fra1::iad1`, de functie draaide in Washington).
- POST slots vers: 1,76 tot 2,15 s. Apps Script rechtstreeks: 1,89 s.

Boeken bestond uit Apps Script (≈2 s, inclusief agenda en Meet-link) plus de melding (2,8 s) achter elkaar.

## Na (deze branch)

Proef met nagebootste Google (300 ms) en melding (2.800 ms, live mediaan):

| Wat | main | branch |
|---|---|---|
| Boeken tot antwoord | 3.102 ms | 302 ms |
| Tweede GET binnen 45 s | 301 ms (weer naar Google) | < 50 ms uit gedeelde opslag |
| GET met opslag van 100 s oud | 301 ms | < 50 ms, verversen op de achtergrond |
| 4 gelijktijdige GET's bij lege opslag | 4 aanvragen naar Google | 1 |

Zie `rood-main-26aa90a.txt` en `groen.txt`. Preview-metingen staan in de PR.

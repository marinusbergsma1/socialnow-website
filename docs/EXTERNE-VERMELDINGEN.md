# Externe vermeldingen voor SocialNow (GEO en SEO)

Lijst voor Marinus, 3 december 2026. Hier is niets aangemeld of verstuurd. Gebruik overal de tekst uit `docs/VASTE-OMSCHRIJVING.md` en exact dezelfde NAP-gegevens (naam, adres, telefoon).

## Eerst: NAP vastleggen

Kies één schrijfwijze en gebruik die overal:

- Naam: **SocialNow** (Google-profiel heet nu "Socialnow"; aanpassen naar SocialNow).
- Adres: Amstelstraat 43G, Amsterdam (zoals op het Google-profiel; controleer postcode en of dit het vestigingsadres in het KvK-register is).
- KvK: 77146301 (handelsnaam van M. Bergsma).
- Website: https://socialnow.nl
- Telefoon en mail: één vast nummer en één adres (bijvoorbeeld info@socialnow.nl).

## Prioriteit 1: opruimen wat AI-machines nu verkeerd citeren

Uit de nulmeting van vandaag:

| Wat | Waar | Actie |
|---|---|---|
| Bing Copilot denkt bij "wie is SocialNow" aan de Social Now conferentie (socialnow.org) | Bing | Bing Places for Business aanmaken of claimen, en de site in Bing Webmaster Tools zetten (IndexNow). Organization-schema met `sameAs` (chat seo-techniek) |
| Twee LinkedIn-bedrijfspagina's: `socialnow-os` en `reclamebureau-socialnow` | LinkedIn | Eén houden (voorstel: socialnow-os hernoemen naar SocialNow), de andere samenvoegen of sluiten via LinkedIn-support |
| LinkedIn-slogan "#1 management system for running YOUR BUSINESS!" | LinkedIn | Vervangen door de korte vaste omschrijving |
| Facebook "Reclamebureau & Internetbureau" | Facebook-pagina | Info en Over aanpassen naar de vaste omschrijving |
| Instagram-bio "trusted growth and cyber security agency" | Instagram | Bio gelijktrekken (kort) |
| Sortlist zegt "4 mensen", oude tekst | sortlist.nl / sortlist.com / sortlist.be | Profiel claimen en bijwerken, cases kWh Garant en VDZ toevoegen |
| Re:Shark noemt Alkmaar | reshark.io | Gegevens corrigeren of verwijderen laten |
| Cylex, CB Insights | cylex.nl, cbinsights.com | Claimen en NAP corrigeren |
| OpenKvK toont oude eenmanszaak "Marinus Bergsma Grafische Vormgeving" | KvK | Handelsnaam SocialNow en omschrijving van de activiteiten in het KvK-register controleren |

## Prioriteit 2: lijstsites waar concurrenten wel staan

Bij "reclamebureau Amsterdam" en "bureau branding en software Amsterdam" haalt AI de namen vooral uit deze gidsen:

- Sortlist (profiel actualiseren, reviews vragen)
- Feedbax
- MarketingXperts
- marketingburos.nl
- The Manifest en Clutch (Engelstalig, voor AI-antwoorden in het Engels)
- DesignRush
- Bedrijvengids van de Telegraaf / Bedrijvenpagina.nl / Openingstijden.com (NAP-consistentie)
- Trustpilot (alleen als er actief reviews komen)

## Prioriteit 3: platforms en partnerpagina's

| Plek | Waarom |
|---|---|
| Google-bedrijfsprofiel | Beschrijving uit VASTE-OMSCHRIJVING.md, categorieën Reclamebureau + Marketingbureau + Websiteontwerper + Softwarebedrijf, foto's (chat google-profiel), diensten en producten invullen, reviews blijven vragen |
| Apple Business Connect | Apple Maps en Siri gebruiken dit voor bedrijfsvragen |
| Bing Places | zie boven |
| Odoo partnerpagina | Als SocialNow Odoo-partner is: vermelding op odoo.com/partners met link naar socialnow.nl. Odoo noemen als ERP-software |
| Shopify Partners Directory | Als SocialNow Shopify-partner is |
| Salesforce AppExchange / Adobe | Alleen als er een echt partnerschap is; logo's staan nu op de homepage |
| Attesso | Wederzijdse link: attesso.com noemt SocialNow als partner |
| Komen Consultancy / VASTIQ | Link "website door SocialNow" in de footer van vastiq.ai |
| Klantsites | "Website door SocialNow" in de footer van kwhgarant.nl, ilgordo.nl, divinemachines.nl, vdz-brigade.nl (alleen met akkoord van de klant) |
| Wikidata | Item voor SocialNow met KvK, website, oprichter en sameAs; AI-modellen gebruiken Wikidata als feitenbron. Alleen feitelijke gegevens |
| Crunchbase | Gratis bedrijfsprofiel met oprichtingsjaar 2021 en oprichter; Copilot vond nu geen oprichter of jaar |
| GitHub-organisatie | Optioneel, met link naar de site |

## Prioriteit 4: eigen content buiten de site

- LinkedIn-artikel of post per case met hetzelfde citeerbare cijfer als op de site (kWh Garant 100 leads in de eerste week; VDZ € 100.000 omzet in één maand).
- Lezingen (SEC Brussels, Talland Hoorn): vraag de organisatoren om een sprekerspagina met link naar socialnow.nl en de vaste omschrijving.
- Persbericht of vermelding in vakmedia (Emerce, Frankwatching, MarketingTribune) over het gratis OS; AI-overzichten citeren vakmedia vaker dan bedrijfssites.

## Op de site zelf (niet in deze PR)

- `socialnow.nl/connect`: titel en description zijn aangepast in feat/seo-techniek-20261203. De pagina zelf zegt nog groot "Coming November 15th" (keuze van Marinus op 19 oktober, bewaakt door `scripts/check-aanbod.mjs`). Besluit nodig: na 15 november vervangen door de vaste uitleg van Connect.
- Google AI-overzicht noemt nog "€20 per maand" uit de oude pagina "OS-prijzen". /prijzen geeft al een 308 naar /diensten#prijzen en valt vanzelf uit de index.
- De link naar de LinkedIn-bedrijfspagina in de voettekst gaf een 404 (gemeld door seo-techniek). Na het samenvoegen van de twee LinkedIn-pagina's de juiste URL doorgeven, samen met de URL van het Google-profiel, zodat beide in `sameAs` komen.
- /nl/diensten toont volgens de nulmeting weer pakketten van €3.000 tot €5.000 per maand, terwijl sinds 6 november alles op aanvraag is. Ook `scripts/check-prijzen-op-aanvraag.mjs` is op main rood. Besluit nodig van Marinus.
- De AI-verklaring en de OS-pagina noemen AI-leveranciers bij naam; het Engelse Google AI-overzicht neemt die namen over. Besluit nodig: juridisch kan het nodig zijn ze in de AI-verklaring te noemen.

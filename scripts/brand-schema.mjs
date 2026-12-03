// Pure JSON-LD factory. Integration belongs to postbuild/localize-build.
// English uses unprefixed paths; the other nine languages use /<language>.
const BASE = 'https://socialnow.nl';
// Organization-omschrijving: de eerste twee alinea's van de kerntekst van Marinus (KERNTEKST-20261203.md, 3 december 2026).
// Vestigingsadres zoals in de voettekst en het Google-bedrijfsprofiel. sameAs: alleen profielen die de site zelf
// linkt en die bestaan (LinkedIn-bedrijfspagina gaf op 3 december 2026 een 404 en staat er daarom niet in).
const ADDRESS = { '@type': 'PostalAddress', streetAddress: 'Amstelstraat 43G', postalCode: '1017 DA', addressLocality: 'Amsterdam', addressRegion: 'Noord-Holland', addressCountry: 'NL' };
const SAME_AS = ['https://www.instagram.com/socialnow.nl/'];
const ROUTES = ['/', '/het-os', '/team', '/diensten', '/prijzen', '/contact', '/vacatures'];
const COPY = {
  en: {
    pages: ['SocialNow', 'SocialNow OS', 'People and partners', 'Services', 'Pricing', 'Contact', 'Work with SocialNow'],
    organization: 'We help you implement AI in your company and help you found healthy new companies that work AI native, profitable within three months. Your business runs. That leaves two questions. Where can AI improve your current business? And which new company could you build next to it?',
    software: 'Your personal SocialNow Operation and Management System brings operations, connections, advertising and sales together, custom where you need it and with local AI where possible.',
    serviceName: 'Custom OS',
    service: 'Your personal SocialNow Operation and Management System brings operations, connections, advertising and sales together, custom where you need it and with local AI where possible. Price on request.',
  },
  nl: {
    pages: ['SocialNow', 'SocialNow OS', 'Mensen en partners', 'Diensten', 'Prijzen', 'Contact', 'Werken met SocialNow'],
    organization: 'Wij helpen je AI in je bedrijf te implementeren en helpen je gezonde nieuwe bedrijven op te richten die AI native werken, winstgevend binnen drie maanden. Je bedrijf draait. Dan blijven er twee vragen over. Waar kan AI je huidige bedrijf verbeteren? En welk nieuw bedrijf zou je ernaast kunnen bouwen?',
    software: 'Je persoonlijke SocialNow Operation and Management System brengt operations, koppelingen, advertenties en sales samen, met maatwerk waar nodig en lokale AI waar mogelijk.',
    serviceName: 'OS op maat',
    service: 'Je persoonlijke SocialNow Operation and Management System brengt operations, koppelingen, advertenties en sales samen, met maatwerk waar nodig en lokale AI waar mogelijk. Prijs op aanvraag.',
  },
  de: {
    pages: ['SocialNow', 'SocialNow OS', 'Menschen und Partner', 'Leistungen', 'Preise', 'Kontakt', 'Mit SocialNow arbeiten'],
    organization: 'Wir helfen dir, KI in deinem Unternehmen einzuführen, und helfen dir, gesunde neue Unternehmen zu gründen, die AI native arbeiten und innerhalb von drei Monaten profitabel sind. Dein Unternehmen läuft. Bleiben zwei Fragen. Wo kann KI dein heutiges Unternehmen verbessern? Und welches neue Unternehmen könntest du daneben aufbauen?',
    software: 'Dein persönliches SocialNow Operation and Management System vereint Abläufe, Verbindungen, Werbung und Vertrieb, mit Maßarbeit wo nötig und lokaler KI wo möglich.',
    serviceName: 'Individuelles OS',
    service: 'Dein persönliches SocialNow Operation and Management System vereint Abläufe, Verbindungen, Werbung und Vertrieb, mit Maßarbeit wo nötig und lokaler KI wo möglich. Preis auf Anfrage.',
  },
  fr: {
    pages: ['SocialNow', 'SocialNow OS', 'Personnes et partenaires', 'Services', 'Tarifs', 'Contact', 'Travailler avec SocialNow'],
    organization: 'Nous vous aidons à intégrer l’IA dans votre entreprise et à fonder de nouvelles entreprises saines qui fonctionnent en AI native, rentables en trois mois. Votre entreprise tourne. Il reste deux questions. Où l’IA peut-elle améliorer votre activité actuelle ? Et quelle nouvelle entreprise pourriez-vous créer à côté ?',
    software: 'Votre SocialNow Operation and Management System personnel réunit opérations, connexions, publicité et ventes, sur mesure si nécessaire et avec une IA locale si possible.',
    serviceName: 'OS sur mesure',
    service: 'Votre SocialNow Operation and Management System personnel réunit opérations, connexions, publicité et ventes, sur mesure si nécessaire et avec une IA locale si possible. Prix sur demande.',
  },
  es: {
    pages: ['SocialNow', 'SocialNow OS', 'Personas y socios', 'Servicios', 'Precios', 'Contacto', 'Trabajar con SocialNow'],
    organization: 'Te ayudamos a implantar la IA en tu empresa y a fundar nuevas empresas sanas que trabajan AI native, rentables en tres meses. Tu negocio funciona. Quedan dos preguntas. ¿Dónde puede la IA mejorar tu negocio actual? ¿Y qué nueva empresa podrías construir a su lado?',
    software: 'Tu SocialNow Operation and Management System personal une operaciones, conexiones, publicidad y ventas, a medida donde haga falta y con IA local donde sea posible.',
    serviceName: 'OS a medida',
    service: 'Tu SocialNow Operation and Management System personal une operaciones, conexiones, publicidad y ventas, a medida donde haga falta y con IA local donde sea posible. Precio bajo consulta.',
  },
  it: {
    pages: ['SocialNow', 'SocialNow OS', 'Persone e partner', 'Servizi', 'Prezzi', 'Contatti', 'Lavorare con SocialNow'],
    organization: 'Ti aiutiamo a introdurre l’IA nella tua azienda e a fondare nuove aziende sane che lavorano AI native, redditizie entro tre mesi. La tua azienda funziona. Restano due domande. Dove può l’IA migliorare la tua attività attuale? E quale nuova azienda potresti costruire accanto?',
    software: 'Il tuo SocialNow Operation and Management System personale riunisce operazioni, collegamenti, pubblicità e vendite, su misura dove serve e con IA locale dove possibile.',
    serviceName: 'OS su misura',
    service: 'Il tuo SocialNow Operation and Management System personale riunisce operazioni, collegamenti, pubblicità e vendite, su misura dove serve e con IA locale dove possibile. Prezzo su richiesta.',
  },
  pt: {
    pages: ['SocialNow', 'SocialNow OS', 'Pessoas e parceiros', 'Serviços', 'Preços', 'Contacto', 'Trabalhar com a SocialNow'],
    organization: 'Ajudamos a implementar IA na sua empresa e a fundar novas empresas saudáveis que trabalham AI native, rentáveis em três meses. O seu negócio funciona. Ficam duas perguntas. Onde pode a IA melhorar o seu negócio atual? E que nova empresa poderia construir ao lado?',
    software: 'O seu SocialNow Operation and Management System pessoal junta operações, ligações, publicidade e vendas, à medida onde precisa e com IA local sempre que possível.',
    serviceName: 'OS à medida',
    service: 'O seu SocialNow Operation and Management System pessoal junta operações, ligações, publicidade e vendas, à medida onde precisa e com IA local sempre que possível. Preço sob consulta.',
  },
  pl: {
    pages: ['SocialNow', 'SocialNow OS', 'Ludzie i partnerzy', 'Usługi', 'Ceny', 'Kontakt', 'Współpraca z SocialNow'],
    organization: 'Pomagamy wdrożyć AI w Twojej firmie i zakładać zdrowe nowe firmy, które działają AI native i są rentowne w ciągu trzech miesięcy. Twoja firma działa. Zostają dwa pytania. Gdzie AI może ulepszyć Twój obecny biznes? I jaką nową firmę mógłbyś zbudować obok?',
    software: 'Twój osobisty SocialNow Operation and Management System łączy operacje, integracje, reklamę i sprzedaż, na miarę tam, gdzie trzeba, i z lokalnym AI, gdzie to możliwe.',
    serviceName: 'OS na miarę',
    service: 'Twój osobisty SocialNow Operation and Management System łączy operacje, integracje, reklamę i sprzedaż, na miarę tam, gdzie trzeba, i z lokalnym AI, gdzie to możliwe. Cena na zapytanie.',
  },
  sv: {
    pages: ['SocialNow', 'SocialNow OS', 'Människor och partner', 'Tjänster', 'Priser', 'Kontakt', 'Arbeta med SocialNow'],
    organization: 'Vi hjälper dig att införa AI i ditt företag och att grunda friska nya företag som arbetar AI native, lönsamma inom tre månader. Ditt företag rullar. Då återstår två frågor. Var kan AI förbättra din nuvarande verksamhet? Och vilket nytt företag skulle du kunna bygga bredvid?',
    software: 'Ditt personliga SocialNow Operation and Management System samlar verksamhet, kopplingar, annonsering och försäljning, skräddarsytt där det behövs och med lokal AI där det går.',
    serviceName: 'Skräddarsytt OS',
    service: 'Ditt personliga SocialNow Operation and Management System samlar verksamhet, kopplingar, annonsering och försäljning, skräddarsytt där det behövs och med lokal AI där det går. Pris på förfrågan.',
  },
  da: {
    pages: ['SocialNow', 'SocialNow OS', 'Mennesker og partnere', 'Ydelser', 'Priser', 'Kontakt', 'Arbejd med SocialNow'],
    organization: 'Vi hjælper dig med at indføre AI i din virksomhed og med at stifte sunde nye virksomheder, der arbejder AI native, rentable inden for tre måneder. Din virksomhed kører. Så er der to spørgsmål tilbage. Hvor kan AI forbedre din nuværende forretning? Og hvilken ny virksomhed kunne du bygge ved siden af?',
    software: 'Dit personlige SocialNow Operation and Management System samler drift, forbindelser, annoncering og salg, skræddersyet hvor det er nødvendigt og med lokal AI hvor muligt.',
    serviceName: 'Skræddersyet OS',
    service: 'Dit personlige SocialNow Operation and Management System samler drift, forbindelser, annoncering og salg, skræddersyet hvor det er nødvendigt og med lokal AI hvor muligt. Pris på forespørgsel.',
  },
};

/**
 * Return a fresh graph for an unprefixed route and supported language.
 * Other routes/languages return null: callers must not publish this brand graph
 * on cases, articles, private routes, or unknown language variants.
 * Prices are emitted only on routes with visible OS pricing. Keep the visible
 * copy and this module in sync; this factory does not inspect rendered pages.
 */
export function brandGraph(route, language = 'en') {
  if (!ROUTES.includes(route) || !Object.hasOwn(COPY, language)) return null;

  const copy = COPY[language];
  const prefix = language === 'en' ? '' : `/${language}`;
  const canonical = `${BASE}${prefix}${route}`;
  const localized = path => `${BASE}${prefix}${path}`;
  const organization = { '@id': `${BASE}/#organization` };
  const website = { '@id': `${BASE}/#website` };
  const software = { '@id': `${BASE}/#software` };
  const service = { '@id': `${BASE}/#custom-os` };
  const subjects = route === '/het-os' ? [software]
    : route === '/diensten' ? [service]
    : route === '/prijzen' ? [software, service]
    : route === '/' ? [organization, software, service]
    : [organization];

  const application = {
    '@type': 'SoftwareApplication',
    ...software,
    name: 'SocialNow OS',
    url: localized('/het-os'),
    description: copy.software,
    applicationCategory: 'BusinessApplication',
    publisher: { ...organization },
  };

  // 18 oktober 2026 (Marinus): geen bedragen in structured data. Prijzen pas na een account; /prijzen toont het aanbod.

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        ...organization,
        name: 'SocialNow',
        legalName: 'M. Bergsma h.o.d.n. SocialNow',
        identifier: { '@type': 'PropertyValue', propertyID: 'KvK', value: '77146301' },
        url: `${BASE}/`,
        logo: { '@type': 'ImageObject', url: `${BASE}/icon-512.png`, width: 512, height: 512 },
        image: `${BASE}/images/og-socialnow.jpg`,
        description: copy.organization,
        slogan: 'Human Connection. Powered by AI Technology.',
        address: { ...ADDRESS },
        sameAs: [...SAME_AS],
      },
      // 3 december 2026 (seo-techniek): het bedrijfsprofiel in Google ("Socialnow", Reclamebureau in Amsterdam) als
      // ProfessionalService met hetzelfde adres. Bewust GEEN aggregateRating of review: sterren op je eigen bedrijf
      // zijn self-serving reviews volgens de richtlijnen van Google en geven geen rich result.
      {
        '@type': 'ProfessionalService',
        '@id': `${BASE}/#localbusiness`,
        name: 'SocialNow',
        url: `${BASE}/`,
        logo: `${BASE}/icon-512.png`,
        image: `${BASE}/images/og-socialnow.jpg`,
        description: copy.organization,
        address: { ...ADDRESS },
        areaServed: 'NL',
        parentOrganization: { ...organization },
        sameAs: [...SAME_AS],
      },
      {
        '@type': 'WebSite',
        ...website,
        name: 'SocialNow',
        url: `${BASE}/`,
        inLanguage: Object.keys(COPY),
        publisher: { ...organization },
      },
      {
        '@type': 'WebPage',
        '@id': `${canonical}#webpage`,
        name: copy.pages[ROUTES.indexOf(route)],
        url: canonical,
        inLanguage: language,
        isPartOf: { ...website },
        publisher: { ...organization },
        about: subjects,
        ...(subjects.length === 1 ? { mainEntity: { ...subjects[0] } } : {}),
      },
      {
        '@type': 'Service',
        ...service,
        name: copy.serviceName,
        url: localized('/diensten'),
        description: copy.service,
        provider: { ...organization },
      },
      application,
    ],
  };
}

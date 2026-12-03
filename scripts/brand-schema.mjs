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
    software: 'SocialNow OS brings customer-friendly products together in one easy-to-use Operation & Management system, with personal contact and independent partners.',
    serviceName: 'Custom OS',
    service: 'A custom Operation & Management system for your business. SocialNow organizes and pays independent partners, with one point of contact, attention to quality and personal contact. Price on request.',
  },
  nl: {
    pages: ['SocialNow', 'SocialNow OS', 'Mensen en partners', 'Diensten', 'Prijzen', 'Contact', 'Werken met SocialNow'],
    organization: 'Wij helpen je AI in je bedrijf te implementeren en helpen je gezonde nieuwe bedrijven op te richten die AI native werken, winstgevend binnen drie maanden. Je bedrijf draait. Dan blijven er twee vragen over. Waar kan AI je huidige bedrijf verbeteren? En welk nieuw bedrijf zou je ernaast kunnen bouwen?',
    software: 'SocialNow OS brengt klantvriendelijke producten samen in één gebruiksvriendelijk Operation & Management-systeem, met persoonlijk contact en zelfstandige partners.',
    serviceName: 'OS op maat',
    service: 'Een Operation & Management-systeem op maat voor je bedrijf. SocialNow organiseert en betaalt zelfstandige partners, met één aanspreekpunt, aandacht voor kwaliteit en persoonlijk contact. Prijs op aanvraag.',
  },
  de: {
    pages: ['SocialNow', 'SocialNow OS', 'Menschen und Partner', 'Leistungen', 'Preise', 'Kontakt', 'Mit SocialNow arbeiten'],
    organization: 'Wir helfen dir, KI in deinem Unternehmen einzuführen, und helfen dir, gesunde neue Unternehmen zu gründen, die AI native arbeiten und innerhalb von drei Monaten profitabel sind. Dein Unternehmen läuft. Bleiben zwei Fragen. Wo kann KI dein heutiges Unternehmen verbessern? Und welches neue Unternehmen könntest du daneben aufbauen?',
    software: 'SocialNow OS vereint kundenfreundliche Produkte in einem benutzerfreundlichen Operation & Management-System, mit persönlichem Kontakt und selbstständigen Partnern.',
    serviceName: 'Individuelles OS',
    service: 'Ein individuelles Operation & Management-System für Ihr Unternehmen. SocialNow organisiert und bezahlt selbstständige Partner, mit einem Ansprechpartner, Qualitätsbewusstsein und persönlichem Kontakt. Preis auf Anfrage.',
  },
  fr: {
    pages: ['SocialNow', 'SocialNow OS', 'Personnes et partenaires', 'Services', 'Tarifs', 'Contact', 'Travailler avec SocialNow'],
    organization: 'Nous vous aidons à intégrer l’IA dans votre entreprise et à fonder de nouvelles entreprises saines qui fonctionnent en AI native, rentables en trois mois. Votre entreprise tourne. Il reste deux questions. Où l’IA peut-elle améliorer votre activité actuelle ? Et quelle nouvelle entreprise pourriez-vous créer à côté ?',
    software: 'SocialNow OS réunit des produits adaptés aux clients dans un système Operation & Management facile à utiliser, avec un contact personnel et des partenaires indépendants.',
    serviceName: 'OS sur mesure',
    service: 'Un système Operation & Management sur mesure pour votre entreprise. SocialNow organise et rémunère les partenaires indépendants, avec un interlocuteur unique, le souci de la qualité et un contact personnel. Prix sur demande.',
  },
  es: {
    pages: ['SocialNow', 'SocialNow OS', 'Personas y socios', 'Servicios', 'Precios', 'Contacto', 'Trabajar con SocialNow'],
    organization: 'Te ayudamos a implantar la IA en tu empresa y a fundar nuevas empresas sanas que trabajan AI native, rentables en tres meses. Tu negocio funciona. Quedan dos preguntas. ¿Dónde puede la IA mejorar tu negocio actual? ¿Y qué nueva empresa podrías construir a su lado?',
    software: 'SocialNow OS reúne productos pensados para los clientes en un sistema Operation & Management fácil de usar, con atención personal y socios independientes.',
    serviceName: 'OS a medida',
    service: 'Un sistema Operation & Management a medida para tu empresa. SocialNow organiza y paga a los socios independientes, con un único interlocutor, atención a la calidad y contacto personal. Precio bajo consulta.',
  },
  it: {
    pages: ['SocialNow', 'SocialNow OS', 'Persone e partner', 'Servizi', 'Prezzi', 'Contatti', 'Lavorare con SocialNow'],
    organization: 'Ti aiutiamo a introdurre l’IA nella tua azienda e a fondare nuove aziende sane che lavorano AI native, redditizie entro tre mesi. La tua azienda funziona. Restano due domande. Dove può l’IA migliorare la tua attività attuale? E quale nuova azienda potresti costruire accanto?',
    software: 'SocialNow OS riunisce prodotti pensati per i clienti in un sistema Operation & Management facile da usare, con contatto personale e partner indipendenti.',
    serviceName: 'OS su misura',
    service: 'Un sistema Operation & Management su misura per la tua azienda. SocialNow organizza e paga i partner indipendenti, con un unico referente, attenzione alla qualità e contatto personale. Prezzo su richiesta.',
  },
  pt: {
    pages: ['SocialNow', 'SocialNow OS', 'Pessoas e parceiros', 'Serviços', 'Preços', 'Contacto', 'Trabalhar com a SocialNow'],
    organization: 'Ajudamos a implementar IA na sua empresa e a fundar novas empresas saudáveis que trabalham AI native, rentáveis em três meses. O seu negócio funciona. Ficam duas perguntas. Onde pode a IA melhorar o seu negócio atual? E que nova empresa poderia construir ao lado?',
    software: 'O SocialNow OS reúne produtos pensados para os clientes num sistema Operation & Management fácil de utilizar, com contacto pessoal e parceiros independentes.',
    serviceName: 'OS à medida',
    service: 'Um sistema Operation & Management à medida da sua empresa. A SocialNow organiza e paga aos parceiros independentes, com um único interlocutor, atenção à qualidade e contacto pessoal. Preço sob consulta.',
  },
  pl: {
    pages: ['SocialNow', 'SocialNow OS', 'Ludzie i partnerzy', 'Usługi', 'Ceny', 'Kontakt', 'Współpraca z SocialNow'],
    organization: 'Pomagamy wdrożyć AI w Twojej firmie i zakładać zdrowe nowe firmy, które działają AI native i są rentowne w ciągu trzech miesięcy. Twoja firma działa. Zostają dwa pytania. Gdzie AI może ulepszyć Twój obecny biznes? I jaką nową firmę mógłbyś zbudować obok?',
    software: 'SocialNow OS łączy produkty przyjazne klientom w jeden łatwy w użyciu system Operation & Management, z osobistym kontaktem i niezależnymi partnerami.',
    serviceName: 'OS na miarę',
    service: 'System Operation & Management dostosowany do Twojej firmy. SocialNow organizuje i opłaca niezależnych partnerów, zapewniając jedną osobę do kontaktu, dbałość o jakość i osobisty kontakt. Cena na zapytanie.',
  },
  sv: {
    pages: ['SocialNow', 'SocialNow OS', 'Människor och partner', 'Tjänster', 'Priser', 'Kontakt', 'Arbeta med SocialNow'],
    organization: 'Vi hjälper dig att införa AI i ditt företag och att grunda friska nya företag som arbetar AI native, lönsamma inom tre månader. Ditt företag rullar. Då återstår två frågor. Var kan AI förbättra din nuvarande verksamhet? Och vilket nytt företag skulle du kunna bygga bredvid?',
    software: 'SocialNow OS samlar kundvänliga produkter i ett användarvänligt Operation & Management-system, med personlig kontakt och självständiga partner.',
    serviceName: 'Skräddarsytt OS',
    service: 'Ett skräddarsytt Operation & Management-system för ditt företag. SocialNow organiserar och betalar självständiga partner, med en kontaktperson, fokus på kvalitet och personlig kontakt. Pris på förfrågan.',
  },
  da: {
    pages: ['SocialNow', 'SocialNow OS', 'Mennesker og partnere', 'Ydelser', 'Priser', 'Kontakt', 'Arbejd med SocialNow'],
    organization: 'Vi hjælper dig med at indføre AI i din virksomhed og med at stifte sunde nye virksomheder, der arbejder AI native, rentable inden for tre måneder. Din virksomhed kører. Så er der to spørgsmål tilbage. Hvor kan AI forbedre din nuværende forretning? Og hvilken ny virksomhed kunne du bygge ved siden af?',
    software: 'SocialNow OS samler kundevenlige produkter i ét brugervenligt Operation & Management-system, med personlig kontakt og selvstændige partnere.',
    serviceName: 'Skræddersyet OS',
    service: 'Et skræddersyet Operation & Management-system til din virksomhed. SocialNow organiserer og betaler selvstændige partnere, med én kontaktperson, fokus på kvalitet og personlig kontakt. Pris på forespørgsel.',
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

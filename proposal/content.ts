import { CLAIM_URL } from "./os-entry";
// 11 oktober 2026: `projects` staat in ./projecten (niet in het eerste script).
// 28 september 2026 (Marinus): zakelijkere functies, zoals "Head of".
// 5 oktober 2026 (Marinus): "graag bij iedereen Linkedin doorlink". Alleen profielen die zeker van deze persoon zijn
// (teamonderzoek 4 en 5 oktober); bij de rest volgt de link zodra de juiste URL bevestigd is.
export const people: { name: string; role: string; image: string; linkedin?: string; sinds?: string; description?: string; quote?: string; instagram?: string }[] = [
  // 6 november 2026 (Marinus): Yvo Overhoff en Maurits Poppelaars van Signal Flow Systems komen erbij in een eigen tak
  // Lead Flow optimisation onder ERP & CRM. Titels: optie 2 (Lead Flow Engineer en Lead Flow Analyst).
  { name: "Yvo Overhoff", role: "Lead Flow Engineer · Signal Flow", image: "Yvo-Overhoff.webp", sinds: "2026-11-06" },
  { name: "Maurits Poppelaars", role: "Lead Flow Analyst · Signal Flow", image: "Maurits-Poppelaars.webp", sinds: "2026-11-06" },
  // 23 oktober 2026 (Marinus): Gijsbert Westeneng is onze nieuwe aanwinst, Full-Stack AI Engineer, bij SocialNow Connect. Nieuwste aanwinst vooraan.
  { name: "Gijsbert Westeneng", role: "Full-Stack AI Engineer", image: "Gijsbert-Westeneng.webp", linkedin: "https://www.linkedin.com/in/gijsbert-westeneng-804172155/", sinds: "2026-10-23" },
  { name: "Thomas Huijsmans", role: "AI Strategy & Consulting", linkedin: "https://www.linkedin.com/in/thomashuijsmans/", image: "Thomas-Huijsmans.webp", sinds: "2026-10-14" },
  // 19 oktober 2026 (Marinus): "Hossam moet er wel in maar beter op zijn plek gewoon beter in het veld." Eigen uitsnede, hoofd en schouders.
  { name: "Hossam Hassan", role: "Brand and Marketing Consultant", linkedin: "https://www.linkedin.com/in/hossam-hassan-abdelrehim/", image: "Hossam-Hassan-portret.webp", sinds: "2026-10-14" },
  { name: "Albert Deltour", role: "Partner ELT Live", image: "Albert-Deltour.webp", linkedin: "https://www.linkedin.com/in/albert-deltour-020a8438/", sinds: "2026-10-07" },
  {
    name: "Marinus Bergsma",
    role: "Founder & CEO",
    image: "marinus-profiel-blauw.webp",
    linkedin: "https://www.linkedin.com/in/marinus-bergsma-20b81a144/",
  },
  { name: "Jos Hollenberg", role: "Head of Meta Ads", image: "Jos-Hollenberg-1.webp" },
  {
    name: "Sergio Jovovic",
    // 28 september 2026 (Marinus): Sergio staat ook bij Meta Ads. 19 oktober 2026 (Marinus): "Maak Sergio Head of meta ads".
    role: "Head of Meta Ads",
    image: "Sergio-Jovovic.webp",
    linkedin: "https://www.linkedin.com/in/sergio-jovovic-203483220/",
  },
  {
    name: "Carmel Boon",
    role: "Head of Video Production",
    image: "Carmel-Boon-V2.webp",
    linkedin: "https://www.linkedin.com/in/carmel-boon-984940136/",
  },
  { name: "Jelle Ursem", role: "Videograaf", image: "Jelle-Ursem.webp", instagram: "https://www.instagram.com/jelleursem/", sinds: "2026-10-12" },
  {
    name: "Sam van der Sluis",
    role: "Lead Videographer",
    image: "Sam-van-der-Sluis.webp",
    linkedin: "https://www.linkedin.com/in/sam-van-der-sluis-740781199/",
  },
  {
    name: "Emma Peperkamp",
    role: "Lead Photographer",
    image: "Emma-Peperkamp-V2.webp",
  },
  { name: "Femke Oostendorp", role: "Fotograaf · Femke’s Fotografie", image: "Femke-Oostendorp.webp", instagram: "https://www.instagram.com/femkes_fotografie/", sinds: "2026-10-08" },
  { name: "Isa Zoer", role: "UGC & Content Creation · Social Media", image: "Isa-Zoer.jpg", sinds: "2026-10-12" },
  { name: "Nick van Keulen", role: "Head of Google Ads & Search", image: "Nick-VK.webp", linkedin: "https://www.linkedin.com/in/nick-van-keulen-nl/" },
  // 25 september 2026 (Marinus): nieuw teamlid.
  { name: "Elian Coellar", role: "Head of Private Partnerships", image: "Elian-Coellar-2026-09-26.webp" },
  // 3 november 2026 (Marinus): "meer weg van de standaard sales en meer iedereen focus op Partnership. Fabiana mag wel Head
  // of new Partnerships worden."
  { name: "Fabiana Abauna", role: "Head of New Partnerships", image: "Fabiana-Abauna.webp", sinds: "2026-11-03" },
  // 4 november 2026 (Marinus): Ben Sterckx erbij als Sales & Partnerships, in de groep Partnerships naast Fabiana.
  // 4 november 2026 (Marinus): de eerste titel van Ben was geen goede titel; Ben is Partnership Manager België.
  { name: "Ben Sterckx", role: "Partnership Manager België", image: "Ben-Sterckx.webp", linkedin: "https://www.linkedin.com/in/bensterckx/", sinds: "2026-11-04" },
  // 28 september 2026 (Marinus): Sid, Steef en Michelle krijgen betalingen met AI erbij.
  // Sid komt van zijn eigen bedrijf Attesso (linkedin.com/company/attesso).
  {
    name: "Sid van Kalken",
    role: "Head of Web Development & AI Payments · Attesso",
    image: "sid-attesso.webp",
    linkedin: "https://www.linkedin.com/in/sid-van-kalken-65b486223/",
  },
  // 1 oktober 2026 (Marinus): Douwe Kramer, co-founder van Attesso, met Sid het Attesso-team naast Marinus en Steef.
  // 4 november 2026 (Marinus): "DOUWE heb ik een andere functie gegeven." Zijn titel komt uit de mailfooter (MAIL.html, 28 okt).
  {
    name: "Douwe Kramer",
    role: "AI & Data Engineer",
    image: "Douwe-Kramer-attesso.webp",
    linkedin: "https://www.linkedin.com/in/douwe-kramer-attesso/",
    sinds: "2026-10-01",
  },
  // 4 oktober 2026 (Marinus): "Ai payment hoort niet bij Steef en Michelle." Alleen Sid (Attesso) houdt AI Payments.
  {
    name: "Steef Komen",
    role: "Partner · Head of Finance & Data",
    image: "Steef-Komen.webp",
    linkedin: "https://www.linkedin.com/in/steef-komen-60632236/",
  },
  {
    name: "Michelle Yang",
    role: "Head of Supply Chain & Operations",
    image: "Michelle-Yang-kantoor.webp",
  },
  // 30 september 2026 (Marinus): nieuw teamlid. 12 oktober 2026 weggehaald; 23 oktober 2026 (Marinus): "Tristan mag er ook weer bij."
  { name: "Tristan Slobben", role: "Data & AI Engineer", image: "Tristan-Slobben.webp", linkedin: "https://www.linkedin.com/in/tristan-slobben-105056159/", sinds: "2026-09-30" },
  // 3 oktober 2026 (Marinus): nieuwe teamleden. 28 oktober 2026 (Marinus): "Youri is Client Relations Manager."
  { name: "Antony Soosaipillaj", role: "Full-Stack AI Developer", image: "Antony-Soosaipillaj.webp", sinds: "2026-10-03" },
  { name: "Ruben Spyckerelle", linkedin: "https://www.linkedin.com/in/ruben-spyckerelle/", role: "B2B Appointment Setting · Benelux & DACH", image: "Ruben.webp", description: "Gekwalificeerde afspraken in je agenda.", quote: "Ik bel, zodat jij het niet hoeft te doen.", sinds: "2026-10-12" },
  { name: "Aron", role: "Senior Sales", image: "Aren.webp", sinds: "2026-10-03" },
  { name: "Youri van der Donk", role: "Client Relations Manager", image: "Youri-van-der-Donk.webp", sinds: "2026-10-03" },
  { name: "Isaak Munster", role: "Business Coach", image: "Isaak-Munster.webp", sinds: "2026-10-03" },
  // 3 oktober 2026 (Marinus): "Zet de rest er ook op". Pieter stond klaar op feat/team-pieter-20261001.
  { name: "Pieter Bergsma", role: "Multi sales business owner", image: "Pieter-Bergsma.webp", sinds: "2026-10-03" },
  { name: "Pepijn Bos", role: "Art Director · Bos Design", image: "Pepijn-Bos.webp", sinds: "2026-10-03" },
  { name: "Armando van Bruggen", role: "Designer · Bruggn Design", image: "Armando-van-Bruggen.webp", linkedin: "https://www.linkedin.com/in/armando-van-bruggen-116ba820b/", sinds: "2026-10-03" },
  // 5 oktober 2026 (Marinus): "HIJ MOET OOK BIJ HET TEAM EN BIJ NEW PARTNER." Steven Goudsblom doet het vermogensbeheer.
  // 3 december 2026 (kerntekst): de partners zijn ETHUX, Attesso, SignalFlow en Komen Consultancy; zijn bedrijf staat niet meer op de site.
  { name: "Steven Goudsblom", role: "New partner · Wealth management", image: "Steven-Goudsblom.webp", linkedin: "https://www.linkedin.com/in/steven-goudsblom-bb3ab0197/", sinds: "2026-10-05" },
  // 10 oktober 2026 (Marinus): Daniel Schotman (Creator Code, content agency en personal branding) erbij, "Hoeft niet groot".
  // Nog geen LinkedIn bevestigd; in het track record linkt zijn naam naar instagram.com/danielschotman.
  { name: "Daniel Schotman", role: "Content & Personal Branding · Creator Code", image: "Daniel-Schotman.webp", sinds: "2026-10-10" },
];
// De vakgebieden van Connect met hun mensen, in de volgorde van de homepage en /team.
export const expertGroepen = [
  // 3 december 2026 (Marinus, bij het losse blok Strategy & guidance met alleen Hossam): "Deze ook graag weg zo appart." en "Verwerk
  // gewoon bij de rest." Albert staat in de Directie; Hossam (Brand and Marketing Consultant) staat nu bij Ads & search.
  { name: "AI development", members: ["Gijsbert Westeneng", "Tristan Slobben", "Douwe Kramer", "Thomas Huijsmans"] },
  { name: "Web development", members: ["Sid van Kalken", "Antony Soosaipillaj"] },
  // 6 november 2026 (Marinus): "Finance & operations Moet Wealth Management zijn en zet onder erp en Cybersecurity".
  { name: "Wealth Management", members: ["Steef Komen", "Michelle Yang", "Steven Goudsblom"] },
  { name: "Ads & search", members: ["Jos Hollenberg", "Nick van Keulen", "Sergio Jovovic", "Hossam Hassan"] },
  { name: "Video, photo & design", members: ["Carmel Boon", "Jelle Ursem", "Sam van der Sluis", "Emma Peperkamp", "Femke Oostendorp", "Pepijn Bos", "Armando van Bruggen"] },
  { name: "UGC & social media", members: ["Isa Zoer", "Daniel Schotman"] },
  // 6 november 2026 (Marinus): onderscheid tussen sales en partnerships, en een eigen groep voor Signal Flow.
  { name: "Sales", members: ["Aron", "Youri van der Donk", "Ruben Spyckerelle"] },
  { name: "Partnerships", members: ["Marinus Bergsma", "Elian Coellar", "Fabiana Abauna", "Ben Sterckx", "Pieter Bergsma", "Isaak Munster"] },
  { name: "Lead Flow optimisation", members: ["Yvo Overhoff", "Maurits Poppelaars"] },
];
export const vindMensen = (names: string[]) => names.flatMap(name => {
  const person = people.find(p => p.name === name);
  return person ? [person] : [];
});
// Bedrijfsreferenties zijn echte, bevestigde websites of het profiel van de oprichter.
export const partnerReferences: Record<string, { name: string; url: string }[]> = {
  "Marinus Bergsma": [{ name: "SocialNow", url: "https://socialnow.nl/" }, { name: "MOJO", url: "https://www.mojo.nl/" }, { name: "Universal", url: "https://www.universalpictures.nl/" }],
  "Femke Oostendorp": [{ name: "Femke’s Fotografie", url: "https://femkesfotografie.nl/" }],
  "Steef Komen": [{ name: "Komen Consultancy", url: "https://www.komenconsultancy.com/" }],
  "Michelle Yang": [{ name: "Komen Consultancy", url: "https://www.komenconsultancy.com/" }],
  "Sid van Kalken": [{ name: "Attesso", url: "https://www.attesso.com/" }],
  "Douwe Kramer": [
    { name: "Attesso", url: "https://www.attesso.com/" },
    { name: "ByteChat", url: "https://bytechat.io/" },
    { name: "ByteVision", url: "https://bytevision.io/" },
  ],
  "Tristan Slobben": [
    { name: "KLM", url: "https://www.klm.com/" },
    { name: "BearingPoint", url: "https://www.bearingpoint.com/" },
  ],
  "Steven Goudsblom": [
    { name: "ABN AMRO", url: "https://www.abnamro.nl/" },
  ],
  "Armando van Bruggen": [{ name: "Bruggn Design", url: "https://www.bruggndesign.nl/" }],
  "Yvo Overhoff": [{ name: "Signal Flow Systems", url: "https://signalflow-systems.com/" }],
  "Maurits Poppelaars": [{ name: "Signal Flow Systems", url: "https://signalflow-systems.com/" }],
};
export const agents = [
  {
    id: "website",
    title: "Website",
    promise: "Een sterke digitale basis.",
    color: "#25D366",
    name: "Website",
    label: "Persoonlijk ingericht",
    text: "Een website die bij je merk past. Met de techniek en koppelingen die jouw bedrijf nodig heeft.",
    video: "os-website",
  },
  {
    id: "crm",
    title: "CRM",
    promise: "Aandacht voor je klanten.",
    color: "#1965C2",
    name: "CRM",
    label: "Verbonden met Odoo",
    text: "Klanten, leads en verkoop bij elkaar. Koppel Odoo als je inzicht uit je eigen Odoo-omgeving wilt.",
    video: "os-crm",
  },
  {
    id: "content",
    title: "Studio",
    promise: "Content in jouw merkstijl.",
    color: "#F5940D",
    name: "Content",
    label: "Inzicht vanuit Meta",
    text: "Zie wat je berichten doen. Bouw samen met ons aan een herkenbare lijn in je content.",
    video: "os-content",
  },
  {
    id: "ads",
    title: "Advertenties",
    promise: "Inzicht in je campagnes.",
    color: "#EC1670",
    name: "Advertenties",
    label: "Inzicht vanuit Meta",
    text: "Breng uitgaven, klikken en leads samen. Bepaal met ons de volgende stap voor je campagnes.",
    video: "os-advertenties",
  },
];
export const services = [
  {
    id: "development",
    color: "#25D366",
    title: "Software & development",
    intro:
      "Van een sterke website tot een platform dat onderdeel wordt van je dagelijkse werk.",
    items: [
      "Maatwerksoftware & webapps",
      "Full-stack development",
      "API-koppelingen & integraties",
      "UI/UX design",
      "E-commerce",
      "Performance & Core Web Vitals",
    ],
  },
  {
    id: "seo",
    color: "#00A3E0",
    title: "SEO & vindbaarheid",
    intro:
      "Een goede basis voor mensen én zoekmachines, met duidelijke inhoud en een gezonde techniek.",
    items: [
      "Technische SEO",
      "Lokale vindbaarheid",
      "Zoekwoorden & contentstructuur",
      "Google Bedrijfsprofiel",
      "Linkbuilding",
    ],
  },
  {
    id: "advertising",
    color: "#F7E644",
    title: "Advertising",
    intro:
      "Campagnes met een duidelijk doel, gemaakt en begeleid door specialisten.",
    items: [
      "Google Ads & Shopping",
      "Meta Ads",
      "Performance Max",
      "Retargeting",
      "Media buying & geotargeting",
    ],
  },
  {
    id: "content",
    color: "#F62961",
    title: "Content & video",
    intro:
      "Van het eerste idee tot de uitwerking. Beeld en beweging waarin je je merk herkent.",
    items: [
      "Short-form video",
      "Video- & contentproductie",
      "Motion design & branding",
      "3D / CGI",
      "Social media",
      "Print & offline media",
    ],
  },
  {
    id: "branding",
    color: "#25D366",
    title: "Branding & strategie",
    intro:
      "Een eigen verhaal, met een identiteit die overal klopt. Digitaal én daarbuiten.",
    items: [
      "Merkstrategie",
      "Visuele & verbale identiteit",
      "Creative direction",
      "Merkpsychologie",
      "Campagneconcepten",
    ],
  },
  {
    id: "ai",
    color: "#00A3E0",
    title: "AI, data & optimalisatie",
    intro:
      "De juiste informatie en slimme automatisering, afgestemd op wat er echt nodig is.",
    items: [
      "Custom OS-inrichting",
      "Procesautomatisering",
      "AI-integraties",
      "Analytics & tracking",
      "Conversieoptimalisatie",
      "A/B-testen",
    ],
  },
];
export const prices = [
  {
    name: "01 / Probeer het OS",
    price: "Ervaar het OS.",
    period: "Je eerste stap",
    description:
      "Probeer het systeem en ervaar zelf het gemak en overzicht. Daarna bekijken we wat bij jouw bedrijf past.",
    items: [
      "Ontdek de vier onderdelen van het OS",
      "Verken de OS-omgeving",
      "Koppel Odoo of Meta wanneer je die nodig hebt",
    ],
    color: "#25D366",
    action: "Vraag gratis OS-demo aan",
    href: CLAIM_URL,
    featured: true,
  },
  {
    name: "02 / Jouw Custom OS",
    price: "In elk maandpakket",
    period: "Een OS gebouwd rond je bedrijf",
    description:
      "Van je eerste ervaring met het OS naar een OS rond jouw bedrijf.",
    items: [
      "We brengen je werkwijze in kaart",
      "Afgesproken functies en koppelingen",
      "Persoonlijke inrichting en begeleiding",
    ],
    color: "#00A3E0",
    action: "Bespreek jouw Custom OS",
    to: "/contact?onderwerp=Custom%20OS",
  },
  {
    name: "03 / Verder met ons team",
    price: "Samen verder.",
    period: "Aanvullende samenwerking op maat",
    description:
      "Ook hulp bij de uitvoering? Onze specialisten bouwen met je mee.",
    items: [
      "Development en optimalisatie",
      "Branding, content en campagnes",
      "Inzet en kosten vooraf afgestemd",
    ],
    color: "#F62961",
    action: "Bespreek de samenwerking",
    to: "/contact?onderwerp=Custom%20OS%20met%20team",
  },
];
export const faqs = [
  {
    question: "Waar begin ik?",
    answer:
      "Log in op je gratis OS en kies: een nieuw bedrijf beginnen of je bestaande bedrijf koppelen. Wil je het helemaal rond je bedrijf, dan richten we je OS samen op maat in.",
  },
  {
    question: "Kan mijn eigen AI bij jullie data of code?",
    answer:
      "Nee. Je eigen AI-assistent koppel je met een eigen sleutel die alleen voor jouw werkruimte geldt en die je altijd kunt intrekken. Je AI kan vragen stellen en voorstellen maken, maar ziet nooit onze code of de gegevens van anderen. Niets verandert zonder jouw akkoord in het OS.",
  },
  {
    question: "Wat kost de boekhouding?",
    answer:
      "Wil je Odoo gebruiken voor je boekhouding, dan kun je je eigen Odoo-omgeving koppelen. Eventuele Odoo-abonnementen betaal je rechtstreeks aan Odoo; de koppeling is optioneel.",
  },
  {
    question: "Wat is een Custom OS?",
    answer:
      "Een bedrijfsomgeving die we inrichten rond de manier waarop jij en je team werken. Je eerste ervaring is het vertrekpunt. Samen bepalen we welke processen, koppelingen en onderdelen je bedrijf nodig heeft.",
  },
  {
    question: "Wat kan ik nu zelf proberen?",
    answer:
      "Start met WEBSITE → CONTENT → STUDIO. Koppel Odoo of Meta wanneer je die nodig hebt, met geschikte accounts en toegangsrechten. Welke informatie je ziet, hangt af van je koppelingen. De testomgeving is in ontwikkeling.",
  },
  {
    question: "Welke onderdelen brengt het OS samen?",
    answer:
      "Het OS brengt je website, CRM, content en advertenties samen. We spreken samen af welke functies voor jouw bedrijf beschikbaar zijn en welke persoonlijke inrichting vragen.",
  },
  {
    question: "Worden mijn advertenties automatisch beheerd?",
    answer:
      "Dit is geen standaardfunctie van de testomgeving. De Meta-koppeling geeft inzicht in je gegevens. Publiceren, budgetten wijzigen en campagnes beheren vragen een aparte, geteste inrichting.",
  },
  {
    question: "Kan ik ook alleen een website of campagne laten maken?",
    answer:
      "Ja. Je kunt bij ons terecht voor websites, development, branding, content, SEO en advertenties. Een Custom OS is een mogelijkheid; we kijken eerst naar wat je bedrijf nodig heeft.",
  },
  {
    question: "Wat kost een persoonlijk ingericht OS?",
    answer:
      "Dat hangt af van de processen, koppelingen en begeleiding. Na een kennismaking krijg je een voorstel met de afgesproken scope en kosten. Inrichting, koppelingen en eventuele doorlopende begeleiding worden afzonderlijk omschreven in je voorstel.",
  },
  {
    question: "Moet ik het OS installeren?",
    answer:
      "Je kunt het OS in je browser gebruiken. Bij Installeer OS staat korte uitleg voor je apparaat. De mogelijkheid om het als app toe te voegen hangt af van je browser en versie.",
  },
];
/* Het derde getal is de optische maat, 11 september 2026 (Marinus: "MOJO is hier nog wat te
   groot in vergelijking met de rest").
   Alle logo's kregen hetzelfde vak met object-fit: contain, en dan bepaalt de witruimte in het
   bestand hoe groot iets oogt. Een beeldmerk in een cirkel houdt lucht over en krimpt; een
   breed woordmerk als MOJO vult het vak tot de rand en domineert daardoor de hele rij. Een
   mens ziet geen gelijke vakken, hij ziet gelijk gewicht. Dit getal schaalt het vak, zodat ze
   naast elkaar even zwaar staan. 1 is de volle maat; leeg is ook 1. */
export const logos: [string, string, number?][] = [
  // 23 september 2026 (Marinus): "AZ wil ik daar graag ook bij". Eenkleurig, zoals de rest.
  // 24 september 2026 (Marinus): "AZ mag nog ietsje kleiner en zoals op de flyer", "er moet een wit vlak onder":
  // het logo zwart op een witte pil, en een fractie kleiner.
  // 25 september 2026 (Marinus): "AZ is nog iets te groot en ook verkeerd". Nu het logo van de flyer
  // (schuine witte onderkant) in eigen kleur, zonder de grijsfilter van de balk (h-logo-eigen).
  // 30 september 2026: Odoo en Salesforce staan in de integratieregel onder de kop; deze balk is "Trusted by", alleen merken.
  // 30 september 2026 (Marinus): "gewoon hun kleur maar in ieder geval logo groter". De vierkante bestanden hadden tot 79%
  // lege rand (MOJO vulde 21% van de hoogte); images/merken/ bevat dezelfde logo's bijgesneden tot op 2% rand. De maat is
  // optisch: brede woordmerken lager, vierkante merken vol.
  // 30 september 2026 (Marinus): "VERKEERDE AZ LOGO OOK MAG GEWOON DIE IN KLEUR ZIJN". Het officiële AZ-logo (rood, wit,
  // zwart) als vector uit 90-ARCHIEF/uitzoeken-2026/Downloads/AZ_Alkmaar_FC-brandlogos.net.
  ["merken/AZ-LOGO-KLEUR.svg", "AZ", 0.62],
  ["merken/AMSTERDAM-LIGHT-FESTIVAL-LOGO.webp", "Amsterdam Light Festival", 0.95],
  // 30 september 2026 (Marinus): "Vol wit wil ik graag. Maar Light Art Collection erbij. DIVINE erbij kWh Garant erbij,
  // Primefone een goeie erbij." Bronnen: LAC LOGO WIT.eps (Illustrator, juli 2025), kwh-logo-wit.svg uit de OS-films,
  // pf-logo-text-white.svg (woordmerk; het beeldmerk werd in vol wit een dicht vlak) uit het PrimeFone-thema en DIVINE logo.svg uit de merkmap; alle vier vol wit gemaakt.
  ["merken/LIGHT-ART-COLLECTION-LOGO.webp", "Light Art Collection", 0.62],
  ["merken/CHIN-CHIN-CLUB-LOGO.webp", "Chin Chin Club"],
  // 28 oktober 2026 (Marinus): PrimeFone eruit, de rest in eigen kleur. Alleen kWh Garant heeft een kleurlogo dat op zwart
  // leest: bliksem en Garant in het eigen groen (#009245 naar #00a24b, uit kwh-garant.svg), het donkerblauw van kWh en de
  // ring wit, zoals hun eigen witte versie. DIVINE is #023838 en valt weg op zwart, dus blijft hun witte versie. MOJO,
  // Supperclub, Chin Chin Club, Light Art Collection, Amsterdam Light Festival en Universal zijn zelf zwart-wit.
  ["merken/KWH-GARANT-KLEUR.svg", "kWh Garant", 0.5],
  ["merken/MOJO-LOGO.webp", "MOJO", 0.42],
  ["merken/DIVINE-LOGO.svg", "DIVINE", 0.34],
  ["merken/SUPPERCLUB-LOGO.webp", "Supperclub", 0.95],
  // 10 september 2026: het bestand UNDER-ARMOUR-LOGO-1.webp bevat het beeldmerk van Universal,
  // niet van Under Armour. Het werk voor Universal staat in data/projects.ts (banners voor
  // filmreleases van Universal en Sony); daarom hoort hier de naam Universal bij dit beeld.
  ["merken/UNDER-ARMOUR-LOGO-1.webp", "Universal", 0.72],
];

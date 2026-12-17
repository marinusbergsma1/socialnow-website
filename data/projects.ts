import { Project } from '../types';

// --- WEB DESIGN & DEVELOPMENT SHOWCASE (aparte sectie op homepage) ---
export const webShowcaseProjects: Project[] = [
  {
    id: 10,
    slug: "vastiq-website",
    title: "VASTIQ.AI",
    category: "AI Platform Development",
    client: "VASTIQ",
    year: "2026",
    services: ["AI Platform Development", "Brand Identity", "Full-Stack Development", "Data Intelligence"],
    // 28 september 2026: tekst gelijk aan vastiq.ai (gemeten die dag). De eerdere "12-maands
    // prognoses" staan niet op de site en zijn eruit.
    description: "Real-estate intelligence voor de Nederlandse markt: een marktconforme waarde-indicatie op actuele aanbodsdata, woningkenmerken en buurtcontext, voor kopers, eigenaren en professionals. Een dataplatform met Komen Consultancy; SocialNow bouwde platform en merk.",
    image: `${import.meta.env.BASE_URL}images/cases/vastiq-hero.webp`,
    align: 'left',
    // VASTIQ heeft socialnow.nl toegang gegeven via frame-ancestors, dus de echte site
    // draait in de carrousel. Geen kopie meer op socialnow.nl: dat was dubbele content.
    url: "https://vastiq.ai/",
    gallery: [
      `${import.meta.env.BASE_URL}images/cases/vastiq-mobiel-1.webp`,
      `${import.meta.env.BASE_URL}images/cases/vastiq-mobiel-2.webp`,
      `${import.meta.env.BASE_URL}images/cases/vastiq-mobiel-3.webp`
    ],
    metrics: [
      { label: "Waarde-indicatie", value: "Actueel aanbod", color: "#25D366" },
      { label: "Van adres naar besluit", value: "4 stappen", color: "#00A3E0" },
      { label: "Platform + merk", value: "1 systeem", color: "#F7E644" }
    ]
  },
  {
    id: 14,
    slug: "kwh-garant-website",
    title: "kWh Garant",
    category: "AI Web Development",
    client: "kWh Garant",
    year: "2026",
    services: ["AI Website Development", "Conversion Optimization", "Full-Stack Development", "Content Systeem"],
    description: "Thuisbatterijen met slimme aansturing, uit Veenendaal. Website die vooraf doorrekent wat een systeem oplevert, met eigen monteurs, live inzicht in de app en een compleet contentsysteem eronder.",
    image: `${import.meta.env.BASE_URL}screenshots/kwhgarant-hero.webp`,
    fullPageScreenshot: `${import.meta.env.BASE_URL}screenshots/kwhgarant-full.webp`,
    align: 'left',
    url: "https://kwhgarant.nl",
    gallery: [
      `${import.meta.env.BASE_URL}images/cases/kwhgarant-mobiel-1.webp`,
      `${import.meta.env.BASE_URL}images/cases/kwhgarant-mobiel-2.webp`,
      `${import.meta.env.BASE_URL}images/cases/kwhgarant-mobiel-3.webp`
    ],
    metrics: [
      { label: "Opbrengst vooraf", value: "Per maand", color: "#25D366" },
      { label: "Beoordeling", value: "4,4 via Solvari", color: "#00A3E0" },
      { label: "Geinstalleerd", value: "Binnen 6 weken", color: "#F7E644" }
    ]
  },
  {
    id: 12,
    slug: "ilgordo-website",
    title: "Il Gordo",
    category: "AI Web Development",
    client: "Il Gordo Amsterdam",
    year: "2026",
    services: ["AI Website Development", "UX/UI Design", "Full-Stack Development", "Brand Storytelling"],
    // 28 september 2026: reserveren kan niet op de site; bestellen wel (WhatsApp, Uber Eats, bellen).
    description: "Italiaans streetfood aan de Amstelstraat in Amsterdam. Een website met de hele kaart en prijzen, bestellen via WhatsApp met een kant-en-klaar bericht, Uber Eats en een live Instagram-feed.",
    image: `${import.meta.env.BASE_URL}screenshots/ilgordo-hero-clean.webp`,
    fullPageScreenshot: `${import.meta.env.BASE_URL}screenshots/ilgordo-full.webp`,
    align: 'left',
    url: "https://ilgordo.nl",
    gallery: [
      `${import.meta.env.BASE_URL}images/cases/ilgordo-mobiel-1.webp`,
      `${import.meta.env.BASE_URL}images/cases/ilgordo-mobiel-2.webp`,
      `${import.meta.env.BASE_URL}images/cases/ilgordo-mobiel-3.webp`
    ],
    // Gemeten 28 september 2026, Lighthouse 12.8 desktop, mediaan van drie runs. De oude waarden
    // ("<1.2s", "98+" mobiel) klopten niet: mobiel prestaties is 65.
    metrics: [
      { label: "SEO", value: "100", color: "#25D366" },
      { label: "Best practices", value: "100", color: "#00A3E0" },
      { label: "Prestaties desktop", value: "93", color: "#F7E644" }
    ]
  },
  {
    id: 6,
    slug: "vdz-brigade-website",
    title: "VDZ Brigade",
    category: "AI Web Development",
    client: "VDZ Brigade",
    year: "2026",
    services: ["AI Website Development", "UX/UI Design", "Full-Stack Development", "Responsive Design"],
    description: "Website en huisstijl voor De Verduurzaming Brigade: isolatie, warmtepompen, thuisbatterijen en kozijnen, met een werkwijze in vier stappen en gratis advies direct bereikbaar. Vanuit nul online zichtbaarheid realiseerden we €100.000 omzet voor VDZ.",
    image: `${import.meta.env.BASE_URL}screenshots/vdz-brigade-hero.webp`,
    fullPageScreenshot: `${import.meta.env.BASE_URL}screenshots/vdz-brigade-full.webp`,
    align: 'right',
    url: "https://vdz-brigade.nl",
    gallery: [
      `${import.meta.env.BASE_URL}images/cases/vdz-brigade-mobiel-1.webp`,
      `${import.meta.env.BASE_URL}images/cases/vdz-brigade-mobiel-2.webp`,
      `${import.meta.env.BASE_URL}images/cases/vdz-brigade-mobiel-3.webp`
    ],
    // Gemeten 28 september 2026, Lighthouse 12.8 desktop, mediaan van drie runs.
    metrics: [
      { label: "Prestaties desktop", value: "92", color: "#25D366" },
      { label: "Best practices", value: "96", color: "#00A3E0" },
      { label: "SEO", value: "92", color: "#F7E644" }
    ]
  },
  {
    id: 8,
    slug: "vintage-watches-website",
    title: "Vintage Watches",
    category: "Web Design & Development",
    client: "Vintage Watches De Meesters",
    year: "2026",
    services: ["Web Design", "Web Development", "E-Commerce", "UX/UI Design"],
    description: "Luxueuze, donkere website met premium uitstraling. Goud-accenten en elegante typografie.",
    image: `${import.meta.env.BASE_URL}screenshots/vintage-watches-hero.webp`,
    fullPageScreenshot: `${import.meta.env.BASE_URL}screenshots/vintage-watches-full.webp`,
    align: 'right',
    url: "https://socialnow-vintagewatchesdemeesters.github.io/website/index.html",
    gallery: [],
    metrics: [
      { label: "Sessieduur", value: "+210%", color: "#F7E644" },
      { label: "Pagina's/Sessie", value: "4.2x", color: "#25D366" },
      { label: "Premium Look", value: "100%", color: "#F62961" }
    ]
  },
  {
    id: 9,
    slug: "newblack-website",
    title: "NEW BLACK",
    category: "Web Design & Development",
    client: "NEW BLACK",
    year: "2026",
    services: ["Web Design", "Web Development", "Branding", "Creative Direction"],
    description: "Stijlvolle high-end website voor de internationale fashion industrie. Minimalistisch en krachtig.",
    image: `${import.meta.env.BASE_URL}screenshots/newblack-hero.webp`,
    fullPageScreenshot: `${import.meta.env.BASE_URL}screenshots/newblack-full.webp`,
    align: 'left',
    url: "https://newblack.client-demo.socialnow.nl/",
    gallery: [],
    metrics: [
      { label: "Brand Awareness", value: "+320%", color: "#00A3E0" },
      { label: "Mobiele Score", value: "98", color: "#25D366" },
      { label: "Doorlooptijd", value: "4 weken", color: "#F7E644" }
    ]
  },
  {
    id: 11,
    slug: "divine-machines-website",
    title: "Divine Machines",
    category: "Web Design & Development",
    client: "Divine Machines",
    year: "2024",
    services: ["Web Design", "Web Development", "UX/UI Design", "Responsive Design"],
    description: "Een krachtige, donkere website voor Divine Machines. High-end design met sterke visuele impact en naadloze gebruikerservaring.",
    image: `${import.meta.env.BASE_URL}screenshots/divine-machines-hero.webp`,
    fullPageScreenshot: `${import.meta.env.BASE_URL}screenshots/divine-machines-full.webp`,
    align: 'right',
    url: "https://divinemachines.nl",
    gallery: [],
    metrics: [
      { label: "Online Verkoop", value: "+150%", color: "#25D366" },
      { label: "Laadtijd", value: "<2s", color: "#00A3E0" },
      { label: "Klant Retentie", value: "+85%", color: "#F62961" }
    ]
  }
];

// --- CASE STUDIES (branding, campaigns, etc.) ---
export const allProjects: Project[] = [
  {
    id: 1,
    slug: "universal-sony-banners",
    title: "Banners & Socials",
    category: "Universal Studios, Sony",
    client: "Universal / Sony Pictures",
    year: "2023 - 2024",
    services: ["Campaign Design", "Social Media", "Digital OOH Media", "Offline Media"],
    description: "Voor diverse filmreleases van UNIVERSAL_NL en SonyPicturesNL ontwikkelden wij geïntegreerde on- en offline campagnes die de bioscooplanceringen direct ondersteunden door meer bezoekers te trekken, de zichtbaarheid van de films te vergroten en het publiek online én offline te enthousiasmeren.",
    image: `${import.meta.env.BASE_URL}images/CRAFTURE-FASTX-PERSWAND-400x2200-1.webp`,
    align: 'right',
    gallery: [
      `${import.meta.env.BASE_URL}images/WARNER-FLASH-FRAMES.webp`,
      `${import.meta.env.BASE_URL}images/UNIVERSAL-OPENHEIMER-FRAMES.webp`,
      `${import.meta.env.BASE_URL}images/UNIVERSAL-NOHARDFEELINGS-FRAMES.webp`
    ],
    metrics: [
      { label: "Social Bereik", value: "2M+", color: "#00A3E0" },
      { label: "Engagement", value: "+340%", color: "#25D366" },
      { label: "Campagnes", value: "12+", color: "#F7E644" }
    ]
  },
  {
    id: 5,
    slug: "az-alkmaar-socials",
    title: "Social Artworks",
    category: "Voetbalclub AZ",
    client: "AZ Alkmaar",
    year: "Ongoing",
    services: ["Social Media Design", "Webvisuals", "Campaign Design", "UX/UI Visuals", "Branding"],
    description: "Voor AZ ontwierpen wij diverse socialmediaposts en websitevisuals, waaronder dankuitingen voor spelers, wedstrijdwijzigingen en campagnes voor de jeugdteams. Daarnaast ontwikkelden we nieuwe headers en home-achtergronden voor de spelerspagina's op AZ.nl.",
    image: `${import.meta.env.BASE_URL}images/AZ-Champions-Leageu-Header.webp`,
    align: 'right',
    gallery: [
      `${import.meta.env.BASE_URL}images/header-Bouadu-v2-2.webp`,
      `${import.meta.env.BASE_URL}images/AZ-25-K-Volgers-Post.webp`,
      `${import.meta.env.BASE_URL}images/AZ-Boadu-Bedankt-Post.webp`
    ],
    metrics: [
      { label: "Volgers Groei", value: "+25K", color: "#F62961" },
      { label: "Impressies", value: "5M+", color: "#00A3E0" },
      { label: "Engagement Rate", value: "8.2%", color: "#25D366" }
    ]
  },
  {
    id: 2,
    slug: "raveg-branding",
    title: "Performance Branding",
    category: "RAVEG",
    client: "RAVEG",
    year: "2024",
    services: ["Branding", "Visual Identity", "Webdesign", "Video & Motion Design", "Content Creation"],
    description: "Voor RAVEG ontwikkelden wij de volledige branding vanaf de start, opgebouwd tot een herkenbare en consistente merkidentiteit. Deze werd doorvertaald naar een moderne website en dynamische video- en motion design-content.",
    image: `${import.meta.env.BASE_URL}images/RAVEG-Hyperpower.webp`,
    align: 'left',
    gallery: [
      "https://storage.googleapis.com/video-slider/RAVEG%20DYADIUM%20STORY.mp4",
      "https://storage.googleapis.com/video-slider/RAVEG_HYPERPOWER_VID_EN_2_STORY.mp4",
      "https://storage.googleapis.com/video-slider/RAVEG_HYPERPOWER_VID_EN_4_STORY.mp4"
    ],
    metrics: [
      { label: "Merkherkenning", value: "+400%", color: "#25D366" },
      { label: "Social Groei", value: "10K+", color: "#F62961" },
      { label: "Video Views", value: "500K+", color: "#00A3E0" }
    ]
  },
  {
    id: 3,
    slug: "kids-heroes-content",
    title: "Content Engine",
    category: "Kids Heroes",
    client: "DAY&NITE",
    year: "2024",
    services: ["Campaign Design", "Social Media", "Digital OOH Media", "Offline Media"],
    description: "Voor Kids Heroes verzorgden wij de complete branding en uitvoering van de campagnes, verspreid over meerdere edities. Van concept en planning tot de doorvertaling naar social media, drukwerk en eventaankleding.",
    image: `${import.meta.env.BASE_URL}images/Slider-Mobiel-Kids-Heroes-Koningshoek-1.webp`,
    align: 'right',
    gallery: [
      `${import.meta.env.BASE_URL}images/1200x1200-Kids-Heroes-Koningshoek2-1.webp`,
      `${import.meta.env.BASE_URL}images/1200x1200-Kids-Heroes-Koningshoek3-1.webp`,
      `${import.meta.env.BASE_URL}images/Slider-Mobiel-Kids-Heroes-Koningshoek-1.webp`
    ],
    metrics: [
      { label: "Bezoekers", value: "15K+", color: "#F7E644" },
      { label: "Social Bereik", value: "1.2M", color: "#00A3E0" },
      { label: "Edities", value: "4", color: "#25D366" }
    ]
  },
  {
    id: 4,
    slug: "print-bind-interieur",
    title: "Creative Interieurdesign",
    category: "Print & Bind",
    client: "Print & Bind Amsterdam",
    year: "2023",
    services: ["Brand Activation", "Environmental Design", "Print Design", "Visual Identity", "Signage"],
    description: "Voor Print&Bind verzorgden wij de visuele aankleding en merkdoorvertaling, met als doel de merkidentiteit ook fysiek tot leven te brengen op de werkvloer. Het volledige pand werd voorzien van banners en stickers.",
    image: `${import.meta.env.BASE_URL}images/666f15bbb49442553d264e6d-PRINT-BIND.webp`,
    align: 'left',
    gallery: [
      `${import.meta.env.BASE_URL}images/Bannert.webp`,
      `${import.meta.env.BASE_URL}images/Meeting-Room-2.webp`,
      `${import.meta.env.BASE_URL}images/IMG-1686.webp`
    ],
    metrics: [
      { label: "Merkbeleving", value: "+250%", color: "#F62961" },
      { label: "Oppervlakte", value: "400m\u00B2", color: "#F7E644" },
      { label: "Materialen", value: "15+", color: "#00A3E0" }
    ]
  },
  {
    id: 15,
    slug: "light-art-collection",
    title: "Light Art Collection",
    category: "Presentatieontwerp en visualisatie",
    client: "Light Art Collection",
    services: ["Presentatieontwerp", "Artist impressions"],
    description: "Marinus en zijn team ontwierpen internationale presentaties voor Light Art Collection. Met artist impressions maakten ze ook zichtbaar hoe lichtkunstinstallaties eruitzien op locatie.",
    image: `${import.meta.env.BASE_URL}images/Light-Art-Collection.webp`,
    align: 'right',
  }
];

export const featuredProjects = allProjects.filter(p => [1, 5, 2, 3, 4].includes(p.id));

export function getProjectBySlug(slug: string): Project | undefined {
  return allProjects.find(p => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const idx = allProjects.findIndex(p => p.slug === slug);
  const total = allProjects.length;
  return {
    prev: allProjects[(idx - 1 + total) % total],
    next: allProjects[(idx + 1) % total],
  };
}

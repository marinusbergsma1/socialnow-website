// GitHub Pages SPA-fix: geef elke route een echte index.html (status 200)
// en gebruik een kopie van de SPA als 404-fallback voor dynamische routes
// zoals /project/:slug.
//
// Bovendien: geef elke route UNIEKE SEO-metadata (title, description,
// canonical, og-tags). Zonder dit deelt elke route de homepage-title én
// wees de canonical naar de homepage — waardoor Google /diensten, /prijzen
// etc. als duplicaat kan zien en niet apart indexeert.
import { mkdirSync, copyFileSync, readFileSync, writeFileSync } from 'fs';

const BASE = 'https://socialnow.nl';

// 19 september 2026: GitHub Pages serveert geen enkel pad dat met een punt begint. Nagemeten na
// twee publicaties: zowel /.well-known/security.txt als /.nojekyll geven een 404 terwijl beide
// bestanden in de publicatie zitten. Een .nojekyll erbij zetten verandert daar niets aan, dus die
// regel is er weer uit; wat overblijft is public/security.txt op de wortel, de plek die RFC 9116
// als terugval toestaat. De vaste plek werkt pas als deze site achter een CDN komt te staan.

// Per-route metadata. Homepage (index.html) blijft ongewijzigd.
const routeMeta = {
  // 28 september 2026: titels en omschrijvingen volgen het verhaal (gratis OS, OS op maat vanaf €10.000, Odoo als laatste sleutel).
  // 29 september 2026: positionering "De AI-gestuurde persoonlijke werkplek, met échte professionals en menselijk contact";
  // OS op maat zakelijk 'vanaf, prijs op aanvraag'; maandpakketten minimaal drie maanden.
  // 18 oktober 2026 (Marinus): geen bedragen meer in de metadata; prijzen pas na een account, /prijzen toont het aanbod.
  // 4 november 2026 (Marinus): de inhoudelijke en technische landingspagina staat op /producten.
  producten: {title: 'Producten: SocialNow OS en Connect | SocialNow', description: 'Hoe SocialNow OS en Connect werken, wie ze bouwt en welke techniek erachter zit. Odoo, ERP, websites en veilige, lokale AI.'},
  'het-os': {title: 'Het OS: de AI-gestuurde persoonlijke werkplek | SocialNow', description: 'De AI-gestuurde persoonlijke werkplek, met échte professionals en menselijk contact. WEBSITE → CONTENT → STUDIO. GRATIS tot 10 GB opslag. Hulppakketten met een custom OS en een gratis website, en tokens voor de Studio. Odoo is een optionele koppeling.'},
  contact: {title: 'Contact: persoonlijk contact met het team | SocialNow', description: 'Bespreek je gratis OS, je OS op maat of een losse opdracht met Marinus en het team. Ben je Odoo-implementatiepartner? Praat met Michelle Yang.'},
  diensten: {title: 'Diensten: van merk tot techniek | SocialNow', description: 'Websites, branding, content, advertenties en development. Human creativity, powered by AI technology.'},
  projecten: {title: 'Uitgelicht werk en cases | SocialNow', description: 'Bekijk websites, video’s en campagnes van SocialNow. Werk voor onder meer RAVEG, Universal, Sony en AZ.'},
  prijzen: {title: 'Aanbod: gratis OS, tokens en hulppakketten | SocialNow', description: 'De AI-gestuurde persoonlijke werkplek, met échte professionals en menselijk contact. WEBSITE → CONTENT → STUDIO. GRATIS tot 10 GB opslag. Hulppakketten met een custom OS en een gratis website, en tokens voor de Studio. Odoo is een optionele koppeling.'},
  privacy: {title: 'Privacybeleid | SocialNow', description: 'Lees hoe SocialNow omgaat met persoonsgegevens en welke rechten je hebt.'},
  voorwaarden: {title: 'Algemene voorwaarden | SocialNow', description: 'De algemene voorwaarden van SocialNow, inclusief het gebruik van SocialNow OS.'},
  'gratis-website': {title: 'BLACK FRIDAY DEAL | SocialNow', description: 'Heel december: gratis websitedemo, rebranding en ad creatives. Alleen voor bedrijven die serieus zijn over groei.'},
  // 27 nov (Marinus): "Kan je de https://socialnow.nl/nl/gratis-website BLACK-FRIDAY maken?" Zelfde pagina onder /black-friday.
  'black-friday': {title: 'BLACK FRIDAY DEAL | SocialNow', description: 'Heel december: gratis websitedemo, rebranding en ad creatives. Alleen voor bedrijven die serieus zijn over groei.'},
  'gratis-os-demo': {title: 'Gratis OS-demo | SocialNow', description: 'Vraag een gratis demo van SocialNow OS aan via WhatsApp met je naam en e-mailadres.'},
  'antwoord-aanvragen': {title: 'Antwoord op aanvragen | SocialNow', description: 'Persoonlijke antwoordpagina voor aanvragen via WhatsApp.'},
  audit: {title: 'Gratis Google Ads audit | SocialNow', description: 'Nick van Keulen loopt je Google Ads handmatig door: tracking, structuur, biedstrategie en productfeed. Met actieplan en videocall. Gratis.'},
  // 22 oktober 2026: gratis securityscan (php2shell, CVE-2026-109618 en CVE-2026-109619). Eerst /check, sinds de middag
  // /security (Marinus: "dit kan wel eens een belangrijke pagina worden"). Eigen deelbeeld: public/images/og-security.jpg.
  security: {title: 'Gratis securityscan: is je website veilig voor php2shell? | SocialNow', description: 'Scan je website gratis op het PHP-lek php2shell en vijf andere punten, van https tot e-mailbeveiliging. Passief, niets opgeslagen, uitslag in seconden.', image: 'https://socialnow.nl/images/og-security.jpg', imageAlt: 'Is je website veilig? Gratis securityscan van SocialNow'},
  vacatures: {title: 'Vacatures: word de verbindende laag | SocialNow', description: 'AI doet het werk, mensen maken het verschil. Bekijk de vacatures bij SocialNow: partner, customer success, onboarding, Odoo, sales, support, content, ads en development.'},
  team: {title: 'Team: de mensen achter het OS | SocialNow', description: 'Maak kennis met oprichter Marinus Bergsma, partner Steef Komen en de specialisten achter SocialNow.'},
  blog: {title: 'Blog: vanuit de praktijk | SocialNow', description: 'Inzichten over websites, AI, content en vindbaarheid vanuit het werk van SocialNow.'},
  // 19 september 2026: de juridische laag. Elk document krijgt een eigen route met eigen
  // metadata, want een inkoper zoekt op "verwerkersovereenkomst" en niet op "privacybeleid".
  juridisch: {title: 'Juridisch en compliance | SocialNow', description: 'Alle documenten op één plek: voorwaarden, privacy, verwerkersovereenkomst, beveiliging, cookies, AI en aanvaardbaar gebruik. Ook als pdf.'},
  verwerkersovereenkomst: {title: 'Verwerkersovereenkomst | SocialNow', description: 'De verwerkersovereenkomst van SocialNow volgens artikel 28 AVG, met de subverwerkers en de beveiligingsmaatregelen als bijlage.'},
  beveiliging: {title: 'Beveiliging en responsible disclosure | SocialNow', description: 'Hoe SocialNow gegevens beschermt, wat er gebeurt bij een datalek, en hoe je een kwetsbaarheid meldt.'},
  cookies: {title: 'Cookieverklaring | SocialNow', description: 'Welke cookies en opslag SocialNow gebruikt, hoe lang, en waar je ze uitzet. Per cookie beschreven.'},
  ai: {title: 'AI-verklaring | SocialNow', description: 'Welke AI-modellen SocialNow OS gebruikt, wat er met je invoer gebeurt, en hoe AI-inhoud kenbaar wordt gemaakt.'},
  // 28 september 2026: veiligheidsvideo en sleutelbelofte.
  investeerders: {title: 'Investeerders: groei mee met SocialNow OS | SocialNow', description: 'Wil je investeren in SocialNow OS? Doe een aanvraag, dan neemt Steef Komen persoonlijk contact met je op via invest@socialnow.nl.'},
  veiligheid: {title: 'Veiligheid en sleutelbelofte | SocialNow', description: 'Jouw sleutels zijn veilig. Zwart op wit. Wat SocialNow belooft over je API-sleutels, de veiligheidsfilm, en de sleutelbelofte als pdf.'},
  gebruik: {title: 'Aanvaardbaar gebruik | SocialNow', description: 'Wat wel en niet mag met SocialNow OS, onze hosting en onze e-mail.'},
};

// Zichtbare kruimel-labels per route (voor de BreadcrumbList). Vul aan waar nodig.
const crumbLabels = {
  producten: 'Producten',
  'het-os': 'Het OS',
  contact: 'Contact',
  diensten: 'Diensten',
  projecten: 'Projecten',
  prijzen: 'Prijzen',
  privacy: 'Privacybeleid',
  voorwaarden: 'Algemene voorwaarden',
  team: 'Team',
  vacatures: 'Vacatures',
  'gratis-website': 'Gratis website-upgrade',
  'black-friday': 'Black Friday Deal',
  'gratis-os-demo': 'Gratis OS-demo',
  'antwoord-aanvragen': 'Antwoord op aanvragen',
  audit: 'Gratis Google Ads audit',
  security: 'Gratis securityscan',
  blog: 'Blog',
  juridisch: 'Juridisch en compliance',
  verwerkersovereenkomst: 'Verwerkersovereenkomst',
  beveiliging: 'Beveiliging',
  cookies: 'Cookieverklaring',
  ai: 'AI-verklaring',
  gebruik: 'Aanvaardbaar gebruik',
  veiligheid: 'Veiligheid en sleutelbelofte',
  investeerders: 'Investeerders',
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const html = readFileSync('dist/index.html', 'utf8');

for (const [route, meta] of Object.entries(routeMeta)) {
  const url = `${BASE}/${route}`;
  const title = esc(meta.title);
  const desc = esc(meta.description);

  let out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${desc}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`);
  // Eigen deelbeeld per route (sinds /security, 22 oktober 2026); anders het algemene og-socialnow.jpg.
  if (meta.image) out = out
    .replace(/(<meta\s+property="og:image"\s+content=")[^"]*(")/, `$1${meta.image}$2`)
    .replace(/(<meta\s+name="twitter:image"\s+content=")[^"]*(")/, `$1${meta.image}$2`)
    .replace(/(<meta\s+property="og:image:alt"\s+content=")[^"]*(")/, `$1${esc(meta.imageAlt || meta.title)}$2`);

  if (route === 'antwoord-aanvragen') out = out.replace('</head>', '  <meta name="robots" content="noindex, nofollow" />\n</head>');

  // BreadcrumbList (GEO/SEO): Home > <route> — helpt Google breadcrumb-rich-results
  // en geeft AI-antwoordmachines de sitehiërarchie. Vóór </body> ingevoegd.
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: crumbLabels[route] || route, item: url },
    ],
  };
  const bcScript = `<script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>`;
  out = out.replace('</body>', `    ${bcScript}\n  </body>`);

  // /team: Person-graph (E-E-A-T voor Google AI-search — echte expertise tonen)
  if (route === 'team') {
    const person = (name, jobTitle) => ({ '@type': 'Person', name, jobTitle, worksFor: { '@id': `${BASE}/#organization` } });
    const teamGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        // 28 september 2026: dezelfde functies als proposal/content.ts.
        { ...person('Marinus Bergsma', 'Founder & CEO'), url: `${BASE}/team`, knowsAbout: ['AI Marketing', 'Branding', 'Graphic Design', 'Motion Design', 'Odoo'] },
        person('Jos Hollenberg', 'Head of Meta Ads'),
        person('Sergio Jovovic', 'Meta Ads en automations specialist'),
        person('Carmel Boon', 'Head of Video Production'),
        person('Sam van der Sluis', 'Lead Videographer'),
        person('Emma Peperkamp', 'Lead Photographer'),
        person('Isa Zoer', 'UGC & Content Creation · Social Media'),
        { ...person('Ruben Spyckerelle', 'B2B Appointment Setting'), image: `${BASE}/images/Ruben.webp`, sameAs: 'https://www.linkedin.com/in/ruben-spyckerelle/', knowsAbout: ['Appointment setting', 'Benelux', 'DACH'] },
        person('Nick van Keulen', 'Head of Google Ads & Search'),
        person('Elian Coellar', 'Head of Private Partnerships'),
        person('Fabiana Abauna', 'Head of New Partnerships'),
        { ...person('Ben Sterckx', 'Partnership Manager België'), image: `${BASE}/images/Ben-Sterckx.webp`, sameAs: 'https://www.linkedin.com/in/bensterckx/' },
        { ...person('Yvo Overhoff', 'Lead Flow Engineer'), image: `${BASE}/images/Yvo-Overhoff.webp` },
        { ...person('Maurits Poppelaars', 'Lead Flow Analyst'), image: `${BASE}/images/Maurits-Poppelaars.webp` },
        person('Sid van Kalken', 'Head of Web Development & AI Payments'),
        {
          '@type': 'Organization',
          '@id': `${BASE}/#komen-consultancy`,
          name: 'Komen Consultancy',
          url: 'https://www.komenconsultancy.com/',
          description: 'Partner van SocialNow voor slimme AI-systemen: financieel en strategisch fundament onder data-gedreven AI-producten.',
        },
        {
          ...person('Steef Komen', 'Partner · Head of Finance, Data & AI Payments'),
          worksFor: { '@id': `${BASE}/#komen-consultancy` },
          affiliation: { '@id': `${BASE}/#organization` },
        },
        {
          ...person('Michelle Yang', 'Head of Supply Chain, Operations & AI Payments'),
          worksFor: { '@id': `${BASE}/#komen-consultancy` },
          affiliation: { '@id': `${BASE}/#organization` },
        },
      ],
    };
    const teamScript = `<script type="application/ld+json">${JSON.stringify(teamGraph)}</script>`;
    out = out.replace('</body>', `    ${teamScript}\n  </body>`);
  }

  // /veiligheid: de beloftes en de pdf-links staan ook in de html, zodat de pagina zonder
  // JavaScript iets toont. Bron is proposal/veiligheid-beloftes.ts (regex, geen TS-compile).
  // data-vertaal zorgt dat scripts/localize-build.mjs de zinnen vertaalt in plaats van vervangt.
  if (route === 'veiligheid') {
    const bron = readFileSync('proposal/veiligheid-beloftes.ts', 'utf8');
    const lijst = (naam) => [...(bron.split(`export const ${naam}:`)[1] || '').split('];')[0].matchAll(/kop: "([^"]+)", tekst: "([^"]+)"/g)].map((m) => `<li><strong>${esc(m[1])}</strong> <span>${esc(m[2])}</span></li>`).join('');
    const noscript = `<noscript data-vertaal><div style="max-width:760px;margin:40px auto;padding:0 16px;color:#f5f5f5;font-family:Arial,sans-serif;line-height:1.5">`
      + `<h1>Jouw sleutels zijn veilig. Zwart op wit.</h1><ul>${lijst('BELOFTES')}</ul>`
      + `<h2>Zo koppel je veilig</h2><ol>${lijst('STAPPEN')}</ol>`
      + `<p><a href="/documenten/socialnow-sleutelbelofte-nl.pdf" style="color:#25d366">Sleutelbelofte, Nederlands (PDF)</a></p>`
      + `<p><a href="/documenten/socialnow-sleutelbelofte-en.pdf" style="color:#25d366">Sleutelbelofte, Engels (PDF)</a></p>`
      + `<p><a href="/video/veiligheid/vertrouwen-versleuteling-nl.mp4" style="color:#25d366">Bekijk de veiligheidsfilm</a></p>`
      + `<p><a href="/beveiliging" style="color:#25d366">Beveiliging en responsible disclosure</a></p>`
      + `<p><a href="/verwerkersovereenkomst" style="color:#25d366">Verwerkersovereenkomst</a></p></div></noscript>`;
    out = out.replace(/<noscript[\s\S]*?<\/noscript\s*>/, noscript);
  }

  mkdirSync(`dist/${route}`, { recursive: true });
  writeFileSync(`dist/${route}/index.html`, out);
}

// --- Project case-study pagina's (/project/:slug) -----------------------
// Deze routes stonden al in sitemap.xml maar kregen nooit een eigen
// dist/project/<slug>/index.html. GitHub Pages gaf dus een echte 404 zodra
// iemand (of Google, of een AI-crawler) zo'n project-URL rechtstreeks
// opende, en de pagina's deelden bij client-side navigatie de homepage-meta.
// Fix hieronder, in dezelfde stijl als routeMeta hierboven: meta wordt
// afgeleid uit data/projects.ts (regex-parse, geen TS-compile nodig in dit
// losse postbuild-script). Groeit automatisch mee met nieuwe projecten.
// Blijft het patroon slug/title/client/description als quoted strings in
// data/projects.ts staan, dan werkt dit vanzelf; wijkt dat ooit af, faalt
// de regex stil (0 project-pagina's) — check dan de console-telling onder.
const projectsSrc = readFileSync('data/projects.ts', 'utf8');
const projectMeta = {};
for (const block of projectsSrc.split(/\n {2}\{/).slice(1)) {
  const slug = block.match(/slug:\s*"([^"]+)"/)?.[1];
  const title = block.match(/title:\s*"([^"]+)"/)?.[1];
  const client = block.match(/client:\s*"([^"]+)"/)?.[1];
  const description = block.match(/description:\s*"([^"]+)"/)?.[1];
  if (slug && !projectMeta[slug] && title && description) {
    projectMeta[slug] = { title, client, description };
  }
}

for (const [slug, p] of Object.entries(projectMeta)) {
  const url = `${BASE}/project/${slug}`;
  const pageTitle = esc(`${p.title}${p.client && p.client !== p.title ? ' · ' + p.client : ''} | SocialNow Cases`);
  const desc = esc(p.description);

  let out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${pageTitle}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${desc}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${pageTitle}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${pageTitle}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`);

  // BreadcrumbList + CreativeWork (GEO/SEO): geeft Google en AI-antwoordmachines
  // de sitehiërarchie én een citeerbaar feitenblok per case.
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Projecten', item: `${BASE}/projecten` },
      { '@type': 'ListItem', position: 3, name: p.title, item: url },
    ],
  };
  const creativeWork = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: p.title,
    ...(p.client ? { about: p.client } : {}),
    description: p.description,
    url,
    creator: { '@id': `${BASE}/#organization` },
  };
  out = out.replace(
    '</body>',
    `    <script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>\n` +
    `    <script type="application/ld+json">${JSON.stringify(creativeWork)}</script>\n  </body>`
  );

  mkdirSync(`dist/project/${slug}`, { recursive: true });
  writeFileSync(`dist/project/${slug}/index.html`, out);
}

// --- Blog-artikelen (/blog/:slug) ----------------------------------------
// Bron is data/posts.json, echte JSON dus geen regex-parse nodig zoals bij
// projects.ts hierboven. Elk artikel krijgt een eigen index.html met unieke
// SEO-meta, BreadcrumbList, BlogPosting (met articleBody) en, als het
// artikel faqs heeft, een FAQPage. Groeit vanzelf mee zodra de dagelijkse
// schrijftaak een nieuw artikel toevoegt aan posts.json; niets hieronder
// hoeft daarvoor aangepast te worden.
let posts = [];
try {
  posts = JSON.parse(readFileSync('data/posts.json', 'utf8'));
} catch (err) {
  console.warn('[postbuild] data/posts.json niet gevonden of ongeldig, blog-paginas overgeslagen:', err.message);
}

for (const post of posts) {
  const url = `${BASE}/blog/${post.slug}`;
  const title = esc(`${post.title} | SocialNow Blog`);
  const desc = esc(post.excerpt);

  let out = html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${desc}$2`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${desc}$2`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${title}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${desc}$2`);

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${BASE}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  };
  const blogPosting = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    articleBody: post.body.replace(/^#+\s*/gm, '').replace(/^[-*>]\s*/gm, ''),
    datePublished: post.date,
    dateModified: post.date,
    image: `${BASE}/${post.coverImage}`,
    url,
    author: { '@id': `${BASE}/#organization` },
    publisher: { '@id': `${BASE}/#organization` },
    mainEntityOfPage: url,
  };
  let scripts =
    `    <script type="application/ld+json">${JSON.stringify(breadcrumb)}</script>\n` +
    `    <script type="application/ld+json">${JSON.stringify(blogPosting)}</script>\n`;

  if (post.faqs && post.faqs.length > 0) {
    const faqPage = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    };
    scripts += `    <script type="application/ld+json">${JSON.stringify(faqPage)}</script>\n`;
  }
  out = out.replace('</body>', `${scripts}  </body>`);

  mkdirSync(`dist/blog/${post.slug}`, { recursive: true });
  writeFileSync(`dist/blog/${post.slug}/index.html`, out);
}

copyFileSync('dist/index.html', 'dist/404.html');
// /book is dezelfde afspraakpagina als /afspraak (Vercel herschrijft, GitHub Pages heeft een eigen kopie nodig).
mkdirSync('dist/book', { recursive: true });
copyFileSync('dist/afspraak/index.html', 'dist/book/index.html');

// Oude previewlinks blijven bereikbaar met dezelfde gekozen Signature-stijl.
// De preview blijft noindex; de hoofdwebsite is nu Signature.
const previewRoutes = ['', 'stijlen', 'het-os', 'projecten', 'diensten', 'prijzen', 'team', 'blog', 'contact', 'privacy', 'voorwaarden',
  ...Object.keys(projectMeta).map(slug => `project/${slug}`),
  ...posts.map(post => `blog/${post.slug}`),
];
for (const route of previewRoutes) {
  mkdirSync(`dist/voorstel/${route}`, { recursive: true });
  copyFileSync('dist/voorstel.html', `dist/voorstel/${route}/index.html`);
}
console.log(`[postbuild] ${previewRoutes.length} volledige previewroutes geschreven (noindex)`);

// --- sitemap.xml volledig herbouwen ---------------------------------------
// Was handmatig onderhouden in public/sitemap.xml (nog aanwezig als
// pre-build placeholder, maar wordt hieronder overschreven). Nu afgeleid
// van dezelfde bronnen als hierboven (routeMeta, projectMeta, posts) zodat
// een nieuwe route, project of blogartikel nooit meer vergeten kan worden,
// ook niet door de dagelijkse geplande taak.
const routeSitemapMeta = {
  diensten: { changefreq: 'monthly', priority: '0.9' },
  projecten: { changefreq: 'weekly', priority: '0.9' },
  prijzen: { changefreq: 'monthly', priority: '0.8' },
  team: { changefreq: 'monthly', priority: '0.7' },
  privacy: { changefreq: 'yearly', priority: '0.3' },
  voorwaarden: { changefreq: 'yearly', priority: '0.3' },
  blog: { changefreq: 'daily', priority: '0.8' },
};

const sitemapUrls = [
  { loc: `${BASE}/`, changefreq: 'weekly', priority: '1.0' },
  ...Object.keys(routeMeta).filter((route) => route !== 'antwoord-aanvragen' && route !== 'prijzen').map((route) => ({
    loc: `${BASE}/${route}`,
    ...(routeSitemapMeta[route] || { changefreq: 'monthly', priority: '0.7' }),
  })),
  ...Object.keys(projectMeta).map((slug) => ({
    loc: `${BASE}/project/${slug}`,
    changefreq: 'monthly',
    priority: '0.7',
  })),
  ...posts.map((post) => ({
    loc: `${BASE}/blog/${post.slug}`,
    changefreq: 'monthly',
    priority: '0.6',
    lastmod: post.date,
  })),
];

const sitemapXml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  sitemapUrls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    ${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`
    )
    .join('\n') +
  '\n</urlset>\n';

writeFileSync('dist/sitemap.xml', sitemapXml);

console.log(`[postbuild] ${Object.keys(routeMeta).length} route-pagina's + ${Object.keys(projectMeta).length} project-pagina's + ${posts.length} blog-pagina's (unieke SEO-meta) + SPA 404-fallback + sitemap.xml (${sitemapUrls.length} urls) geschreven`);

await import("./localize-build.mjs");
// 30 september 2026: daarna krijgt elke route-HTML de echte inhoud van de app (zie prerender.mjs).
await import("./prerender.mjs");
await import("./apply-brand-seo.mjs");

// 3 december 2026 (seo-techniek): /gratis-website is alleen een doorverwijzing naar /black-friday (vercel.json, 308).
// Een doorverwijzing hoort niet in de sitemap; de pagina's zelf blijven bestaan voor oude links buiten Vercel.
{
  const kaart = readFileSync('dist/sitemap.xml', 'utf8');
  writeFileSync('dist/sitemap.xml', kaart.replace(/\s*<url>\s*<loc>https:\/\/socialnow\.nl(?:\/[a-z]{2})?\/gratis-website<\/loc>[\s\S]*?<\/url>/g, ''));
}

// 6 november 2026 (Indexworld M10): /connect is een losse pagina in public/connect, buiten de app. Pas hier in de sitemap,
// ná prerender en localize-build, want die lezen de sitemap en verwachten bij elke url een app-pagina met een lege root.
{
  const kaart = readFileSync('dist/sitemap.xml', 'utf8');
  const connect = `${BASE}/connect`;
  if (!kaart.includes(`<loc>${connect}</loc>`)) {
    writeFileSync('dist/sitemap.xml', kaart.replace('</urlset>', `<url><loc>${connect}</loc><changefreq>weekly</changefreq><priority>0.8</priority></url>\n</urlset>`));
  }
}

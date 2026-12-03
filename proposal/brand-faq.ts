import type { Language } from "./i18n/context";

export type BrandFaqId = "connection" | "who-for" | "partners" | "free-os" | "custom" | "human-ai" | "odoo" | "connect" | "websites" | "branding" | "results" | "location";
export interface BrandFaqItem {
  readonly id: BrandFaqId;
  readonly question: string;
  readonly answer: string;
}
export interface BrandFaqContent {
  readonly heading: string;
  readonly items: readonly BrandFaqItem[];
}

// Confirmed SocialNow offer and relationships; translations live here so rendered
// answers and any future structured data can use exactly the same source.
const faq: Record<Language, BrandFaqContent> = {
  nl: {
    heading: "Veelgestelde vragen over SocialNow",
    items: [
      { id: "connection", question: "Wat is SocialNow?", answer: "SocialNow is een bedrijf en partnernetwerk uit Amsterdam voor branding, content, marketing en software. Wij helpen ondernemers en bedrijven hun doelen halen, met echte experts en AI. SocialNow Connect verbindt klanten met zelfstandige experts en SocialNow OS is de AI-gestuurde persoonlijke werkplek, met echte professionals en menselijk contact." },
      { id: "who-for", question: "Voor wie is SocialNow?", answer: "Voor ondernemers en bedrijven die willen groeien en één vast aanspreekpunt zoeken voor hun merk, website, content en software. Onze klanten lopen uiteen van een restaurant in Amsterdam tot een installateur van thuisbatterijen en een vastgoedplatform." },
      { id: "free-os", question: "Hoeveel kost het SocialNow OS?", answer: "Het SocialNow OS is gratis: 10 GB opslag, 2 mensen uitnodigen en een gratis website en rebranding. Meer nodig? Alles daarna, zoals growth, ERP & CRM en cybersecurity, maken we op maat en op aanvraag." },
      { id: "odoo", question: "Heb ik Odoo nodig voor SocialNow OS?", answer: "Nee. Odoo is een optionele koppeling voor bedrijven die hun Odoo-omgeving met SocialNow OS willen verbinden. Odoo is geen vereiste om met SocialNow OS te starten." },
      { id: "connect", question: "Wat is SocialNow Connect?", answer: "SocialNow Connect verbindt klanten met zelfstandige experts uit ons netwerk, voor branding, content, marketing en software. Je vertelt wat je wilt bereiken, wij stellen het team samen en jij houdt één aanspreekpunt. Samenwerken via Connect is altijd maatwerk, op aanvraag." },
      { id: "partners", question: "Wat is een SocialNow-partner?", answer: "Een partner is een zelfstandige ondernemer die expertise bijdraagt aan producten en opdrachten voor klanten. Partners werken vanuit hun eigen onderneming samen met SocialNow." },
      { id: "custom", question: "Hoe werkt maatwerk en wie betaalt de partners?", answer: "Bij maatwerk organiseert en betaalt SocialNow de juiste partners. Je krijgt een voorstel op maat en hebt één aanspreekpunt. SocialNow bewaakt de kwaliteit." },
      { id: "websites", question: "Bouwt SocialNow ook websites?", answer: "Ja. SocialNow ontwerpt en bouwt websites, van een gratis websitedemo tot een complete site met content, formulieren en koppelingen. Voorbeelden zijn kwhgarant.nl, vdz-brigade.nl en ilgordo.nl. Een website op maat is op aanvraag." },
      { id: "branding", question: "Doet SocialNow ook branding en content?", answer: "Ja. SocialNow maakt huisstijlen, campagnes, fotografie, video en animatie, en zet content en advertenties in. Wij werkten onder meer voor AZ Alkmaar, RAVEG, DAY&NITE en Light Art Collection. Branding en content zijn maatwerk, op aanvraag." },
      { id: "results", question: "Welke resultaten haalt SocialNow voor klanten?", answer: "Twee voorbeelden. De nieuwe website van kWh Garant leverde in de eerste week 100 leads op. VDZ Brigade behaalde € 100.000 omzet in één maand, vanaf nul online zichtbaarheid. Meer cases staan op socialnow.nl/projecten." },
      { id: "human-ai", question: "Hoe combineert SocialNow menselijk contact en AI?", answer: "Persoonlijk contact blijft centraal staan. AI-technologie ondersteunt de producten en het werk van onze partners. Human Connection. Powered by AI Technology." },
      { id: "location", question: "Waar zit SocialNow?", answer: "SocialNow zit in Amsterdam en werkt voor klanten in Nederland en daarbuiten. Je bereikt ons persoonlijk via socialnow.nl/contact." },
    ],
  },
  en: {
    heading: "Frequently asked questions about SocialNow",
    items: [
      { id: "connection", question: "What is SocialNow?", answer: "SocialNow is a company and partner network from Amsterdam for branding, content, marketing and software. We help entrepreneurs and businesses reach their goals, with real experts and AI. SocialNow Connect links clients with independent experts, and SocialNow OS is the AI-driven personal workspace, with real professionals and human contact." },
      { id: "who-for", question: "Who is SocialNow for?", answer: "For entrepreneurs and businesses that want to grow and are looking for one point of contact for their brand, website, content and software. Our clients range from a restaurant in Amsterdam to a home battery installer and a real estate platform." },
      { id: "free-os", question: "How much does SocialNow OS cost?", answer: "SocialNow OS is free: 10 GB of storage, invite 2 people, and a free website and rebrand. Need more? Everything beyond that, such as growth, ERP & CRM and cybersecurity, we build to measure, on request." },
      { id: "odoo", question: "Do I need Odoo to use SocialNow OS?", answer: "No. Odoo is an optional integration for businesses that want to connect their Odoo environment to SocialNow OS. Odoo is not required to get started with SocialNow OS." },
      { id: "connect", question: "What is SocialNow Connect?", answer: "SocialNow Connect links clients with independent experts from our network, for branding, content, marketing and software. You tell us what you want to achieve, we put the team together and you keep one point of contact. Working together through Connect is always custom, on request." },
      { id: "partners", question: "What is a SocialNow partner?", answer: "A partner is an independent entrepreneur who contributes expertise to products and customer projects. Partners collaborate with SocialNow through their own businesses." },
      { id: "custom", question: "How does custom work operate, and who pays the partners?", answer: "For custom work, SocialNow coordinates and pays the appropriate partners. You receive a tailored proposal and have one point of contact. SocialNow oversees quality." },
      { id: "websites", question: "Does SocialNow build websites?", answer: "Yes. SocialNow designs and builds websites, from a free website demo to a complete site with content, forms and integrations. Examples include kwhgarant.nl, vdz-brigade.nl and ilgordo.nl. A custom website is available on request." },
      { id: "branding", question: "Does SocialNow do branding and content?", answer: "Yes. SocialNow creates brand identities, campaigns, photography, video and animation, and runs content and advertising. Clients include AZ Alkmaar, RAVEG, DAY&NITE and Light Art Collection. Branding and content are custom, on request." },
      { id: "results", question: "What results does SocialNow achieve for clients?", answer: "Two examples. The new kWh Garant website generated 100 leads in the first week. VDZ Brigade achieved € 100,000 in revenue in one month, starting from zero online visibility. More cases are at socialnow.nl/projecten." },
      { id: "human-ai", question: "How does SocialNow combine human contact and AI?", answer: "Personal contact remains central. AI technology supports the products and our partners’ work. Human Connection. Powered by AI Technology." },
      { id: "location", question: "Where is SocialNow based?", answer: "SocialNow is based in Amsterdam and works for clients in the Netherlands and beyond. You can reach us personally at socialnow.nl/contact." },
    ],
  },
  de: {
    heading: "Häufige Fragen zu SocialNow",
    items: [
      { id: "connection", question: "Was ist SocialNow?", answer: "SocialNow ist ein Unternehmen und Partnernetzwerk aus Amsterdam für Branding, Content, Marketing und Software. Wir helfen Unternehmern und Unternehmen, ihre Ziele zu erreichen, mit echten Experten und KI. SocialNow Connect verbindet Kunden mit selbstständigen Experten, und SocialNow OS ist der KI-gestützte persönliche Arbeitsplatz, mit echten Fachleuten und persönlichem Kontakt." },
      { id: "who-for", question: "Für wen ist SocialNow?", answer: "Für Unternehmer und Unternehmen, die wachsen wollen und einen festen Ansprechpartner für Marke, Website, Content und Software suchen. Unsere Kunden reichen von einem Restaurant in Amsterdam bis zu einem Installateur für Heimspeicher und einer Immobilienplattform." },
      { id: "free-os", question: "Was kostet SocialNow OS?", answer: "SocialNow OS ist kostenlos: 10 GB Speicher, 2 Personen einladen und eine kostenlose Website mit Rebranding. Mehr nötig? Alles darüber hinaus, etwa Growth, ERP & CRM und Cybersecurity, bauen wir maßgeschneidert und auf Anfrage." },
      { id: "odoo", question: "Brauche ich Odoo für SocialNow OS?", answer: "Nein. Odoo ist eine optionale Anbindung für Unternehmen, die ihre Odoo-Umgebung mit SocialNow OS verbinden möchten. Odoo ist keine Voraussetzung für den Einstieg in SocialNow OS." },
      { id: "connect", question: "Was ist SocialNow Connect?", answer: "SocialNow Connect verbindet Kunden mit selbstständigen Experten aus unserem Netzwerk, für Branding, Content, Marketing und Software. Du sagst uns, was du erreichen willst, wir stellen das Team zusammen und du behältst einen Ansprechpartner. Die Zusammenarbeit über Connect ist immer maßgeschneidert, auf Anfrage." },
      { id: "partners", question: "Was ist ein SocialNow-Partner?", answer: "Ein Partner ist ein selbstständiger Unternehmer, der Fachwissen zu Produkten und Kundenprojekten beiträgt. Partner arbeiten über ihre eigenen Unternehmen mit SocialNow zusammen." },
      { id: "custom", question: "Wie funktionieren individuelle Lösungen und wer bezahlt die Partner?", answer: "Bei individuellen Lösungen koordiniert und bezahlt SocialNow die passenden Partner. Du erhältst ein individuelles Angebot und hast einen Ansprechpartner. SocialNow überwacht die Qualität." },
      { id: "websites", question: "Baut SocialNow auch Websites?", answer: "Ja. SocialNow gestaltet und baut Websites, von einer kostenlosen Website-Demo bis zu einer kompletten Website mit Content, Formularen und Anbindungen. Beispiele sind kwhgarant.nl, vdz-brigade.nl und ilgordo.nl. Eine maßgeschneiderte Website gibt es auf Anfrage." },
      { id: "branding", question: "Macht SocialNow auch Branding und Content?", answer: "Ja. SocialNow entwickelt Markenauftritte, Kampagnen, Fotografie, Video und Animation und setzt Content und Werbung ein. Zu den Kunden gehören AZ Alkmaar, RAVEG, DAY&NITE und Light Art Collection. Branding und Content sind maßgeschneidert, auf Anfrage." },
      { id: "results", question: "Welche Ergebnisse erzielt SocialNow für Kunden?", answer: "Zwei Beispiele. Die neue Website von kWh Garant brachte in der ersten Woche 100 Leads. VDZ Brigade erzielte € 100.000 Umsatz in einem Monat, ausgehend von null Online-Sichtbarkeit. Weitere Cases unter socialnow.nl/projecten." },
      { id: "human-ai", question: "Wie verbindet SocialNow persönlichen Kontakt und KI?", answer: "Persönlicher Kontakt bleibt im Mittelpunkt. KI-Technologie unterstützt die Produkte und die Arbeit unserer Partner. Human Connection. Powered by AI Technology." },
      { id: "location", question: "Wo sitzt SocialNow?", answer: "SocialNow sitzt in Amsterdam und arbeitet für Kunden in den Niederlanden und darüber hinaus. Du erreichst uns persönlich über socialnow.nl/contact." },
    ],
  },
  fr: {
    heading: "Questions fréquentes sur SocialNow",
    items: [
      { id: "connection", question: "Qu’est-ce que SocialNow ?", answer: "SocialNow est une entreprise et un réseau de partenaires basé à Amsterdam, spécialisé en branding, contenu, marketing et logiciels. Nous aidons entrepreneurs et entreprises à atteindre leurs objectifs, avec de vrais experts et l’IA. SocialNow Connect relie les clients à des experts indépendants, et SocialNow OS est l’espace de travail personnel piloté par l’IA, avec de vrais professionnels et un contact humain." },
      { id: "who-for", question: "À qui s’adresse SocialNow ?", answer: "Aux entrepreneurs et entreprises qui veulent se développer et cherchent un interlocuteur unique pour leur marque, leur site web, leur contenu et leurs logiciels. Nos clients vont d’un restaurant à Amsterdam à un installateur de batteries domestiques et une plateforme immobilière." },
      { id: "free-os", question: "Combien coûte SocialNow OS ?", answer: "SocialNow OS est gratuit : 10 Go de stockage, 2 personnes à inviter, et un site web et un rebranding offerts. Besoin de plus ? Tout le reste, comme la croissance, l'ERP & CRM et la cybersécurité, nous le réalisons sur mesure et sur demande." },
      { id: "odoo", question: "Ai-je besoin d’Odoo pour utiliser SocialNow OS ?", answer: "Non. Odoo est une intégration facultative pour les entreprises qui souhaitent connecter leur environnement Odoo à SocialNow OS. Odoo n’est pas nécessaire pour commencer à utiliser SocialNow OS." },
      { id: "connect", question: "Qu’est-ce que SocialNow Connect ?", answer: "SocialNow Connect relie les clients à des experts indépendants de notre réseau, en branding, contenu, marketing et logiciels. Vous nous dites ce que vous voulez atteindre, nous constituons l’équipe et vous gardez un interlocuteur unique. Travailler via Connect est toujours sur mesure, sur demande." },
      { id: "partners", question: "Qu’est-ce qu’un partenaire SocialNow ?", answer: "Un partenaire est un entrepreneur indépendant qui apporte son expertise aux produits et aux projets des clients. Les partenaires collaborent avec SocialNow par l’intermédiaire de leur propre entreprise." },
      { id: "custom", question: "Comment fonctionne le sur-mesure et qui paie les partenaires ?", answer: "Pour les prestations sur mesure, SocialNow coordonne et rémunère les partenaires adaptés. Vous recevez une proposition personnalisée et disposez d’un interlocuteur unique. SocialNow veille à la qualité." },
      { id: "websites", question: "SocialNow crée-t-il aussi des sites web ?", answer: "Oui. SocialNow conçoit et développe des sites web, d’une démo gratuite à un site complet avec contenu, formulaires et intégrations. Exemples : kwhgarant.nl, vdz-brigade.nl et ilgordo.nl. Un site sur mesure est disponible sur demande." },
      { id: "branding", question: "SocialNow fait-il aussi du branding et du contenu ?", answer: "Oui. SocialNow crée des identités de marque, des campagnes, de la photographie, de la vidéo et de l’animation, et gère contenu et publicité. Parmi nos clients : AZ Alkmaar, RAVEG, DAY&NITE et Light Art Collection. Branding et contenu sont sur mesure, sur demande." },
      { id: "results", question: "Quels résultats SocialNow obtient-il pour ses clients ?", answer: "Deux exemples. Le nouveau site de kWh Garant a généré 100 prospects dès la première semaine. VDZ Brigade a réalisé 100 000 € de chiffre d’affaires en un mois, en partant de zéro visibilité en ligne. D’autres cas sur socialnow.nl/projecten." },
      { id: "human-ai", question: "Comment SocialNow associe-t-il contact humain et IA ?", answer: "Le contact personnel reste au cœur de notre approche. L’IA soutient les produits et le travail de nos partenaires. Human Connection. Powered by AI Technology." },
      { id: "location", question: "Où se trouve SocialNow ?", answer: "SocialNow est basé à Amsterdam et travaille pour des clients aux Pays-Bas et au-delà. Vous pouvez nous joindre personnellement via socialnow.nl/contact." },
    ],
  },
  es: {
    heading: "Preguntas frecuentes sobre SocialNow",
    items: [
      { id: "connection", question: "¿Qué es SocialNow?", answer: "SocialNow es una empresa y una red de socios de Ámsterdam dedicada al branding, el contenido, el marketing y el software. Ayudamos a emprendedores y empresas a alcanzar sus objetivos, con expertos reales e IA. SocialNow Connect une a clientes con expertos independientes, y SocialNow OS es el espacio de trabajo personal impulsado por IA, con profesionales reales y contacto humano." },
      { id: "who-for", question: "¿Para quién es SocialNow?", answer: "Para emprendedores y empresas que quieren crecer y buscan un único punto de contacto para su marca, web, contenido y software. Nuestros clientes van desde un restaurante en Ámsterdam hasta un instalador de baterías domésticas y una plataforma inmobiliaria." },
      { id: "free-os", question: "¿Cuánto cuesta SocialNow OS?", answer: "SocialNow OS es gratis: 10 GB de almacenamiento, invitar a 2 personas y una web y rebranding gratis. ¿Necesitas más? Todo lo demás, como crecimiento, ERP & CRM y ciberseguridad, lo hacemos a medida y bajo petición." },
      { id: "odoo", question: "¿Necesito Odoo para utilizar SocialNow OS?", answer: "No. Odoo es una integración opcional para empresas que desean conectar su entorno Odoo con SocialNow OS. Odoo no es necesario para empezar a utilizar SocialNow OS." },
      { id: "connect", question: "¿Qué es SocialNow Connect?", answer: "SocialNow Connect une a clientes con expertos independientes de nuestra red, en branding, contenido, marketing y software. Nos cuentas qué quieres lograr, formamos el equipo y mantienes un único punto de contacto. Trabajar a través de Connect es siempre a medida, bajo petición." },
      { id: "partners", question: "¿Qué es un socio de SocialNow?", answer: "Un socio es un empresario independiente que aporta su experiencia a productos y proyectos para clientes. Los socios colaboran con SocialNow a través de sus propias empresas." },
      { id: "custom", question: "¿Cómo funcionan los trabajos a medida y quién paga a los socios?", answer: "Para los trabajos a medida, SocialNow coordina y paga a los socios adecuados. Recibes una propuesta personalizada y tienes un único punto de contacto. SocialNow supervisa la calidad." },
      { id: "websites", question: "¿SocialNow también crea sitios web?", answer: "Sí. SocialNow diseña y desarrolla sitios web, desde una demo gratuita hasta un sitio completo con contenido, formularios e integraciones. Ejemplos: kwhgarant.nl, vdz-brigade.nl e ilgordo.nl. Una web a medida está disponible bajo petición." },
      { id: "branding", question: "¿SocialNow también hace branding y contenido?", answer: "Sí. SocialNow crea identidades de marca, campañas, fotografía, vídeo y animación, y gestiona contenido y publicidad. Entre sus clientes están AZ Alkmaar, RAVEG, DAY&NITE y Light Art Collection. Branding y contenido son a medida, bajo petición." },
      { id: "results", question: "¿Qué resultados logra SocialNow para sus clientes?", answer: "Dos ejemplos. La nueva web de kWh Garant generó 100 contactos comerciales en la primera semana. VDZ Brigade logró 100.000 € de facturación en un mes, partiendo de cero visibilidad online. Más casos en socialnow.nl/projecten." },
      { id: "human-ai", question: "¿Cómo combina SocialNow el contacto humano y la IA?", answer: "El trato personal sigue siendo central. La tecnología de IA apoya los productos y el trabajo de nuestros socios. Human Connection. Powered by AI Technology." },
      { id: "location", question: "¿Dónde está SocialNow?", answer: "SocialNow está en Ámsterdam y trabaja para clientes en los Países Bajos y fuera de ellos. Puedes contactarnos personalmente en socialnow.nl/contact." },
    ],
  },
  it: {
    heading: "Domande frequenti su SocialNow",
    items: [
      { id: "connection", question: "Che cos’è SocialNow?", answer: "SocialNow è un’azienda e una rete di partner di Amsterdam per branding, contenuti, marketing e software. Aiutiamo imprenditori e aziende a raggiungere i loro obiettivi, con veri esperti e l’IA. SocialNow Connect collega i clienti con esperti indipendenti, e SocialNow OS è lo spazio di lavoro personale guidato dall’IA, con veri professionisti e contatto umano." },
      { id: "who-for", question: "Per chi è SocialNow?", answer: "Per imprenditori e aziende che vogliono crescere e cercano un unico referente per marchio, sito web, contenuti e software. I nostri clienti vanno da un ristorante ad Amsterdam a un installatore di batterie domestiche e una piattaforma immobiliare." },
      { id: "free-os", question: "Quanto costa SocialNow OS?", answer: "SocialNow OS è gratuito: 10 GB di spazio, 2 persone da invitare e un sito web e rebranding gratuiti. Ti serve di più? Tutto il resto, come crescita, ERP & CRM e cybersecurity, lo realizziamo su misura e su richiesta." },
      { id: "odoo", question: "Ho bisogno di Odoo per usare SocialNow OS?", answer: "No. Odoo è un’integrazione facoltativa per le aziende che desiderano collegare il proprio ambiente Odoo a SocialNow OS. Odoo non è necessario per iniziare a usare SocialNow OS." },
      { id: "connect", question: "Che cos’è SocialNow Connect?", answer: "SocialNow Connect collega i clienti con esperti indipendenti della nostra rete, per branding, contenuti, marketing e software. Ci dici cosa vuoi ottenere, noi formiamo il team e tu mantieni un unico referente. Lavorare tramite Connect è sempre su misura, su richiesta." },
      { id: "partners", question: "Che cos’è un partner SocialNow?", answer: "Un partner è un imprenditore indipendente che contribuisce con le proprie competenze ai prodotti e ai progetti dei clienti. I partner collaborano con SocialNow attraverso le proprie imprese." },
      { id: "custom", question: "Come funzionano i lavori su misura e chi paga i partner?", answer: "Per i lavori su misura, SocialNow coordina e paga i partner adatti. Ricevi una proposta personalizzata e hai un unico referente. SocialNow supervisiona la qualità." },
      { id: "websites", question: "SocialNow realizza anche siti web?", answer: "Sì. SocialNow progetta e sviluppa siti web, da una demo gratuita a un sito completo con contenuti, moduli e integrazioni. Esempi: kwhgarant.nl, vdz-brigade.nl e ilgordo.nl. Un sito su misura è disponibile su richiesta." },
      { id: "branding", question: "SocialNow si occupa anche di branding e contenuti?", answer: "Sì. SocialNow crea identità di marca, campagne, fotografia, video e animazione, e gestisce contenuti e pubblicità. Tra i clienti AZ Alkmaar, RAVEG, DAY&NITE e Light Art Collection. Branding e contenuti sono su misura, su richiesta." },
      { id: "results", question: "Quali risultati ottiene SocialNow per i clienti?", answer: "Due esempi. Il nuovo sito di kWh Garant ha generato 100 contatti nella prima settimana. VDZ Brigade ha realizzato 100.000 € di fatturato in un mese, partendo da zero visibilità online. Altri casi su socialnow.nl/projecten." },
      { id: "human-ai", question: "Come combina SocialNow il contatto umano e l’IA?", answer: "Il contatto personale resta al centro. La tecnologia IA supporta i prodotti e il lavoro dei nostri partner. Human Connection. Powered by AI Technology." },
      { id: "location", question: "Dove si trova SocialNow?", answer: "SocialNow ha sede ad Amsterdam e lavora per clienti nei Paesi Bassi e all’estero. Puoi contattarci personalmente su socialnow.nl/contact." },
    ],
  },
  pt: {
    heading: "Perguntas frequentes sobre a SocialNow",
    items: [
      { id: "connection", question: "O que é a SocialNow?", answer: "A SocialNow é uma empresa e uma rede de parceiros de Amesterdão para branding, conteúdos, marketing e software. Ajudamos empresários e empresas a atingir os seus objetivos, com especialistas reais e IA. O SocialNow Connect liga clientes a especialistas independentes, e o SocialNow OS é o espaço de trabalho pessoal orientado por IA, com profissionais reais e contacto humano." },
      { id: "who-for", question: "Para quem é a SocialNow?", answer: "Para empresários e empresas que querem crescer e procuram um único ponto de contacto para a sua marca, site, conteúdos e software. Os nossos clientes vão de um restaurante em Amesterdão a um instalador de baterias domésticas e uma plataforma imobiliária." },
      { id: "free-os", question: "Quanto custa o SocialNow OS?", answer: "O SocialNow OS é gratuito: 10 GB de armazenamento, convidar 2 pessoas e um site e rebranding grátis. Precisa de mais? Tudo o resto, como crescimento, ERP & CRM e cibersegurança, fazemos à medida e mediante pedido." },
      { id: "odoo", question: "Preciso do Odoo para utilizar o SocialNow OS?", answer: "Não. O Odoo é uma integração opcional para empresas que desejam ligar o seu ambiente Odoo ao SocialNow OS. O Odoo não é necessário para começar a utilizar o SocialNow OS." },
      { id: "connect", question: "O que é o SocialNow Connect?", answer: "O SocialNow Connect liga clientes a especialistas independentes da nossa rede, em branding, conteúdos, marketing e software. Diz-nos o que quer alcançar, nós formamos a equipa e mantém um único ponto de contacto. Trabalhar através do Connect é sempre à medida, mediante pedido." },
      { id: "partners", question: "O que é um parceiro SocialNow?", answer: "Um parceiro é um empresário independente que contribui com a sua experiência para produtos e projetos de clientes. Os parceiros colaboram com a SocialNow através das suas próprias empresas." },
      { id: "custom", question: "Como funcionam os trabalhos à medida e quem paga aos parceiros?", answer: "Nos trabalhos à medida, a SocialNow coordena e paga aos parceiros adequados. Recebes uma proposta personalizada e tens um único ponto de contacto. A SocialNow acompanha a qualidade." },
      { id: "websites", question: "A SocialNow também cria sites?", answer: "Sim. A SocialNow desenha e desenvolve sites, desde uma demo gratuita até um site completo com conteúdos, formulários e integrações. Exemplos: kwhgarant.nl, vdz-brigade.nl e ilgordo.nl. Um site à medida está disponível mediante pedido." },
      { id: "branding", question: "A SocialNow também faz branding e conteúdos?", answer: "Sim. A SocialNow cria identidades de marca, campanhas, fotografia, vídeo e animação, e gere conteúdos e publicidade. Entre os clientes estão AZ Alkmaar, RAVEG, DAY&NITE e Light Art Collection. Branding e conteúdos são à medida, mediante pedido." },
      { id: "results", question: "Que resultados a SocialNow obtém para os clientes?", answer: "Dois exemplos. O novo site da kWh Garant gerou 100 contactos comerciais na primeira semana. A VDZ Brigade alcançou 100.000 € de faturação num mês, partindo de zero visibilidade online. Mais casos em socialnow.nl/projecten." },
      { id: "human-ai", question: "Como combina a SocialNow o contacto humano e a IA?", answer: "O contacto pessoal continua a ser central. A tecnologia de IA apoia os produtos e o trabalho dos nossos parceiros. Human Connection. Powered by AI Technology." },
      { id: "location", question: "Onde fica a SocialNow?", answer: "A SocialNow fica em Amesterdão e trabalha para clientes nos Países Baixos e fora deles. Pode contactar-nos pessoalmente em socialnow.nl/contact." },
    ],
  },
  pl: {
    heading: "Najczęstsze pytania o SocialNow",
    items: [
      { id: "connection", question: "Czym jest SocialNow?", answer: "SocialNow to firma i sieć partnerów z Amsterdamu zajmująca się brandingiem, treściami, marketingiem i oprogramowaniem. Pomagamy przedsiębiorcom i firmom osiągać cele, z prawdziwymi ekspertami i AI. SocialNow Connect łączy klientów z niezależnymi ekspertami, a SocialNow OS to osobiste miejsce pracy napędzane przez AI, z prawdziwymi profesjonalistami i ludzkim kontaktem." },
      { id: "who-for", question: "Dla kogo jest SocialNow?", answer: "Dla przedsiębiorców i firm, które chcą rosnąć i szukają jednego punktu kontaktu dla marki, strony, treści i oprogramowania. Nasi klienci to m.in. restauracja w Amsterdamie, instalator domowych magazynów energii i platforma nieruchomości." },
      { id: "free-os", question: "Ile kosztuje SocialNow OS?", answer: "SocialNow OS jest bezpłatny: 10 GB przestrzeni, zaproszenie 2 osób oraz darmowa strona i rebranding. Potrzebujesz więcej? Wszystko ponad to, jak wzrost, ERP & CRM i cyberbezpieczeństwo, robimy na miarę i na zapytanie." },
      { id: "odoo", question: "Czy potrzebuję Odoo, aby korzystać z SocialNow OS?", answer: "Nie. Odoo to opcjonalna integracja dla firm, które chcą połączyć swoje środowisko Odoo z SocialNow OS. Odoo nie jest wymagane, aby zacząć korzystać z SocialNow OS." },
      { id: "connect", question: "Czym jest SocialNow Connect?", answer: "SocialNow Connect łączy klientów z niezależnymi ekspertami z naszej sieci, w zakresie brandingu, treści, marketingu i oprogramowania. Mówisz, co chcesz osiągnąć, my kompletujemy zespół, a Ty masz jeden punkt kontaktu. Współpraca przez Connect jest zawsze na miarę, na zapytanie." },
      { id: "partners", question: "Kim jest partner SocialNow?", answer: "Partner to niezależny przedsiębiorca, który wnosi swoją wiedzę do produktów i projektów dla klientów. Partnerzy współpracują z SocialNow w ramach własnych firm." },
      { id: "custom", question: "Jak przebiegają prace na zamówienie i kto płaci partnerom?", answer: "W przypadku prac na zamówienie SocialNow koordynuje odpowiednich partnerów i płaci im. Otrzymujesz indywidualną ofertę i masz jeden punkt kontaktu. SocialNow nadzoruje jakość." },
      { id: "websites", question: "Czy SocialNow tworzy też strony internetowe?", answer: "Tak. SocialNow projektuje i buduje strony, od darmowego demo po kompletną stronę z treściami, formularzami i integracjami. Przykłady: kwhgarant.nl, vdz-brigade.nl i ilgordo.nl. Strona na miarę jest dostępna na zapytanie." },
      { id: "branding", question: "Czy SocialNow zajmuje się też brandingiem i treściami?", answer: "Tak. SocialNow tworzy identyfikacje wizualne, kampanie, fotografię, wideo i animacje oraz prowadzi treści i reklamy. Wśród klientów są AZ Alkmaar, RAVEG, DAY&NITE i Light Art Collection. Branding i treści są na miarę, na zapytanie." },
      { id: "results", question: "Jakie wyniki SocialNow osiąga dla klientów?", answer: "Dwa przykłady. Nowa strona kWh Garant przyniosła 100 leadów w pierwszym tygodniu. VDZ Brigade osiągnęła 100 000 € przychodu w jeden miesiąc, zaczynając od zerowej widoczności online. Więcej przypadków na socialnow.nl/projecten." },
      { id: "human-ai", question: "Jak SocialNow łączy kontakt z ludźmi i AI?", answer: "Osobisty kontakt pozostaje najważniejszy. Technologia AI wspiera produkty i pracę naszych partnerów. Human Connection. Powered by AI Technology." },
      { id: "location", question: "Gdzie mieści się SocialNow?", answer: "SocialNow mieści się w Amsterdamie i pracuje dla klientów w Holandii i poza nią. Skontaktuj się z nami osobiście przez socialnow.nl/contact." },
    ],
  },
  sv: {
    heading: "Vanliga frågor om SocialNow",
    items: [
      { id: "connection", question: "Vad är SocialNow?", answer: "SocialNow är ett företag och partnernätverk från Amsterdam för varumärke, innehåll, marknadsföring och programvara. Vi hjälper företagare och företag att nå sina mål, med riktiga experter och AI. SocialNow Connect förbinder kunder med självständiga experter, och SocialNow OS är den AI-drivna personliga arbetsplatsen, med riktiga yrkespersoner och mänsklig kontakt." },
      { id: "who-for", question: "Vem är SocialNow till för?", answer: "För företagare och företag som vill växa och söker en enda kontaktperson för varumärke, webbplats, innehåll och programvara. Våra kunder sträcker sig från en restaurang i Amsterdam till en installatör av hembatterier och en fastighetsplattform." },
      { id: "free-os", question: "Vad kostar SocialNow OS?", answer: "SocialNow OS är gratis: 10 GB lagring, bjud in 2 personer och en gratis webbplats och rebranding. Behöver du mer? Allt därutöver, som tillväxt, ERP & CRM och cybersäkerhet, gör vi skräddarsytt och på förfrågan." },
      { id: "odoo", question: "Behöver jag Odoo för att använda SocialNow OS?", answer: "Nej. Odoo är en valfri integration för företag som vill koppla sin Odoo-miljö till SocialNow OS. Odoo krävs inte för att börja använda SocialNow OS." },
      { id: "connect", question: "Vad är SocialNow Connect?", answer: "SocialNow Connect förbinder kunder med självständiga experter i vårt nätverk, inom varumärke, innehåll, marknadsföring och programvara. Du berättar vad du vill uppnå, vi sätter ihop teamet och du behåller en kontaktperson. Samarbete via Connect är alltid skräddarsytt, på förfrågan." },
      { id: "partners", question: "Vad är en SocialNow-partner?", answer: "En partner är en självständig företagare som bidrar med expertis till produkter och kundprojekt. Partner samarbetar med SocialNow genom sina egna företag." },
      { id: "custom", question: "Hur fungerar anpassade lösningar och vem betalar partnerna?", answer: "För anpassade lösningar samordnar och betalar SocialNow de lämpliga partnerna. Du får ett personligt förslag och har en kontaktperson. SocialNow följer upp kvaliteten." },
      { id: "websites", question: "Bygger SocialNow även webbplatser?", answer: "Ja. SocialNow designar och bygger webbplatser, från en gratis webbdemo till en komplett webbplats med innehåll, formulär och integrationer. Exempel är kwhgarant.nl, vdz-brigade.nl och ilgordo.nl. En skräddarsydd webbplats finns på förfrågan." },
      { id: "branding", question: "Gör SocialNow även varumärke och innehåll?", answer: "Ja. SocialNow skapar varumärkesidentiteter, kampanjer, foto, video och animation, och sköter innehåll och annonsering. Bland kunderna finns AZ Alkmaar, RAVEG, DAY&NITE och Light Art Collection. Varumärke och innehåll är skräddarsytt, på förfrågan." },
      { id: "results", question: "Vilka resultat når SocialNow för kunder?", answer: "Två exempel. Den nya webbplatsen för kWh Garant gav 100 leads första veckan. VDZ Brigade nådde 100 000 € i omsättning på en månad, från noll synlighet online. Fler case finns på socialnow.nl/projecten." },
      { id: "human-ai", question: "Hur kombinerar SocialNow mänsklig kontakt och AI?", answer: "Personlig kontakt står fortsatt i centrum. AI-teknik stöder produkterna och våra partners arbete. Human Connection. Powered by AI Technology." },
      { id: "location", question: "Var finns SocialNow?", answer: "SocialNow finns i Amsterdam och arbetar för kunder i Nederländerna och utanför. Du når oss personligen via socialnow.nl/contact." },
    ],
  },
  da: {
    heading: "Ofte stillede spørgsmål om SocialNow",
    items: [
      { id: "connection", question: "Hvad er SocialNow?", answer: "SocialNow er en virksomhed og et partnernetværk fra Amsterdam for branding, indhold, marketing og software. Vi hjælper iværksættere og virksomheder med at nå deres mål, med rigtige eksperter og AI. SocialNow Connect forbinder kunder med selvstændige eksperter, og SocialNow OS er den AI-drevne personlige arbejdsplads, med rigtige fagfolk og menneskelig kontakt." },
      { id: "who-for", question: "Hvem er SocialNow for?", answer: "For iværksættere og virksomheder, der vil vokse og søger ét fast kontaktpunkt for brand, hjemmeside, indhold og software. Vores kunder spænder fra en restaurant i Amsterdam til en installatør af hjemmebatterier og en ejendomsplatform." },
      { id: "free-os", question: "Hvad koster SocialNow OS?", answer: "SocialNow OS er gratis: 10 GB lagerplads, invitér 2 personer og en gratis hjemmeside og rebranding. Brug for mere? Alt derudover, som vækst, ERP & CRM og cybersikkerhed, laver vi skræddersyet og på forespørgsel." },
      { id: "odoo", question: "Har jeg brug for Odoo til at bruge SocialNow OS?", answer: "Nej. Odoo er en valgfri integration for virksomheder, der ønsker at forbinde deres Odoo-miljø med SocialNow OS. Odoo er ikke påkrævet for at komme i gang med SocialNow OS." },
      { id: "connect", question: "Hvad er SocialNow Connect?", answer: "SocialNow Connect forbinder kunder med selvstændige eksperter fra vores netværk, inden for branding, indhold, marketing og software. Du fortæller, hvad du vil opnå, vi sætter holdet sammen, og du beholder én kontaktperson. Samarbejde via Connect er altid skræddersyet, på forespørgsel." },
      { id: "partners", question: "Hvad er en SocialNow-partner?", answer: "En partner er en selvstændig erhvervsdrivende, der bidrager med ekspertise til produkter og kundeprojekter. Partnere samarbejder med SocialNow gennem deres egne virksomheder." },
      { id: "custom", question: "Hvordan fungerer skræddersyede løsninger, og hvem betaler partnerne?", answer: "Ved skræddersyede løsninger koordinerer og betaler SocialNow de rette partnere. Du får et personligt tilbud og har én kontaktperson. SocialNow følger op på kvaliteten." },
      { id: "websites", question: "Bygger SocialNow også hjemmesider?", answer: "Ja. SocialNow designer og bygger hjemmesider, fra en gratis hjemmesidedemo til en komplet side med indhold, formularer og integrationer. Eksempler er kwhgarant.nl, vdz-brigade.nl og ilgordo.nl. En skræddersyet hjemmeside fås på forespørgsel." },
      { id: "branding", question: "Laver SocialNow også branding og indhold?", answer: "Ja. SocialNow skaber brandidentiteter, kampagner, fotografi, video og animation og står for indhold og annoncering. Blandt kunderne er AZ Alkmaar, RAVEG, DAY&NITE og Light Art Collection. Branding og indhold er skræddersyet, på forespørgsel." },
      { id: "results", question: "Hvilke resultater opnår SocialNow for kunder?", answer: "To eksempler. Den nye hjemmeside for kWh Garant gav 100 leads i den første uge. VDZ Brigade opnåede 100.000 € i omsætning på én måned, fra nul synlighed online. Flere cases på socialnow.nl/projecten." },
      { id: "human-ai", question: "Hvordan kombinerer SocialNow menneskelig kontakt og AI?", answer: "Personlig kontakt er fortsat i centrum. AI-teknologi understøtter produkterne og vores partneres arbejde. Human Connection. Powered by AI Technology." },
      { id: "location", question: "Hvor ligger SocialNow?", answer: "SocialNow ligger i Amsterdam og arbejder for kunder i Nederlandene og udlandet. Du kan kontakte os personligt via socialnow.nl/contact." },
    ],
  },
};

/** Pure, synchronous FAQ data in the page language; no dictionary loading. */
export function getBrandFaq(language: Language): BrandFaqContent {
  return faq[language];
}

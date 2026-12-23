// Route metadata for the confirmed SocialNow brand and offer.
// 18 October 2026 (Marinus): no amounts in metadata. Prices come after creating an account; /prijzen shows the offer.
// 3 December 2026 (seo-techniek): every indexable page gets its own title and description that match what the page
// actually shows, in all ten languages. Google rewrote the old, generic descriptions into body text
// ("SocialNow verbindt klanten en zelfstandige partners. Samen ..."). Rules: no model names, Odoo never "AI-based",
// no dashes in the text, no amounts. Proof: scripts/proef-seo-techniek.mjs.
// 18 December 2026: the homepage describes SocialNow as an AI and growth partner, in all ten languages.
// 3 December 2026 (Marinus): /team, /producten, /diensten (and so /prijzen) and /contact follow the core text too;
// Google still showed the old partner network texts. Proof: scripts/proef-seo-subpaginas.mjs.
// /prijzen is a 308 redirect to /diensten#prijzen and /gratis-website goes to /black-friday: no metadata here.
// Values are plain text: the caller must escape them when writing HTML.
// Keep route names unprefixed; language prefixes belong to the caller.
const metadata = {
  en: {
    '/': [
      'SocialNow Amsterdam | AI and Growth Partner',
      'In 3 months, AI becomes part of how you run and grow your business. We handle branding, websites, marketing and automation in one custom AI system that runs locally.',
    ],
    '/producten': [
      'SocialNow Operation and Management System and Connect',
      'Your personal SocialNow Operation and Management System, built around your business with local AI where possible, and Connect for the right specialists.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, built around your business',
      'Your personal SocialNow Operation and Management System brings operations, connections, advertising and sales together, custom where you need it and with local AI where possible.',
    ],
    '/team': [
      'SocialNow team: experts in AI, operations and growth',
      'Meet the small team of experts behind SocialNow and our partners ETHUX, Attesso, SignalFlow and Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect: the right specialists for your projects',
      'SocialNow Connect is a private online environment. You describe your project, find the right specialist with us and keep all agreements in one place.',
    ],
    '/diensten': [
      'Services: AI in your company and new companies | SocialNow',
      'Implement AI in your current company, or build a new AI native company with brand, website, advertisements and its own system. Price on request.',
    ],
    '/contact': [
      'Contact SocialNow: plan a short call about AI',
      'Need help implementing AI in your business, or have an idea for a new one? Send us a message or plan a short call. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'Our work: client cases and reviews | SocialNow',
      'Websites, branding, video and campaigns for VASTIQ, kWh Garant, Il Gordo, AZ, Universal, Sony and more. Explore the cases and read what clients say.',
    ],
    '/black-friday': [
      'Black Friday deal: free website demo and rebrand | SocialNow',
      'All of December: a free website demo, rebranding and ad creatives for business owners who want to grow with AI or start an AI native company.',
    ],
    '/gratis-os-demo': [
      'Request a free SocialNow OS demo | SocialNow',
      'Request a free demo of SocialNow OS. Leave your name and email address via WhatsApp and we will schedule the demo with you.',
    ],
    '/security': [
      'Free website security scan and website demo | SocialNow',
      'Scan your website for free for php2shell and five other checks, from https to email security. Passive, nothing stored, results in seconds.',
    ],
    '/blog': [
      'Blog on websites, AI and findability | SocialNow',
      'Stories from practice by SocialNow about websites, AI, content and how to be found in Google and in AI answers.',
    ],
    '/veiligheid': [
      'Security and our key promise | SocialNow',
      'What SocialNow promises about your API keys and data, with the security film and the key promise as a PDF.',
    ],
  },
  nl: {
    '/': [
      'SocialNow Amsterdam | Partner voor AI en groei',
      'Binnen 3 maanden is AI onderdeel van hoe je je bedrijf runt en laat groeien. We verzorgen je branding, website, marketing en automatisering met één lokaal AI-systeem op maat.',
    ],
    '/producten': [
      'SocialNow Operation and Management System en Connect',
      'Je persoonlijke SocialNow Operation and Management System, op maat van je bedrijf met lokale AI waar mogelijk, en Connect voor de juiste specialisten.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, op maat van je bedrijf',
      'Je persoonlijke SocialNow Operation and Management System brengt operations, koppelingen, advertenties en sales samen, met maatwerk waar nodig en lokale AI waar mogelijk.',
    ],
    '/team': [
      'Team SocialNow: experts in AI, operations en groei',
      'Maak kennis met het kleine team van experts achter SocialNow en onze partners ETHUX, Attesso, SignalFlow en Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect: de juiste specialisten voor je projecten',
      'SocialNow Connect is een besloten online omgeving. Je legt je opdracht vast, vindt samen met ons de juiste specialist en houdt alle afspraken op één plek.',
    ],
    '/diensten': [
      'Diensten: AI in je bedrijf en nieuwe bedrijven | SocialNow',
      'AI implementeren in je huidige bedrijf, of een nieuw AI native bedrijf bouwen met merk, website, advertenties en een eigen systeem. Prijs op aanvraag.',
    ],
    '/contact': [
      'Contact SocialNow: plan een kort gesprek over AI',
      'Hulp nodig bij AI in je bedrijf, of een idee voor een nieuw bedrijf? Stuur ons een bericht of plan een kort gesprek. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'Ons werk: klantcases en ervaringen | SocialNow',
      'Websites, branding, video en campagnes voor onder meer VASTIQ, kWh Garant, Il Gordo, AZ, Universal en Sony. Bekijk de cases en lees wat klanten zeggen.',
    ],
    '/black-friday': [
      'Black Friday deal: gratis websitedemo en rebranding | SocialNow',
      'Heel december gratis een websitedemo, rebranding en ad creatives voor bedrijfseigenaren die willen groeien met AI of een AI-native bedrijf willen oprichten.',
    ],
    '/gratis-os-demo': [
      'Gratis demo van SocialNow OS aanvragen | SocialNow',
      'Vraag een gratis demo van SocialNow OS aan. Laat via WhatsApp je naam en e-mailadres achter en we plannen de demo samen met je in.',
    ],
    '/security': [
      'Gratis securityscan en websitedemo | SocialNow',
      'Scan je website gratis op php2shell en vijf andere punten, van https tot e-mailbeveiliging. Passief, niets opgeslagen, uitslag in seconden.',
    ],
    '/blog': [
      'Blog over websites, AI en vindbaarheid | SocialNow',
      'Praktijkverhalen van SocialNow over websites, AI, content en hoe je gevonden wordt in Google en in AI-antwoorden.',
    ],
    '/veiligheid': [
      'Veiligheid en sleutelbelofte | SocialNow',
      'Wat SocialNow belooft over je API-sleutels en gegevens, met de veiligheidsfilm en de sleutelbelofte als pdf.',
    ],
  },
  de: {
    '/': [
      'SocialNow Amsterdam | Partner für KI und Wachstum',
      'In 3 Monaten ist KI ein fester Bestandteil deines Geschäftsalltags und hilft dir, dein Unternehmen weiterzuentwickeln. Wir verbinden Branding, Website, Marketing und Automatisierung in einem lokalen KI-System nach Maß.',
    ],
    '/producten': [
      'SocialNow Operation and Management System und Connect',
      'Dein persönliches SocialNow Operation and Management System, mit lokaler KI wo möglich, und Connect für die richtigen Spezialisten.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, für dein Unternehmen gebaut',
      'Dein persönliches SocialNow Operation and Management System vereint Abläufe, Verbindungen, Werbung und Vertrieb, mit Maßarbeit wo nötig und lokaler KI wo möglich.',
    ],
    '/team': [
      'Team SocialNow: Experten für KI, Betrieb und Wachstum',
      'Lerne das kleine Expertenteam hinter SocialNow kennen und unsere Partner ETHUX, Attesso, SignalFlow und Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect: die richtigen Spezialisten für Ihre Projekte',
      'SocialNow Connect ist eine geschlossene Online-Umgebung. Sie beschreiben Ihr Projekt, finden gemeinsam mit uns den richtigen Spezialisten und halten alle Absprachen an einem Ort.',
    ],
    '/diensten': [
      'Leistungen: KI im Unternehmen und neue Firmen | SocialNow',
      'KI in deinem Unternehmen einführen oder eine neue AI native Firma aufbauen, mit Marke, Website, Werbung und eigenem System. Preis auf Anfrage.',
    ],
    '/contact': [
      'Kontakt zu SocialNow: kurzes Gespräch über KI planen',
      'Hilfe bei KI in deinem Unternehmen oder eine Idee für ein neues? Schreib uns oder plane ein kurzes Gespräch. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'Unsere Arbeit: Kundenprojekte und Stimmen | SocialNow',
      'Websites, Branding, Video und Kampagnen für VASTIQ, kWh Garant, Il Gordo, AZ, Universal und Sony. Entdecke die Projekte und lies, was Kunden sagen.',
    ],
    '/black-friday': [
      'Black Friday Deal: kostenlose Website-Demo und Rebranding | SocialNow',
      'Den ganzen Dezember: kostenlose Website-Demo, Rebranding und Ad Creatives für Unternehmer, die mit KI wachsen oder ein KI-natives Unternehmen gründen wollen.',
    ],
    '/gratis-os-demo': [
      'Kostenlose Demo von SocialNow OS anfragen | SocialNow',
      'Fordere eine kostenlose Demo von SocialNow OS an. Hinterlasse per WhatsApp deinen Namen und deine E-Mail-Adresse, dann planen wir die Demo mit dir.',
    ],
    '/security': [
      'Kostenloser Sicherheitsscan und Website-Demo | SocialNow',
      'Scanne deine Website kostenlos auf php2shell und fünf weitere Punkte, von https bis E-Mail-Sicherheit. Passiv, nichts gespeichert, Ergebnis in Sekunden.',
    ],
    '/blog': [
      'Blog über Websites, KI und Auffindbarkeit | SocialNow',
      'Praxisberichte von SocialNow über Websites, KI, Content und wie man in Google und in KI-Antworten gefunden wird.',
    ],
    '/veiligheid': [
      'Sicherheit und Schlüsselversprechen | SocialNow',
      'Was SocialNow über deine API-Schlüssel und Daten verspricht, mit dem Sicherheitsfilm und dem Schlüsselversprechen als PDF.',
    ],
  },
  fr: {
    '/': [
      'SocialNow Amsterdam | Partenaire en IA et en croissance',
      'En 3 mois, l’IA fait partie de votre façon de gérer et de développer votre entreprise. Nous intégrons votre site, votre marketing et vos automatisations dans un système d’IA local sur mesure.',
    ],
    '/producten': [
      'SocialNow Operation and Management System et Connect',
      'Votre SocialNow Operation and Management System, conçu pour votre entreprise avec une IA locale si possible, et Connect pour les bons spécialistes.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, conçu pour votre entreprise',
      'Votre SocialNow Operation and Management System personnel réunit opérations, connexions, publicité et ventes, sur mesure si nécessaire et avec une IA locale si possible.',
    ],
    '/team': [
      'Équipe SocialNow : experts en IA, opérations et croissance',
      'Découvrez la petite équipe d’experts de SocialNow et nos partenaires ETHUX, Attesso, SignalFlow et Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect : les bons spécialistes pour vos projets',
      'SocialNow Connect est un environnement en ligne privé. Vous décrivez votre projet, trouvez avec nous le bon spécialiste et réunissez tous les accords au même endroit.',
    ],
    '/diensten': [
      'Services IA et nouvelles entreprises | SocialNow',
      'Intégrer l’IA dans votre entreprise, ou créer une entreprise AI native avec marque, site web, publicité et son propre système. Prix sur demande.',
    ],
    '/contact': [
      'Contacter SocialNow : planifier un court appel sur l’IA',
      'Besoin d’aide pour l’IA dans votre entreprise, ou une idée d’entreprise ? Écrivez-nous ou planifiez un court appel. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'Nos réalisations : projets clients et avis | SocialNow',
      'Sites web, branding, vidéo et campagnes pour VASTIQ, kWh Garant, Il Gordo, AZ, Universal et Sony. Découvrez les projets et ce que disent les clients.',
    ],
    '/black-friday': [
      'Offre Black Friday : démo de site et rebranding offerts | SocialNow',
      'Tout le mois de décembre : démo de site web, rebranding et créations publicitaires offerts aux dirigeants qui veulent grandir avec l’IA ou créer une entreprise native IA.',
    ],
    '/gratis-os-demo': [
      'Demander une démo gratuite de SocialNow OS | SocialNow',
      'Demandez une démo gratuite de SocialNow OS. Laissez votre nom et votre adresse e-mail via WhatsApp et nous planifions la démo avec vous.',
    ],
    '/security': [
      'Scan de sécurité et démo de site gratuits | SocialNow',
      'Analysez gratuitement votre site pour php2shell et cinq autres points, du https à la sécurité des e-mails. Passif, rien n’est stocké, résultat en quelques secondes.',
    ],
    '/blog': [
      'Blog sur les sites web, l’IA et la visibilité | SocialNow',
      'Retours d’expérience de SocialNow sur les sites web, l’IA, le contenu et la façon d’être trouvé dans Google et dans les réponses des IA.',
    ],
    '/veiligheid': [
      'Sécurité et promesse sur vos clés | SocialNow',
      'Ce que SocialNow promet pour vos clés API et vos données, avec le film sur la sécurité et la promesse en PDF.',
    ],
  },
  es: {
    '/': [
      'SocialNow Amsterdam | Tu socio en IA y crecimiento',
      'En 3 meses, la IA forma parte de cómo gestionas y haces crecer tu negocio. Integramos tu marca, web, marketing y automatizaciones en un sistema de IA local a medida.',
    ],
    '/producten': [
      'SocialNow Operation and Management System y Connect',
      'Tu SocialNow Operation and Management System personal, hecho para tu empresa con IA local cuando es posible, y Connect para los especialistas adecuados.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, hecho para tu empresa',
      'Tu SocialNow Operation and Management System personal une operaciones, conexiones, publicidad y ventas, a medida donde haga falta y con IA local donde sea posible.',
    ],
    '/team': [
      'Equipo SocialNow: expertos en IA, operaciones y crecimiento',
      'Conoce al pequeño equipo de expertos de SocialNow y a nuestros socios ETHUX, Attesso, SignalFlow y Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect: los especialistas adecuados para tus proyectos',
      'SocialNow Connect es un entorno online privado. Describes tu encargo, encuentras con nosotros el especialista adecuado y reúnes todos los acuerdos en un solo lugar.',
    ],
    '/diensten': [
      'Servicios: IA en tu empresa y nuevas empresas | SocialNow',
      'Implanta la IA en tu empresa actual o crea una nueva empresa AI native con marca, web, anuncios y su propio sistema. Precio bajo consulta.',
    ],
    '/contact': [
      'Contacto con SocialNow: agenda una breve llamada sobre IA',
      '¿Necesitas ayuda con la IA en tu empresa o tienes una idea para una nueva? Escríbenos o agenda una breve llamada. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'Nuestro trabajo: casos de clientes y opiniones | SocialNow',
      'Webs, branding, vídeo y campañas para VASTIQ, kWh Garant, Il Gordo, AZ, Universal, Sony y más. Descubre los casos y lee lo que dicen los clientes.',
    ],
    '/black-friday': [
      'Oferta Black Friday: demo web y rebranding gratis | SocialNow',
      'Todo diciembre: demo web, rebranding y creatividades publicitarias gratis para empresarios que quieren crecer con IA o fundar una empresa nativa de IA.',
    ],
    '/gratis-os-demo': [
      'Solicita una demo gratis de SocialNow OS | SocialNow',
      'Solicita una demo gratuita de SocialNow OS. Deja tu nombre y tu correo por WhatsApp y programamos la demo contigo.',
    ],
    '/security': [
      'Escaneo de seguridad y demo web gratis | SocialNow',
      'Analiza gratis tu web en busca de php2shell y otros cinco puntos, desde https hasta la seguridad del correo. Pasivo, sin guardar nada, resultado en segundos.',
    ],
    '/blog': [
      'Blog sobre webs, IA y visibilidad | SocialNow',
      'Historias prácticas de SocialNow sobre webs, IA, contenido y cómo aparecer en Google y en las respuestas de la IA.',
    ],
    '/veiligheid': [
      'Seguridad y nuestra promesa sobre tus claves | SocialNow',
      'Lo que SocialNow promete sobre tus claves API y tus datos, con el vídeo de seguridad y la promesa en PDF.',
    ],
  },
  it: {
    '/': [
      'SocialNow Amsterdam | Partner per l’IA e la crescita',
      'In 3 mesi, l’IA entra a far parte del modo in cui gestisci e fai crescere la tua azienda. Integriamo brand, sito, marketing e automazioni in un sistema di IA locale su misura.',
    ],
    '/producten': [
      'SocialNow Operation and Management System e Connect',
      'Il tuo SocialNow Operation and Management System personale, fatto per la tua azienda con IA locale dove possibile, e Connect per gli specialisti giusti.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, costruito per la tua azienda',
      'Il tuo SocialNow Operation and Management System personale riunisce operazioni, collegamenti, pubblicità e vendite, su misura dove serve e con IA locale dove possibile.',
    ],
    '/team': [
      'Team SocialNow: esperti di IA, operazioni e crescita',
      'Conosci il piccolo team di esperti di SocialNow e i nostri partner ETHUX, Attesso, SignalFlow e Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect: gli specialisti giusti per i tuoi progetti',
      'SocialNow Connect è un ambiente online riservato. Descrivi il tuo incarico, trovi insieme a noi lo specialista giusto e tieni tutti gli accordi in un unico posto.',
    ],
    '/diensten': [
      'Servizi: IA in azienda e nuove aziende | SocialNow',
      'Introdurre l’IA nella tua azienda attuale o creare una nuova azienda AI native con marchio, sito, pubblicità e un proprio sistema. Prezzo su richiesta.',
    ],
    '/contact': [
      'Contatta SocialNow: fissa una breve chiamata sull’IA',
      'Ti serve aiuto con l’IA nella tua azienda o hai un’idea per una nuova? Scrivici o fissa una breve chiamata. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'Il nostro lavoro: casi clienti e recensioni | SocialNow',
      'Siti web, branding, video e campagne per VASTIQ, kWh Garant, Il Gordo, AZ, Universal, Sony e altri. Scopri i casi e leggi cosa dicono i clienti.',
    ],
    '/black-friday': [
      'Offerta Black Friday: demo del sito e rebranding gratis | SocialNow',
      'Per tutto dicembre: demo del sito, rebranding e creatività pubblicitarie gratis per imprenditori che vogliono crescere con l’IA o fondare un’azienda nativa IA.',
    ],
    '/gratis-os-demo': [
      'Richiedi una demo gratuita di SocialNow OS | SocialNow',
      'Richiedi una demo gratuita di SocialNow OS. Lascia nome e indirizzo email via WhatsApp e pianifichiamo la demo insieme.',
    ],
    '/security': [
      'Scansione di sicurezza e demo del sito gratis | SocialNow',
      'Controlla gratis il tuo sito per php2shell e altri cinque punti, da https alla sicurezza email. Passiva, nulla salvato, risultato in pochi secondi.',
    ],
    '/blog': [
      'Blog su siti web, IA e visibilità | SocialNow',
      'Storie dalla pratica di SocialNow su siti web, IA, contenuti e su come farsi trovare in Google e nelle risposte delle IA.',
    ],
    '/veiligheid': [
      'Sicurezza e promessa sulle chiavi | SocialNow',
      'Cosa promette SocialNow sulle tue chiavi API e sui tuoi dati, con il video sulla sicurezza e la promessa in PDF.',
    ],
  },
  pt: {
    '/': [
      'SocialNow Amsterdam | Parceiro em IA e crescimento',
      'Em 3 meses, a IA passa a fazer parte da forma como gere e faz crescer a sua empresa. Integramos marca, site, marketing e automatizações num sistema de IA local à medida.',
    ],
    '/producten': [
      'SocialNow Operation and Management System e Connect',
      'O seu SocialNow Operation and Management System pessoal, feito para a sua empresa com IA local quando possível, e o Connect para os especialistas certos.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, feito para a sua empresa',
      'O seu SocialNow Operation and Management System pessoal junta operações, ligações, publicidade e vendas, à medida onde precisa e com IA local sempre que possível.',
    ],
    '/team': [
      'Equipa SocialNow: especialistas em IA e crescimento',
      'Conheça a pequena equipa de especialistas da SocialNow e os nossos parceiros ETHUX, Attesso, SignalFlow e Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect: os especialistas certos para os teus projetos',
      'O SocialNow Connect é um ambiente online privado. Descreves o teu projeto, encontras connosco o especialista certo e manténs todos os acordos no mesmo lugar.',
    ],
    '/diensten': [
      'Serviços: IA na sua empresa e novas empresas | SocialNow',
      'Implementar IA na sua empresa atual ou criar uma nova empresa AI native com marca, website, anúncios e sistema próprio. Preço sob consulta.',
    ],
    '/contact': [
      'Contacte a SocialNow: marque uma breve chamada sobre IA',
      'Precisa de ajuda com IA na sua empresa ou tem uma ideia para uma nova? Envie uma mensagem ou marque uma breve chamada. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'O nosso trabalho: casos de clientes e opiniões | SocialNow',
      'Websites, branding, vídeo e campanhas para VASTIQ, kWh Garant, Il Gordo, AZ, Universal, Sony e outros. Explore os casos e leia o que dizem os clientes.',
    ],
    '/black-friday': [
      'Oferta Black Friday: demo de website e rebranding grátis | SocialNow',
      'Durante todo dezembro: demo de website, rebranding e criativos de anúncios grátis para empresários que querem crescer com IA ou fundar uma empresa nativa de IA.',
    ],
    '/gratis-os-demo': [
      'Peça uma demo grátis do SocialNow OS | SocialNow',
      'Peça uma demo gratuita do SocialNow OS. Deixe o seu nome e email por WhatsApp e marcamos a demo consigo.',
    ],
    '/security': [
      'Análise de segurança e demo de website grátis | SocialNow',
      'Analise o seu website grátis para php2shell e mais cinco pontos, do https à segurança do email. Passiva, nada guardado, resultado em segundos.',
    ],
    '/blog': [
      'Blog sobre websites, IA e visibilidade | SocialNow',
      'Histórias práticas da SocialNow sobre websites, IA, conteúdos e como ser encontrado no Google e nas respostas de IA.',
    ],
    '/veiligheid': [
      'Segurança e a nossa promessa sobre chaves | SocialNow',
      'O que a SocialNow promete sobre as suas chaves API e dados, com o filme de segurança e a promessa em PDF.',
    ],
  },
  pl: {
    '/': [
      'SocialNow Amsterdam | Partner w rozwoju firmy i wdrażaniu AI',
      'W 3 miesiące AI staje się częścią tego, jak prowadzisz i rozwijasz firmę. Łączymy branding, stronę, marketing i automatyzację w lokalnym systemie AI dla Twojej firmy.',
    ],
    '/producten': [
      'SocialNow Operation and Management System i Connect',
      'Twój osobisty SocialNow Operation and Management System, zbudowany dla Twojej firmy z lokalną AI tam, gdzie to możliwe, oraz Connect do specjalistów.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, zbudowany dla Twojej firmy',
      'Twój osobisty SocialNow Operation and Management System łączy operacje, integracje, reklamę i sprzedaż, na miarę tam, gdzie trzeba, i z lokalnym AI, gdzie to możliwe.',
    ],
    '/team': [
      'Zespół SocialNow: eksperci od AI, operacji i wzrostu',
      'Poznaj mały zespół ekspertów SocialNow i naszych partnerów: ETHUX, Attesso, SignalFlow i Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect: właściwi specjaliści do Twoich projektów',
      'SocialNow Connect to zamknięte środowisko online. Opisujesz zlecenie, razem z nami znajdujesz właściwego specjalistę i masz wszystkie ustalenia w jednym miejscu.',
    ],
    '/diensten': [
      'Usługi: AI w Twojej firmie i nowe firmy | SocialNow',
      'Wdrożenie AI w obecnej firmie albo nowa firma AI native z marką, stroną, reklamami i własnym systemem. Cena na zapytanie.',
    ],
    '/contact': [
      'Kontakt z SocialNow: umów krótką rozmowę o AI',
      'Potrzebujesz pomocy z AI w firmie albo masz pomysł na nową? Napisz do nas lub umów krótką rozmowę. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'Nasze realizacje: projekty i opinie klientów | SocialNow',
      'Strony www, branding, wideo i kampanie dla VASTIQ, kWh Garant, Il Gordo, AZ, Universal, Sony i innych. Poznaj projekty i przeczytaj opinie klientów.',
    ],
    '/black-friday': [
      'Black Friday: darmowe demo strony i rebranding | SocialNow',
      'Przez cały grudzień: darmowe demo strony, rebranding i kreacje reklamowe dla właścicieli firm, którzy chcą rosnąć z AI lub założyć firmę opartą na AI.',
    ],
    '/gratis-os-demo': [
      'Zamów darmowe demo SocialNow OS | SocialNow',
      'Zamów darmowe demo SocialNow OS. Zostaw imię i adres e-mail przez WhatsApp, a zaplanujemy z Tobą demo.',
    ],
    '/security': [
      'Darmowy skan bezpieczeństwa i demo strony | SocialNow',
      'Sprawdź za darmo swoją stronę pod kątem php2shell i pięciu innych punktów, od https po bezpieczeństwo poczty. Pasywnie, nic nie zapisujemy, wynik w kilka sekund.',
    ],
    '/blog': [
      'Blog o stronach www, AI i widoczności | SocialNow',
      'Historie z praktyki SocialNow o stronach www, AI, treściach i o tym, jak być widocznym w Google i w odpowiedziach AI.',
    ],
    '/veiligheid': [
      'Bezpieczeństwo i obietnica dotycząca kluczy | SocialNow',
      'Co SocialNow obiecuje w sprawie Twoich kluczy API i danych, z filmem o bezpieczeństwie i obietnicą w PDF.',
    ],
  },
  sv: {
    '/': [
      'SocialNow Amsterdam | Din partner för AI och tillväxt',
      'På 3 månader blir AI en del av hur du driver och utvecklar ditt företag. Vi samlar varumärke, webbplats, marknadsföring och automatisering i ett lokalt AI-system.',
    ],
    '/producten': [
      'SocialNow Operation and Management System och Connect',
      'Ditt personliga SocialNow Operation and Management System, byggt för ditt företag med lokal AI där det går, och Connect för rätt specialister.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, byggt för ditt företag',
      'Ditt personliga SocialNow Operation and Management System samlar verksamhet, kopplingar, annonsering och försäljning, skräddarsytt där det behövs och med lokal AI där det går.',
    ],
    '/team': [
      'Team SocialNow: experter på AI, drift och tillväxt',
      'Möt det lilla teamet av experter bakom SocialNow och våra partner ETHUX, Attesso, SignalFlow och Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect: rätt specialister för dina projekt',
      'SocialNow Connect är en sluten onlinemiljö. Du beskriver ditt uppdrag, hittar rätt specialist tillsammans med oss och samlar alla överenskommelser på ett ställe.',
    ],
    '/diensten': [
      'Tjänster: AI i ditt företag och nya företag | SocialNow',
      'Inför AI i ditt nuvarande företag eller bygg ett nytt AI native företag med varumärke, webbplats, annonser och eget system. Pris på förfrågan.',
    ],
    '/contact': [
      'Kontakta SocialNow: boka ett kort samtal om AI',
      'Behöver du hjälp med AI i ditt företag eller har du en idé om ett nytt? Skriv till oss eller boka ett kort samtal. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'Vårt arbete: kundcase och omdömen | SocialNow',
      'Webbplatser, varumärke, video och kampanjer för VASTIQ, kWh Garant, Il Gordo, AZ, Universal, Sony med flera. Utforska casen och läs vad kunderna säger.',
    ],
    '/black-friday': [
      'Black Friday: gratis webbdemo och rebranding | SocialNow',
      'Hela december: gratis webbdemo, rebranding och annonsmaterial för företagare som vill växa med AI eller starta ett AI-baserat företag.',
    ],
    '/gratis-os-demo': [
      'Begär en gratis demo av SocialNow OS | SocialNow',
      'Begär en gratis demo av SocialNow OS. Lämna ditt namn och din e-postadress via WhatsApp så bokar vi demon med dig.',
    ],
    '/security': [
      'Gratis säkerhetsskanning och webbdemo | SocialNow',
      'Skanna din webbplats gratis för php2shell och fem andra punkter, från https till e-postsäkerhet. Passivt, inget sparas, resultat på sekunder.',
    ],
    '/blog': [
      'Blogg om webbplatser, AI och synlighet | SocialNow',
      'Berättelser från praktiken av SocialNow om webbplatser, AI, innehåll och hur du hittas i Google och i AI-svar.',
    ],
    '/veiligheid': [
      'Säkerhet och vårt nyckellöfte | SocialNow',
      'Vad SocialNow lovar om dina API-nycklar och data, med säkerhetsfilmen och nyckellöftet som PDF.',
    ],
  },
  da: {
    '/': [
      'SocialNow Amsterdam | Din partner i AI og vækst',
      'På 3 måneder bliver AI en del af den måde, du driver og udvikler din virksomhed på. Vi samler branding, hjemmeside, markedsføring og automatisering i et lokalt AI-system.',
    ],
    '/producten': [
      'SocialNow Operation and Management System og Connect',
      'Dit personlige SocialNow Operation and Management System, bygget til din virksomhed med lokal AI hvor muligt, og Connect til de rette specialister.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, bygget til din virksomhed',
      'Dit personlige SocialNow Operation and Management System samler drift, forbindelser, annoncering og salg, skræddersyet hvor det er nødvendigt og med lokal AI hvor muligt.',
    ],
    '/team': [
      'Team SocialNow: eksperter i AI, drift og vækst',
      'Mød det lille team af eksperter bag SocialNow og vores partnere ETHUX, Attesso, SignalFlow og Komen Consultancy.',
    ],
    '/over-connect': [
      'SocialNow Connect: de rette specialister til dine projekter',
      'SocialNow Connect er et lukket onlinemiljø. Du beskriver din opgave, finder den rette specialist sammen med os og samler alle aftaler ét sted.',
    ],
    '/diensten': [
      'Ydelser: AI i din virksomhed og nye virksomheder | SocialNow',
      'Indfør AI i din nuværende virksomhed, eller byg en ny AI native virksomhed med brand, hjemmeside, annoncer og eget system. Pris på forespørgsel.',
    ],
    '/contact': [
      'Kontakt SocialNow: book en kort samtale om AI',
      'Brug for hjælp til AI i din virksomhed, eller har du en idé til en ny? Skriv til os eller book en kort samtale. Amstelstraat 43G, Amsterdam.',
    ],
    '/projecten': [
      'Vores arbejde: kundecases og anmeldelser | SocialNow',
      'Hjemmesider, branding, video og kampagner for VASTIQ, kWh Garant, Il Gordo, AZ, Universal, Sony og flere. Se casene, og læs hvad kunderne siger.',
    ],
    '/black-friday': [
      'Black Friday: gratis webdemo og rebranding | SocialNow',
      'Hele december: gratis webdemo, rebranding og annoncemateriale til virksomhedsejere, der vil vokse med AI eller starte en AI-baseret virksomhed.',
    ],
    '/gratis-os-demo': [
      'Bestil en gratis demo af SocialNow OS | SocialNow',
      'Bestil en gratis demo af SocialNow OS. Efterlad dit navn og din e-mail via WhatsApp, så planlægger vi demoen med dig.',
    ],
    '/security': [
      'Gratis sikkerhedsscanning og webdemo | SocialNow',
      'Scan din hjemmeside gratis for php2shell og fem andre punkter, fra https til e-mailsikkerhed. Passivt, intet gemmes, resultat på sekunder.',
    ],
    '/blog': [
      'Blog om hjemmesider, AI og synlighed | SocialNow',
      'Historier fra praksis hos SocialNow om hjemmesider, AI, indhold og hvordan du bliver fundet i Google og i AI-svar.',
    ],
    '/veiligheid': [
      'Sikkerhed og vores nøgleløfte | SocialNow',
      'Hvad SocialNow lover om dine API-nøgler og data, med sikkerhedsfilmen og nøgleløftet som PDF.',
    ],
  },
};

export const BRAND_META_ROUTES = Object.keys(metadata.en);

/**
 * Return plain-text metadata for an exact, unprefixed route and language.
 * @param {string} route One of the keys of metadata.en.
 * @param {string} language One of en, nl, de, fr, es, it, pt, pl, sv, da.
 * @returns {{ title: string, description: string } | null}
 */
export function brandMeta(route, language) {
  if (typeof route !== 'string' || typeof language !== 'string') return null;
  if (!Object.hasOwn(metadata, language)) return null;
  const localized = metadata[language];
  if (!Object.hasOwn(localized, route)) return null;
  const [title, description] = localized[route];
  return { title, description };
}

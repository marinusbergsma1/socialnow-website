// Route metadata for the confirmed SocialNow brand and offer.
// 18 October 2026 (Marinus): no amounts in metadata. Prices come after creating an account; /prijzen shows the offer.
// 3 December 2026 (seo-techniek): every indexable page gets its own title and description that match what the page
// actually shows, in all ten languages. Google rewrote the old, generic descriptions into body text
// ("SocialNow verbindt klanten en zelfstandige partners. Samen ..."). Rules: no model names, Odoo never "AI-based",
// no dashes in the text, no amounts. Proof: scripts/proef-seo-techniek.mjs.
// 3 December 2026 (Marinus, KERNTEKST-20261203.md): homepage and /het-os follow the core text: AI in your company and
// new AI native companies, profitable within three months; the OS is called SocialNow Operation and Management System.
// /prijzen is a 308 redirect to /diensten#prijzen and /gratis-website goes to /black-friday: no metadata here.
// Values are plain text: the caller must escape them when writing HTML.
// Keep route names unprefixed; language prefixes belong to the caller.
const metadata = {
  en: {
    '/': [
      'SocialNow Amsterdam: AI in your company and new AI native companies',
      'We help you implement AI in your company and help you found healthy new companies that work AI native, profitable within three months.',
    ],
    '/producten': [
      'SocialNow OS and Connect: software with real experts | SocialNow',
      'Two products, one whole. SocialNow OS brings website, CRM, content and ads together, and Connect links you to real experts. Free for you and 2 team members.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, built around your business',
      'Your personal SocialNow Operation and Management System brings operations, connections, advertising and sales together, custom where you need it and with local AI where possible.',
    ],
    '/team': [
      'Find your expert: the people behind SocialNow',
      'Meet the strategists, developers, designers, ads specialists and finance experts of SocialNow. Real people you know by name. Search, compare and choose your expert.',
    ],
    '/diensten': [
      'Services and price indications | SocialNow',
      'Management and operations, personal growth coaching with Marinus, marketing packages, websites and cybersecurity. See what you get and the price indication per service.',
    ],
    '/contact': [
      'Contact SocialNow: book an introduction in Amsterdam',
      'Pick your topic and reach the right person straight away: operations, finance, custom OS, growth, websites, cybersecurity or Odoo in Belgium. Amstelstraat 43G, Amsterdam.',
    ],
    '/vacatures': [
      'Careers at SocialNow: open roles and partner roles',
      'Help build better companies, with personal contact and AI. See the open roles and partner roles at SocialNow in Amsterdam and apply directly with Steef.',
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
      'SocialNow Amsterdam: AI in je bedrijf en nieuwe AI native bedrijven',
      'Wij helpen je AI in je bedrijf te implementeren en gezonde nieuwe bedrijven op te richten die AI native werken, winstgevend binnen drie maanden.',
    ],
    '/producten': [
      'SocialNow OS en Connect: software met echte experts | SocialNow',
      'Twee producten, één geheel. SocialNow OS brengt website, CRM, content en ads samen, en Connect koppelt je aan echte experts. Gratis voor jou en 2 teamleden.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, op maat van je bedrijf',
      'Je persoonlijke SocialNow Operation and Management System brengt operations, koppelingen, advertenties en sales samen, met maatwerk waar nodig en lokale AI waar mogelijk.',
    ],
    '/team': [
      'Vind je expert: de mensen achter SocialNow',
      'Maak kennis met de strategen, developers, designers, advertentiespecialisten en financiële experts van SocialNow. Echte mensen die je bij naam kent. Zoek en kies zelf.',
    ],
    '/diensten': [
      'Diensten en prijsindicaties | SocialNow',
      'Management en operations, persoonlijke groei met Marinus, marketingpakketten, websites en cybersecurity. Zie per dienst wat je krijgt en wat het ongeveer kost.',
    ],
    '/contact': [
      'Contact met SocialNow: plan een kennismaking in Amsterdam',
      'Kies je onderwerp en kom direct bij de juiste persoon: operations, finance, custom OS, groei, websites, cybersecurity of Odoo in België. Amstelstraat 43G, Amsterdam.',
    ],
    '/vacatures': [
      'Werken bij SocialNow: vacatures en partnerrollen',
      'Bouw mee aan betere bedrijven, met persoonlijk contact en AI. Bekijk de open functies en partnerrollen bij SocialNow in Amsterdam en solliciteer direct bij Steef.',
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
      'SocialNow Amsterdam: KI in deinem Unternehmen und neue KI native Firmen',
      'Wir helfen dir, KI in deinem Unternehmen einzuführen, und gründen mit dir gesunde neue Unternehmen, die KI native arbeiten, profitabel innerhalb von drei Monaten.',
    ],
    '/producten': [
      'SocialNow OS und Connect: Software mit echten Experten | SocialNow',
      'Zwei Produkte, ein Ganzes. SocialNow OS vereint Website, CRM, Content und Anzeigen, Connect verbindet dich mit echten Experten. Kostenlos für dich und 2 Teammitglieder.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, für dein Unternehmen gebaut',
      'Dein persönliches SocialNow Operation and Management System vereint Abläufe, Verbindungen, Werbung und Vertrieb, mit Maßarbeit wo nötig und lokaler KI wo möglich.',
    ],
    '/team': [
      'Finde deinen Experten: die Menschen hinter SocialNow',
      'Lerne die Strategen, Entwickler, Designer, Anzeigenspezialisten und Finanzexperten von SocialNow kennen. Echte Menschen mit Namen. Suche, vergleiche und wähle selbst.',
    ],
    '/diensten': [
      'Leistungen und Preisrichtwerte | SocialNow',
      'Management und Betrieb, persönliches Wachstumscoaching mit Marinus, Marketingpakete, Websites und Cybersicherheit. Sieh pro Leistung, was du bekommst und was es kostet.',
    ],
    '/contact': [
      'Kontakt zu SocialNow: Kennenlernen in Amsterdam planen',
      'Wähle dein Thema und erreiche direkt die richtige Person: Betrieb, Finanzen, individuelles OS, Wachstum, Websites, Cybersicherheit oder Odoo in Belgien. Amstelstraat 43G, Amsterdam.',
    ],
    '/vacatures': [
      'Karriere bei SocialNow: offene Stellen und Partnerrollen',
      'Baue mit an besseren Unternehmen, mit persönlichem Kontakt und KI. Sieh dir die offenen Stellen und Partnerrollen bei SocialNow in Amsterdam an und bewirb dich direkt bei Steef.',
    ],
    '/projecten': [
      'Unsere Arbeit: Kundenprojekte und Stimmen | SocialNow',
      'Websites, Branding, Video und Kampagnen für VASTIQ, kWh Garant, Il Gordo, AZ, Universal, Sony und weitere. Entdecke die Projekte und lies, was Kunden sagen.',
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
      'SocialNow Amsterdam : l’IA dans votre entreprise et de nouvelles entreprises IA',
      'Nous vous aidons à intégrer l’IA dans votre entreprise et à fonder de nouvelles entreprises saines, nativement IA, rentables en trois mois.',
    ],
    '/producten': [
      'SocialNow OS et Connect : logiciel et vrais experts | SocialNow',
      'Deux produits, un tout. SocialNow OS réunit site web, CRM, contenu et publicité, et Connect vous relie à de vrais experts. Gratuit pour vous et 2 membres d’équipe.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, conçu pour votre entreprise',
      'Votre SocialNow Operation and Management System personnel réunit opérations, connexions, publicité et ventes, sur mesure si nécessaire et avec une IA locale si possible.',
    ],
    '/team': [
      'Trouvez votre expert : l’équipe de SocialNow',
      'Découvrez les stratèges, développeurs, designers, spécialistes publicitaires et experts financiers de SocialNow. De vraies personnes. Cherchez, comparez et choisissez.',
    ],
    '/diensten': [
      'Services et indications de prix | SocialNow',
      'Gestion et opérations, accompagnement de croissance avec Marinus, offres marketing, sites web et cybersécurité. Voyez pour chaque service ce que vous obtenez et son coût.',
    ],
    '/contact': [
      'Contacter SocialNow : un premier échange à Amsterdam',
      'Choisissez votre sujet et joignez directement la bonne personne : opérations, finance, OS sur mesure, croissance, sites web, cybersécurité ou Odoo en Belgique. Amstelstraat 43G, Amsterdam.',
    ],
    '/vacatures': [
      'Carrières chez SocialNow : postes et rôles de partenaire',
      'Construisez de meilleures entreprises, avec un contact personnel et l’IA. Découvrez les postes ouverts et les rôles de partenaire chez SocialNow à Amsterdam et postulez auprès de Steef.',
    ],
    '/projecten': [
      'Nos réalisations : projets clients et avis | SocialNow',
      'Sites web, branding, vidéo et campagnes pour VASTIQ, kWh Garant, Il Gordo, AZ, Universal, Sony et d’autres. Découvrez les projets et ce que disent les clients.',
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
      'SocialNow Ámsterdam: IA en tu empresa y nuevas empresas nativas de IA',
      'Te ayudamos a implantar la IA en tu empresa y a fundar nuevas empresas sanas que funcionan de forma nativa con IA, rentables en tres meses.',
    ],
    '/producten': [
      'SocialNow OS y Connect: software con expertos reales | SocialNow',
      'Dos productos, un conjunto. SocialNow OS une web, CRM, contenido y anuncios, y Connect te conecta con expertos reales. Gratis para ti y 2 miembros del equipo.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, hecho para tu empresa',
      'Tu SocialNow Operation and Management System personal une operaciones, conexiones, publicidad y ventas, a medida donde haga falta y con IA local donde sea posible.',
    ],
    '/team': [
      'Encuentra a tu experto: el equipo de SocialNow',
      'Conoce a los estrategas, desarrolladores, diseñadores, especialistas en anuncios y expertos financieros de SocialNow. Personas reales. Busca, compara y elige.',
    ],
    '/diensten': [
      'Servicios e indicaciones de precio | SocialNow',
      'Gestión y operaciones, crecimiento personal con Marinus, paquetes de marketing, webs y ciberseguridad. Mira en cada servicio qué recibes y cuánto cuesta.',
    ],
    '/contact': [
      'Contacta con SocialNow: reunión inicial en Ámsterdam',
      'Elige tu tema y habla directamente con la persona adecuada: operaciones, finanzas, OS a medida, crecimiento, webs, ciberseguridad u Odoo en Bélgica. Amstelstraat 43G, Ámsterdam.',
    ],
    '/vacatures': [
      'Trabaja en SocialNow: vacantes y roles de socio',
      'Ayuda a construir mejores empresas, con contacto personal e IA. Consulta las vacantes y los roles de socio en SocialNow en Ámsterdam y postúlate directamente con Steef.',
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
      'SocialNow Amsterdam: IA nella tua azienda e nuove aziende native IA',
      'Ti aiutiamo a introdurre l’IA nella tua azienda e a fondare nuove aziende sane che lavorano in modo nativo con l’IA, redditizie entro tre mesi.',
    ],
    '/producten': [
      'SocialNow OS e Connect: software con veri esperti | SocialNow',
      'Due prodotti, un unico insieme. SocialNow OS riunisce sito, CRM, contenuti e annunci, Connect ti collega a veri esperti. Gratis per te e 2 membri del team.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, costruito per la tua azienda',
      'Il tuo SocialNow Operation and Management System personale riunisce operazioni, collegamenti, pubblicità e vendite, su misura dove serve e con IA locale dove possibile.',
    ],
    '/team': [
      'Trova il tuo esperto: le persone di SocialNow',
      'Conosci strateghi, sviluppatori, designer, specialisti di annunci ed esperti finanziari di SocialNow. Persone vere. Cerca, confronta e scegli il tuo esperto.',
    ],
    '/diensten': [
      'Servizi e indicazioni di prezzo | SocialNow',
      'Gestione e operazioni, crescita personale con Marinus, pacchetti marketing, siti web e cybersecurity. Scopri per ogni servizio cosa ottieni e quanto costa.',
    ],
    '/contact': [
      'Contatta SocialNow: fissa un incontro ad Amsterdam',
      'Scegli l’argomento e parla subito con la persona giusta: operazioni, finanza, OS su misura, crescita, siti web, cybersecurity o Odoo in Belgio. Amstelstraat 43G, Amsterdam.',
    ],
    '/vacatures': [
      'Lavora con SocialNow: posizioni aperte e ruoli partner',
      'Costruisci aziende migliori, con contatto personale e IA. Guarda le posizioni aperte e i ruoli partner di SocialNow ad Amsterdam e candidati direttamente con Steef.',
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
      'SocialNow Amesterdão: IA na sua empresa e novas empresas nativas de IA',
      'Ajudamos a implementar IA na sua empresa e a fundar novas empresas saudáveis que funcionam de forma nativa com IA, rentáveis em três meses.',
    ],
    '/producten': [
      'SocialNow OS e Connect: software com especialistas | SocialNow',
      'Dois produtos, um todo. O SocialNow OS junta website, CRM, conteúdos e anúncios, e o Connect liga-o a especialistas reais. Grátis para si e 2 membros da equipa.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, feito para a sua empresa',
      'O seu SocialNow Operation and Management System pessoal junta operações, ligações, publicidade e vendas, à medida onde precisa e com IA local sempre que possível.',
    ],
    '/team': [
      'Encontre o seu especialista: a equipa SocialNow',
      'Conheça os estrategas, programadores, designers, especialistas em anúncios e especialistas financeiros da SocialNow. Pessoas reais. Pesquise, compare e escolha.',
    ],
    '/diensten': [
      'Serviços e indicações de preço | SocialNow',
      'Gestão e operações, crescimento pessoal com o Marinus, pacotes de marketing, websites e cibersegurança. Veja por serviço o que recebe e quanto custa.',
    ],
    '/contact': [
      'Contacte a SocialNow: marque uma reunião em Amesterdão',
      'Escolha o tema e fale logo com a pessoa certa: operações, finanças, OS à medida, crescimento, websites, cibersegurança ou Odoo na Bélgica. Amstelstraat 43G, Amesterdão.',
    ],
    '/vacatures': [
      'Trabalhar na SocialNow: vagas e funções de parceiro',
      'Ajude a construir empresas melhores, com contacto pessoal e IA. Veja as vagas e as funções de parceiro na SocialNow em Amesterdão e candidate-se diretamente ao Steef.',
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
      'SocialNow Amsterdam: AI w Twojej firmie i nowe firmy natywne AI',
      'Pomagamy wdrożyć AI w Twojej firmie i założyć zdrowe nowe firmy, które działają natywnie z AI i są rentowne w ciągu trzech miesięcy.',
    ],
    '/producten': [
      'SocialNow OS i Connect: oprogramowanie z ekspertami | SocialNow',
      'Dwa produkty, jedna całość. SocialNow OS łączy stronę, CRM, treści i reklamy, a Connect łączy Cię z prawdziwymi ekspertami. Za darmo dla Ciebie i 2 osób z zespołu.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, zbudowany dla Twojej firmy',
      'Twój osobisty SocialNow Operation and Management System łączy operacje, integracje, reklamę i sprzedaż, na miarę tam, gdzie trzeba, i z lokalnym AI, gdzie to możliwe.',
    ],
    '/team': [
      'Znajdź eksperta: ludzie stojący za SocialNow',
      'Poznaj strategów, programistów, projektantów, specjalistów od reklam i ekspertów finansowych SocialNow. Prawdziwi ludzie. Szukaj, porównuj i wybieraj sam.',
    ],
    '/diensten': [
      'Usługi i orientacyjne ceny | SocialNow',
      'Zarządzanie i operacje, rozwój osobisty z Marinusem, pakiety marketingowe, strony www i cyberbezpieczeństwo. Zobacz, co dostajesz w każdej usłudze i ile to kosztuje.',
    ],
    '/contact': [
      'Kontakt z SocialNow: umów spotkanie w Amsterdamie',
      'Wybierz temat i od razu trafisz do właściwej osoby: operacje, finanse, OS na miarę, wzrost, strony www, cyberbezpieczeństwo lub Odoo w Belgii. Amstelstraat 43G, Amsterdam.',
    ],
    '/vacatures': [
      'Praca w SocialNow: oferty i role partnerskie',
      'Buduj lepsze firmy dzięki osobistemu kontaktowi i AI. Zobacz otwarte stanowiska i role partnerskie w SocialNow w Amsterdamie i aplikuj bezpośrednio do Steefa.',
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
      'SocialNow Amsterdam: AI i ditt företag och nya AI native företag',
      'Vi hjälper dig att införa AI i ditt företag och att grunda sunda nya företag som arbetar AI native, lönsamma inom tre månader.',
    ],
    '/producten': [
      'SocialNow OS och Connect: programvara med experter | SocialNow',
      'Två produkter, en helhet. SocialNow OS samlar webbplats, CRM, innehåll och annonser, och Connect kopplar dig till riktiga experter. Gratis för dig och 2 teammedlemmar.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, byggt för ditt företag',
      'Ditt personliga SocialNow Operation and Management System samlar verksamhet, kopplingar, annonsering och försäljning, skräddarsytt där det behövs och med lokal AI där det går.',
    ],
    '/team': [
      'Hitta din expert: människorna bakom SocialNow',
      'Möt strateger, utvecklare, designers, annonsspecialister och finansexperter på SocialNow. Riktiga människor. Sök, jämför och välj själv.',
    ],
    '/diensten': [
      'Tjänster och prisindikationer | SocialNow',
      'Ledning och verksamhet, personlig tillväxt med Marinus, marknadsföringspaket, webbplatser och cybersäkerhet. Se per tjänst vad du får och vad det kostar.',
    ],
    '/contact': [
      'Kontakta SocialNow: boka ett möte i Amsterdam',
      'Välj ämne och nå rätt person direkt: verksamhet, ekonomi, skräddarsytt OS, tillväxt, webbplatser, cybersäkerhet eller Odoo i Belgien. Amstelstraat 43G, Amsterdam.',
    ],
    '/vacatures': [
      'Jobba på SocialNow: lediga tjänster och partnerroller',
      'Bygg bättre företag med personlig kontakt och AI. Se lediga tjänster och partnerroller på SocialNow i Amsterdam och sök direkt hos Steef.',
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
      'SocialNow Amsterdam: AI i din virksomhed og nye AI native virksomheder',
      'Vi hjælper dig med at indføre AI i din virksomhed og med at stifte sunde nye virksomheder, der arbejder AI native, rentable inden for tre måneder.',
    ],
    '/producten': [
      'SocialNow OS og Connect: software med eksperter | SocialNow',
      'To produkter, én helhed. SocialNow OS samler hjemmeside, CRM, indhold og annoncer, og Connect forbinder dig med rigtige eksperter. Gratis for dig og 2 teammedlemmer.',
    ],
    '/het-os': [
      'SocialNow Operation and Management System, bygget til din virksomhed',
      'Dit personlige SocialNow Operation and Management System samler drift, forbindelser, annoncering og salg, skræddersyet hvor det er nødvendigt og med lokal AI hvor muligt.',
    ],
    '/team': [
      'Find din ekspert: menneskene bag SocialNow',
      'Mød strateger, udviklere, designere, annoncespecialister og økonomieksperter hos SocialNow. Rigtige mennesker. Søg, sammenlign og vælg selv.',
    ],
    '/diensten': [
      'Ydelser og prisindikationer | SocialNow',
      'Ledelse og drift, personlig vækst med Marinus, marketingpakker, hjemmesider og cybersikkerhed. Se for hver ydelse, hvad du får, og hvad det koster.',
    ],
    '/contact': [
      'Kontakt SocialNow: book et møde i Amsterdam',
      'Vælg dit emne og kom direkte til den rette person: drift, økonomi, skræddersyet OS, vækst, hjemmesider, cybersikkerhed eller Odoo i Belgien. Amstelstraat 43G, Amsterdam.',
    ],
    '/vacatures': [
      'Arbejd hos SocialNow: ledige stillinger og partnerroller',
      'Byg bedre virksomheder med personlig kontakt og AI. Se ledige stillinger og partnerroller hos SocialNow i Amsterdam, og søg direkte hos Steef.',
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

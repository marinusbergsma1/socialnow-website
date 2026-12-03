import React, { useId } from "react";
import { Link } from "react-router-dom";
import { useLanguage, type Language } from "./i18n/context";
import "./brand-connection.css";

export type BrandConnectionProps = { compact?: boolean };

type ConnectionCopy = {
  title: string;
  intro: string;
  steps: [string, string, string];
  team: string;
  connect: string;
  system: string;
};

// Local copy keeps all ten languages complete without changing shared dictionaries.
const COPY: Record<Language, ConnectionCopy> = {
  nl: {
    title: "Je vraag brengt ons samen.",
    intro: "SocialNow helpt je AI in je bedrijf te implementeren en nieuwe bedrijven op te richten die AI native werken. Connect verbindt klanten en zelfstandige ondernemers. SocialNow OS is een onderdeel van SocialNow. Voor maatwerk organiseert en betaalt SocialNow de juiste partners. Je hebt één aanspreekpunt dat de kwaliteit bewaakt, met ruimte voor persoonlijk contact.",
    steps: ["Je vraag", "De juiste zelfstandige partners", "Producten en tools die bij je bedrijf passen"],
    team: "Ontmoet de partners",
    connect: "Open SocialNow / Connect",
    system: "Ontdek het OS",
  },
  en: {
    title: "Your question brings us together.",
    intro: "SocialNow helps you implement AI in your company and found new companies that work AI native. Connect brings customers and independent entrepreneurs together. SocialNow OS is part of SocialNow. For custom work, SocialNow organises and pays the right partners. You have one point of contact who oversees quality, with room for personal contact.",
    steps: ["Your question", "The right independent partners", "Products and tools that fit your business"],
    team: "Meet the partners",
    connect: "Open SocialNow / Connect",
    system: "Explore the OS",
  },
  de: {
    title: "Ihre Frage bringt uns zusammen.",
    intro: "SocialNow hilft Ihnen, AI in Ihrem Unternehmen einzuführen und neue Unternehmen zu gründen, die AI native arbeiten. Connect verbindet Kunden und selbstständige Unternehmer. SocialNow OS ist ein Teil von SocialNow. Für individuelle Lösungen organisiert und bezahlt SocialNow die passenden Partner. Sie haben einen Ansprechpartner, der die Qualität im Blick behält und persönlich für Sie da ist.",
    steps: ["Ihre Frage", "Die passenden selbstständigen Partner", "Produkte und Tools, die zu Ihrem Unternehmen passen"],
    team: "Die Partner kennenlernen",
    connect: "SocialNow / Connect öffnen",
    system: "Das OS entdecken",
  },
  fr: {
    title: "Votre question nous réunit.",
    intro: "SocialNow vous aide à intégrer l’AI dans votre entreprise et à fonder de nouvelles entreprises qui travaillent AI native. Connect relie clients et entrepreneurs indépendants. SocialNow OS fait partie de SocialNow. Pour le sur-mesure, SocialNow coordonne et rémunère les partenaires adaptés. Vous avez un interlocuteur unique qui veille à la qualité, avec un contact personnel.",
    steps: ["Votre question", "Les bons partenaires indépendants", "Des produits et outils adaptés à votre entreprise"],
    team: "Rencontrer les partenaires",
    connect: "Ouvrir SocialNow / Connect",
    system: "Découvrir l’OS",
  },
  es: {
    title: "Tu pregunta nos une.",
    intro: "SocialNow te ayuda a implantar la AI en tu empresa y a fundar nuevas empresas que trabajan AI native. Connect une a clientes y emprendedores independientes. SocialNow OS forma parte de SocialNow. Para el trabajo a medida, SocialNow coordina y paga a los socios adecuados. Tienes un único interlocutor que supervisa la calidad, con un trato personal.",
    steps: ["Tu pregunta", "Los socios independientes adecuados", "Productos y herramientas adecuados para tu empresa"],
    team: "Conoce a los socios",
    connect: "Abrir SocialNow / Connect",
    system: "Descubre el OS",
  },
  it: {
    title: "La tua domanda ci unisce.",
    intro: "SocialNow ti aiuta a introdurre l’AI nella tua azienda e a fondare nuove aziende che lavorano AI native. Connect unisce clienti e imprenditori indipendenti. SocialNow OS è parte di SocialNow. Per i progetti su misura, SocialNow coordina e paga i partner adatti. Hai un unico referente che segue la qualità, con un contatto personale.",
    steps: ["La tua domanda", "I partner indipendenti adatti", "Prodotti e strumenti adatti alla tua azienda"],
    team: "Conosci i partner",
    connect: "Apri SocialNow / Connect",
    system: "Scopri l’OS",
  },
  pt: {
    title: "A sua pergunta aproxima-nos.",
    intro: "A SocialNow ajuda-o a implementar AI na sua empresa e a fundar novas empresas que trabalham AI native. Connect liga clientes e empresários independentes. SocialNow OS faz parte da SocialNow. Nos projetos à medida, a SocialNow coordena e remunera os parceiros adequados. Tem um único interlocutor que acompanha a qualidade, com espaço para o contacto pessoal.",
    steps: ["A sua pergunta", "Os parceiros independentes adequados", "Produtos e ferramentas adequados à sua empresa"],
    team: "Conheça os parceiros",
    connect: "Abrir SocialNow / Connect",
    system: "Explore o OS",
  },
  pl: {
    title: "Twoje pytanie nas łączy.",
    intro: "SocialNow pomaga wdrożyć AI w Twojej firmie i zakładać nowe firmy, które działają AI native. Connect łączy klientów i niezależnych przedsiębiorców. SocialNow OS jest częścią SocialNow. Przy projektach na zamówienie SocialNow koordynuje pracę odpowiednich partnerów i płaci im za nią. Masz jedną osobę kontaktową, która dba o jakość i osobisty kontakt.",
    steps: ["Twoje pytanie", "Odpowiedni niezależni partnerzy", "Produkty i narzędzia dopasowane do Twojej firmy"],
    team: "Poznaj partnerów",
    connect: "Otwórz SocialNow / Connect",
    system: "Odkryj OS",
  },
  sv: {
    title: "Din fråga för oss samman.",
    intro: "SocialNow hjälper dig att införa AI i ditt företag och att grunda nya företag som arbetar AI native. Connect förbinder kunder och självständiga företagare. SocialNow OS är en del av SocialNow. För skräddarsydda projekt samordnar och betalar SocialNow rätt partners. Du har en kontaktperson som följer upp kvaliteten, med utrymme för personlig kontakt.",
    steps: ["Din fråga", "Rätt självständiga partners", "Produkter och verktyg som passar ditt företag"],
    team: "Möt våra partners",
    connect: "Öppna SocialNow / Connect",
    system: "Upptäck OS",
  },
  da: {
    title: "Dit spørgsmål bringer os sammen.",
    intro: "SocialNow hjælper dig med at indføre AI i din virksomhed og med at grundlægge nye virksomheder, der arbejder AI native. Connect forbinder kunder og selvstændige iværksættere. SocialNow OS er en del af SocialNow. Ved skræddersyede projekter organiserer og betaler SocialNow de rette partnere. Du har én kontaktperson, der følger op på kvaliteten, med plads til personlig kontakt.",
    steps: ["Dit spørgsmål", "De rette selvstændige partnere", "Produkter og værktøjer, der passer til din virksomhed"],
    team: "Mød partnerne",
    connect: "Åbn SocialNow / Connect",
    system: "Udforsk OS",
  },
};

/** Place after ProductRoute and before ProductOffer; compact changes spacing only. */
export function BrandConnection({ compact = false }: BrandConnectionProps) {
  const { language } = useLanguage();
  const copy = COPY[language];
  const titleId = useId();

  return (
    <section
      className={`sn-brand-connection${compact ? " sn-brand-connection--compact" : ""}`}
      aria-labelledby={titleId}
      lang={language}
      translate="no"
    >
      <h2 className="sn-brand-connection__title" id={titleId}>{copy.title}</h2>
      <p className="sn-brand-connection__copy">{copy.intro}</p>
      <ol className="sn-brand-connection__steps" role="list">
        {copy.steps.map((step, index) => (
          <li key={index}>
            <span className="sn-brand-connection__number" aria-hidden="true">0{index + 1}</span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
      <div className="sn-brand-connection__links">
        <a href="/connect/">{copy.connect}<span aria-hidden="true">↗</span></a>
        <Link to="/team">{copy.team}<span aria-hidden="true">↗</span></Link>
        <Link to="/het-os">{copy.system}<span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}

export default BrandConnection;

import { useId } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage, type Language } from "./i18n/context";
import "./connection-links.css";

const routes = ["/het-os", "/team", "/diensten", "/contact"] as const;
type ConnectionRoute = (typeof routes)[number];
type ConnectionCopy = {
  heading: string;
  intro: string;
  links: Record<ConnectionRoute, string>;
};

// Own copy keeps this section complete before the shared dictionaries load.
const copy: Record<Language, ConnectionCopy> = {
  nl: {
    heading: "Mens, systeem en maatwerk.",
    intro: "Wij helpen je AI in je bedrijf te implementeren en helpen je gezonde nieuwe bedrijven op te richten die AI native werken, winstgevend binnen drie maanden.",
    links: {
      "/het-os": "Het Operation & Management-systeem",
      "/team": "Zelfstandige partners en ons team",
      "/diensten": "Maatwerk met SocialNow",
      "/contact": "Persoonlijk contact over jouw vraag",
    },
  },
  en: {
    heading: "People, systems and custom solutions.",
    intro: "We help you implement AI in your company and help you found healthy new companies that work AI native, profitable within three months.",
    links: {
      "/het-os": "The Operation & Management system",
      "/team": "Independent partners and our team",
      "/diensten": "Custom solutions with SocialNow",
      "/contact": "Personal contact about your needs",
    },
  },
  de: {
    heading: "Menschen, System und individuelle Lösungen.",
    intro: "Wir helfen dir, KI in deinem Unternehmen einzuführen, und helfen dir, gesunde neue Unternehmen zu gründen, die AI native arbeiten und innerhalb von drei Monaten profitabel sind.",
    links: {
      "/het-os": "Das Operation & Management-System",
      "/team": "Selbstständige Partner und unser Team",
      "/diensten": "Individuelle Lösungen mit SocialNow",
      "/contact": "Persönlicher Kontakt zu deinem Anliegen",
    },
  },
  fr: {
    heading: "Des personnes, un système et du sur-mesure.",
    intro: "Nous vous aidons à intégrer l’IA dans votre entreprise et à fonder de nouvelles entreprises saines qui fonctionnent en AI native, rentables en trois mois.",
    links: {
      "/het-os": "Le système Operation & Management",
      "/team": "Les partenaires indépendants et notre équipe",
      "/diensten": "Des solutions sur mesure avec SocialNow",
      "/contact": "Un échange personnel sur vos besoins",
    },
  },
  es: {
    heading: "Personas, sistema y soluciones a medida.",
    intro: "Te ayudamos a implantar la IA en tu empresa y a fundar nuevas empresas sanas que trabajan AI native, rentables en tres meses.",
    links: {
      "/het-os": "El sistema Operation & Management",
      "/team": "Socios independientes y nuestro equipo",
      "/diensten": "Soluciones a medida con SocialNow",
      "/contact": "Contacto personal para hablar de tus necesidades",
    },
  },
  it: {
    heading: "Persone, sistema e soluzioni su misura.",
    intro: "Ti aiutiamo a introdurre l’IA nella tua azienda e a fondare nuove aziende sane che lavorano AI native, redditizie entro tre mesi.",
    links: {
      "/het-os": "Il sistema Operation & Management",
      "/team": "Partner indipendenti e il nostro team",
      "/diensten": "Soluzioni su misura con SocialNow",
      "/contact": "Un contatto personale per le tue esigenze",
    },
  },
  pt: {
    heading: "Pessoas, sistema e soluções à medida.",
    intro: "Ajudamos a implementar IA na sua empresa e a fundar novas empresas saudáveis que trabalham AI native, rentáveis em três meses.",
    links: {
      "/het-os": "O sistema Operation & Management",
      "/team": "Parceiros independentes e a nossa equipa",
      "/diensten": "Soluções à medida com a SocialNow",
      "/contact": "Contacto pessoal sobre as tuas necessidades",
    },
  },
  pl: {
    heading: "Ludzie, system i rozwiązania na miarę.",
    intro: "Pomagamy wdrożyć AI w Twojej firmie i zakładać zdrowe nowe firmy, które działają AI native i są rentowne w ciągu trzech miesięcy.",
    links: {
      "/het-os": "System Operation & Management",
      "/team": "Niezależni partnerzy i nasz zespół",
      "/diensten": "Rozwiązania na miarę z SocialNow",
      "/contact": "Bezpośredni kontakt w sprawie Twoich potrzeb",
    },
  },
  sv: {
    heading: "Människor, system och skräddarsydda lösningar.",
    intro: "Vi hjälper dig att införa AI i ditt företag och att grunda friska nya företag som arbetar AI native, lönsamma inom tre månader.",
    links: {
      "/het-os": "Operation & Management-systemet",
      "/team": "Självständiga partner och vårt team",
      "/diensten": "Skräddarsydda lösningar med SocialNow",
      "/contact": "Personlig kontakt om dina behov",
    },
  },
  da: {
    heading: "Mennesker, system og skræddersyede løsninger.",
    intro: "Vi hjælper dig med at indføre AI i din virksomhed og med at stifte sunde nye virksomheder, der arbejder AI native, rentable inden for tre måneder.",
    links: {
      "/het-os": "Operation & Management-systemet",
      "/team": "Selvstændige partnere og vores team",
      "/diensten": "Skræddersyede løsninger med SocialNow",
      "/contact": "Personlig kontakt om dine behov",
    },
  },
};

export function ConnectionLinks() {
  const { language } = useLanguage();
  const { pathname } = useLocation();
  const headingId = useId();
  const text = copy[language];
  const currentPath = pathname.replace(/\/+$/, "") || "/";

  return (
    <section className="sn-connections h-wrap" lang={language} translate="no" aria-labelledby={headingId}>
      <div className="sn-connections-panel">
        <div className="sn-connections-intro">
          <h2 id={headingId}>{text.heading}</h2>
          <p>{text.intro}</p>
        </div>
        <nav aria-labelledby={headingId}>
          <ul className="sn-connections-list">
            {routes.filter((route) => route !== currentPath).map((route) => (
              <li key={route}>
                {/* The router's basename supplies /nl, /de, etc., including during prerender. */}
                <Link to={route}>
                  <span>{text.links[route]}</span>
                  <span className="sn-connections-arrow" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

export default ConnectionLinks;

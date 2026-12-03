import { useId } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage, type Language } from "./i18n/context";
import "./connection-links.css";

// 3 december 2026 (Marinus, bij dit blok): "Dit zijn allemaal links naar pagina's die ik niet meer wil. Zoals ik aangaf dit zijn de
// pagina's [Client Cases, Services, Black Friday Deal, Team, Contact] en gewoon een hele goeie uitgebreide contactpagina [...] Het doel is
// AI Consultancy en implementatie plus nieuwe bedrijven Ai Native opzetten + Groei en Cybersecurity vandaar de binnen 3 maanden
// winstgevend." Dus alleen links naar die vijf pagina's, en de kop noemt het doel. De intro is de kerntekst (KERNTEKST-20261203).
// Licht vlak, dus blauwe details ("Bij witte achtergronden wil ik verder graag blauwe details en bij zwart groen.").
// Proef: scripts/proef-links-kop.mjs.
const routes = ["/projecten", "/diensten", "/black-friday", "/team", "/contact"] as const;
type ConnectionRoute = (typeof routes)[number];
type ConnectionCopy = {
  heading: string;
  intro: string;
  links: Record<ConnectionRoute, string>;
};

// Own copy keeps this section complete before the shared dictionaries load.
const copy: Record<Language, ConnectionCopy> = {
  nl: {
    heading: "AI-advies, nieuwe AI-native bedrijven, groei en cybersecurity.",
    intro: "Wij helpen je AI in je bedrijf te implementeren en helpen je gezonde nieuwe bedrijven op te richten die AI native werken, winstgevend binnen drie maanden.",
    links: {
      "/projecten": "Client Cases: ons werk en resultaten",
      "/diensten": "Services: wat we voor je doen",
      "/black-friday": "Black Friday Deal",
      "/team": "Ons team",
      "/contact": "Contact: plan een gesprek",
    },
  },
  en: {
    heading: "AI consultancy, new AI native companies, growth and cybersecurity.",
    intro: "We help you implement AI in your company and help you found healthy new companies that work AI native, profitable within three months.",
    links: {
      "/projecten": "Client Cases: our work and results",
      "/diensten": "Services: what we do for you",
      "/black-friday": "Black Friday Deal",
      "/team": "Our team",
      "/contact": "Contact: book a call",
    },
  },
  de: {
    heading: "KI-Beratung, neue AI-native Unternehmen, Wachstum und Cybersecurity.",
    intro: "Wir helfen dir, KI in deinem Unternehmen einzuführen, und helfen dir, gesunde neue Unternehmen zu gründen, die AI native arbeiten und innerhalb von drei Monaten profitabel sind.",
    links: {
      "/projecten": "Client Cases: unsere Arbeit und Ergebnisse",
      "/diensten": "Services: was wir für dich tun",
      "/black-friday": "Black Friday Deal",
      "/team": "Unser Team",
      "/contact": "Kontakt: Gespräch vereinbaren",
    },
  },
  fr: {
    heading: "Conseil en IA, nouvelles entreprises AI native, croissance et cybersécurité.",
    intro: "Nous vous aidons à intégrer l’IA dans votre entreprise et à fonder de nouvelles entreprises saines qui fonctionnent en AI native, rentables en trois mois.",
    links: {
      "/projecten": "Client Cases : nos réalisations et résultats",
      "/diensten": "Services : ce que nous faisons pour vous",
      "/black-friday": "Black Friday Deal",
      "/team": "Notre équipe",
      "/contact": "Contact : planifier un échange",
    },
  },
  es: {
    heading: "Consultoría de IA, nuevas empresas AI native, crecimiento y ciberseguridad.",
    intro: "Te ayudamos a implantar la IA en tu empresa y a fundar nuevas empresas sanas que trabajan AI native, rentables en tres meses.",
    links: {
      "/projecten": "Client Cases: nuestro trabajo y resultados",
      "/diensten": "Services: lo que hacemos por ti",
      "/black-friday": "Black Friday Deal",
      "/team": "Nuestro equipo",
      "/contact": "Contacto: agenda una llamada",
    },
  },
  it: {
    heading: "Consulenza IA, nuove aziende AI native, crescita e cybersecurity.",
    intro: "Ti aiutiamo a introdurre l’IA nella tua azienda e a fondare nuove aziende sane che lavorano AI native, redditizie entro tre mesi.",
    links: {
      "/projecten": "Client Cases: il nostro lavoro e i risultati",
      "/diensten": "Services: cosa facciamo per te",
      "/black-friday": "Black Friday Deal",
      "/team": "Il nostro team",
      "/contact": "Contatto: fissa una call",
    },
  },
  pt: {
    heading: "Consultoria de IA, novas empresas AI native, crescimento e cibersegurança.",
    intro: "Ajudamos a implementar IA na sua empresa e a fundar novas empresas saudáveis que trabalham AI native, rentáveis em três meses.",
    links: {
      "/projecten": "Client Cases: o nosso trabalho e resultados",
      "/diensten": "Services: o que fazemos por si",
      "/black-friday": "Black Friday Deal",
      "/team": "A nossa equipa",
      "/contact": "Contacto: marque uma chamada",
    },
  },
  pl: {
    heading: "Doradztwo AI, nowe firmy AI native, wzrost i cyberbezpieczeństwo.",
    intro: "Pomagamy wdrożyć AI w Twojej firmie i zakładać zdrowe nowe firmy, które działają AI native i są rentowne w ciągu trzech miesięcy.",
    links: {
      "/projecten": "Client Cases: nasza praca i wyniki",
      "/diensten": "Services: co dla Ciebie robimy",
      "/black-friday": "Black Friday Deal",
      "/team": "Nasz zespół",
      "/contact": "Kontakt: umów rozmowę",
    },
  },
  sv: {
    heading: "AI-rådgivning, nya AI native-företag, tillväxt och cybersäkerhet.",
    intro: "Vi hjälper dig att införa AI i ditt företag och att grunda friska nya företag som arbetar AI native, lönsamma inom tre månader.",
    links: {
      "/projecten": "Client Cases: vårt arbete och resultat",
      "/diensten": "Services: vad vi gör för dig",
      "/black-friday": "Black Friday Deal",
      "/team": "Vårt team",
      "/contact": "Kontakt: boka ett samtal",
    },
  },
  da: {
    heading: "AI-rådgivning, nye AI native-virksomheder, vækst og cybersikkerhed.",
    intro: "Vi hjælper dig med at indføre AI i din virksomhed og med at stifte sunde nye virksomheder, der arbejder AI native, rentable inden for tre måneder.",
    links: {
      "/projecten": "Client Cases: vores arbejde og resultater",
      "/diensten": "Services: hvad vi gør for dig",
      "/black-friday": "Black Friday Deal",
      "/team": "Vores team",
      "/contact": "Kontakt: book et opkald",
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

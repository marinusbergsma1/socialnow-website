import React from "react";
import { Link, useLocation } from "react-router-dom";
import ContactSlot from "./ContactSlot";
import { PARTNERS } from "./NieuweHome";

// 11 december 2026: vereenvoudigde voettekst uit het nieuwe ontwerp, op alle pagina's: Partners en specialiteiten met de vier
// logo's, de bedrijfsregel, de btw-regel met de juridische links en één onderste rij. De linkkolommen (Expertise, Het OS,
// SocialNow, Amsterdam) zijn weg. De contactpersonen staan op de homepage nu in de homepage zelf (NieuweHomeOnder.tsx);
// alleen /producten houdt het contactslot, omdat de knop Neem contact op in die header ernaar springt.
export default function BrandFooter() {
  const { pathname } = useLocation();
  const metContact = /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?producten\/?$/.test(pathname);
  return (
    <footer className="nh-footer">
      {metContact && <div className="h-wrap"><ContactSlot /></div>}
      <div className="nh-footer-midden">
        <p className="nh-ey">{pathname === "/" ? "Softwarepartners en specialisaties" : "Partners en specialiteiten"}</p>
        <div className="nh-footer-logos">
          {PARTNERS.map((p) => <img key={p.src} src={p.src} alt={p.alt} width={Math.round(p.w * 28 / 40)} height="28" loading="lazy" decoding="async" />)}
        </div>
        <p className="nh-footer-bedrijf">SocialNow · Software, creatie en marketing. Amsterdam · KVK 77146301.</p>
        {/* 19 september 2026: er zijn zeven juridische documenten; ze staan bij elkaar op /juridisch. */}
        <p className="nh-footer-btw">Genoemde prijzen zijn exclusief btw. Onze <Link to="/voorwaarden">algemene voorwaarden</Link>, <Link to="/privacy">privacyverklaring</Link> en <Link to="/verwerkersovereenkomst">verwerkersovereenkomst</Link> staan met alle andere documenten op <Link to="/juridisch">juridisch en compliance</Link>.</p>
      </div>
      <div className="nh-footer-eind">
        <span>© {new Date().getFullYear()} SocialNow. All rights reserved.</span>
        <Link to="/voorwaarden">Algemene voorwaarden</Link>
        <Link to="/privacy">Privacy</Link>
        <Link to="/cookies">Cookies</Link>
        <Link to="/juridisch">Juridisch</Link>
        <Link to="/veiligheid">Veiligheid</Link>
        <a href="https://www.kvk.nl/zoeken/?source=all&q=77146301" target="_blank" rel="noopener noreferrer">KVK 77146301</a>
      </div>
    </footer>
  );
}

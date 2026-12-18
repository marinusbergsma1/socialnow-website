import React from "react";
import { Link, useLocation } from "react-router-dom";
import ContactSlot from "./ContactSlot";

export default function BrandFooter() {
  const { pathname } = useLocation();
  const metContact = /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?producten\/?$/.test(pathname);
  return (
    <footer className="nh-footer">
      {metContact && <div className="h-wrap"><ContactSlot /></div>}
      <div className="nh-footer-eind">
        <div className="nh-footer-info">
          <span translate="no">© {new Date().getFullYear()} SocialNow · Amsterdam</span>
          <a href="https://www.kvk.nl/zoeken/?source=all&q=77146301" target="_blank" rel="noopener noreferrer">KVK 77146301</a>
          <span>Genoemde prijzen zijn exclusief btw.</span>
        </div>
        <div className="nh-footer-links">
          <Link to="/voorwaarden">Algemene voorwaarden</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/cookies">Cookies</Link>
          <Link to="/verwerkersovereenkomst">Verwerkersovereenkomst</Link>
          <Link to="/juridisch">Juridisch</Link>
          <Link to="/veiligheid">Veiligheid</Link>
        </div>
      </div>
    </footer>
  );
}

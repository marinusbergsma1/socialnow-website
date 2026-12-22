import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { appLink } from "./aanvragen";
import { boekingsPlannerUrl } from "./PlanCall";
import "./bel-app.css";

// 27 oktober 2026 (Marinus): snel een call plannen of appen, rechtsonder.
// 22 december 2026: op desktop weg, want het menu heeft altijd "Plan een gesprek". Op mobiel pas na de opening, en niet zolang een
// contactblok of formulier ([data-geen-bel]) of de voettekst in beeld is, zodat hij nooit over portretten of velden ligt.
export function BelApp() {
  const { pathname } = useLocation();
  const [zichtbaar, zetZichtbaar] = useState(false);
  useEffect(() => {
    let beeld = 0;
    const meet = () => {
      beeld = 0;
      const inBeeld = [...document.querySelectorAll("[data-geen-bel], .nh-footer")].some((el) => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; });
      zetZichtbaar(scrollY > innerHeight && !inBeeld);
    };
    const plan = () => { beeld ||= requestAnimationFrame(meet); };
    plan();
    addEventListener("scroll", plan, { passive: true });
    addEventListener("resize", plan);
    return () => { cancelAnimationFrame(beeld); removeEventListener("scroll", plan); removeEventListener("resize", plan); };
  }, [pathname]);
  return <nav className="sn-bel-app" aria-label="Direct contact met Marinus" data-zichtbaar={zichtbaar} inert={!zichtbaar}>
    <a className="sn-bel-app-call" href={boekingsPlannerUrl}>Plan een gesprek</a>
    <a href={appLink()} target="_blank" rel="noopener noreferrer" translate="no">WhatsApp</a>
  </nav>;
}

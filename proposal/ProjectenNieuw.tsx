import React, { useState } from "react";
import PraktijkCases, { CasesEinde } from "./PraktijkCases";
import { MediaDialog, type MediaItem } from "./MediaSliders";
import { Doorloop, WebsiteCarrousel } from "./Webtiles";

// 11 december 2026: /projecten naar het nieuwe ontwerp. Eerst de websitecarrousel (stap 01, fundament), dan Recent werk in
// twee rijen, dan dezelfde vier cases als op de homepage. De films (VideoSlider) en de lijst met alle cases zet
// ProjectsPage (paginas.tsx) eronder.
// 12 december 2026: de websitecarrousel staat in Webtiles.tsx (ook op de homepage) en werkt weer zoals op de vorige site: VASTIQ
// speelt de schermopname, de site in het midden opent live, hij schuift zelf door en de teller loopt gelijk met het midden.
const RIJ_1 = [
  ["Light-Art-Collection", "Light Art Collection"], ["CRAFTURE-FASTX-PERSWAND-400x2200-1", "Fast X"], ["C4-FEED-30-korting", "C4"],
  ["header-Bouadu-v2-1", "AZ · Boadu"], ["RAVEG-Hyperpower", "RAVEG · Hyperpower"],
];
const RIJ_2 = [
  ["1400-Mark-Johnson-LUV-YOU-STILL-1", "Mark Johnson · Luv You Still"], ["Soulful-Special-Event-Header-1", "Soulful"], ["THE-HEALTH-HOUSE-CONCEPT-1", "The Health House"],
  ["THH-VALENTINE-SALE-STORY-2024-1200x1200-1200x1200-1", "The Health House · Valentijn"], ["AZ-Champions-Leageu-Header", "AZ · Champions League"],
];

// Recent werk loopt weer door zoals ImageSliders op de vorige /projecten: twee rijen in tegengestelde richting, stil bij aanwijzen,
// en een klik opent het beeld groot (MediaDialog).
function RecentWerk() {
  const [open, zetOpen] = useState<MediaItem | null>(null);
  const rij = (items: string[][], terug = false) => <Doorloop items={items} sleutel={([stam]) => stam} duur={90} terug={terug} className="np-rij"
    kaart={([stam, naam]) => <button type="button" onClick={() => zetOpen({ src: `/images/${stam}.webp`, title: naam, kind: "image" })}>
      <img src={`/images/klein/${stam}-640.webp`} alt={naam} translate="no" width="384" height="240" loading="lazy" decoding="async" draggable={false} />
    </button>} />;
  return <section className="np-sectie" aria-labelledby="np-werk-kop">
    <div className="np-werk-kop">
      <p className="nh-ey nh-ey-stip">Portfolio / Creatie in de praktijk</p>
      <h2 id="np-werk-kop">Recent werk.<br /><span>Een eigen gezicht.</span></h2>
      <p>Artworks, campagnes en merkervaringen. De collectie van SocialNow, van digitaal tot op de werkvloer.</p>
    </div>
    <div className="np-rijen">{rij(RIJ_1)}{rij(RIJ_2, true)}</div>
    <MediaDialog item={open} close={() => zetOpen(null)} />
  </section>;
}

export default function ProjectenNieuw() {
  return <>
    <WebsiteCarrousel />
    <RecentWerk />
    <section className="np-sectie np-cases" aria-label="Cases">
      <PraktijkCases />
      <CasesEinde naar="#alle-cases" />
    </section>
  </>;
}

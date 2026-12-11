import React from "react";
import { Link } from "react-router-dom";
import { projects } from "./projecten";
import { Pil } from "./NieuweHome";

// 11 december 2026: de vier case-kaarten uit het nieuwe ontwerp (homepage "In de praktijk" en /projecten). Zelfde cases,
// teksten en kleuren als FeaturedWork.tsx; alleen de opmaak volgt het ontwerp: tekst links, rechts één breed beeld met
// drie staande beelden eronder. Elke kaart opent de bestaande casepagina /project/:slug.
type Case = { slug: string; kleur: string; kop: [string, string]; tekst: string; groot: string; klein: [string, string, string]; onder: string };

const CASES: Case[] = [
  {
    slug: "raveg-branding", kleur: "#F5940D", kop: ["Een merk.", "Vol beweging."],
    tekst: "Van identiteit en website tot video en motion design. Voor RAVEG brachten we één herkenbare merkstijl tot leven in alle uitingen.",
    groot: "/images/klein/RAVEG-Hyperpower-640.webp",
    // Stilstaande beelden uit de drie motionfilms; de films zelf staan op de casepagina.
    klein: ["/images/cases/raveg/raveg-dyadium-still.webp", "/images/cases/raveg/raveg-hyperpower-2-still.webp", "/images/cases/raveg/raveg-hyperpower-4-still.webp"],
    onder: "Motion design · Tik voor de volledige video",
  },
  {
    slug: "universal-sony-banners", kleur: "#00A3E0", kop: ["Groot beeld.", "Tot in de details."],
    tekst: "Campagnebeelden voor filmreleases van Universal en Sony Pictures. Van social content tot groot formaat: een visuele wereld die op ieder scherm herkenbaar blijft.",
    groot: "/images/klein/CRAFTURE-FASTX-PERSWAND-400x2200-1-640.webp",
    klein: ["/images/klein/WARNER-FLASH-FRAMES-h360.webp", "/images/klein/UNIVERSAL-OPENHEIMER-FRAMES-h360.webp", "/images/klein/UNIVERSAL-NOHARDFEELINGS-FRAMES-h360.webp"],
    onder: "Campaign design · Bekijk de details",
  },
  {
    slug: "az-alkmaar-socials", kleur: "#F62961", kop: ["De energie", "van AZ."],
    tekst: "Social artworks, spelersvisuals en campagnebeelden voor AZ. Ontworpen voor de momenten waarop de club en haar supporters samenkomen.",
    groot: "/images/klein/AZ-Champions-Leageu-Header-640.webp",
    klein: ["/images/klein/header-Bouadu-v2-2-h360.webp", "/images/klein/AZ-25-K-Volgers-Post-h360.webp", "/images/klein/AZ-Boadu-Bedankt-Post-h360.webp"],
    onder: "Campaign design · Bekijk de details",
  },
  {
    slug: "print-bind-interieur", kleur: "#25D366", kop: ["Een merk.", "Ook in de ruimte."],
    tekst: "Voor Print & Bind vertaalden we de merkidentiteit naar het interieur, met banners, stickers en bewegwijzering.",
    groot: "/images/klein/666f15bbb49442553d264e6d-PRINT-BIND-640.webp",
    klein: ["/images/klein/Bannert-h360.webp", "/images/klein/Meeting-Room-2-h360.webp", "/images/klein/IMG-1686-h360.webp"],
    onder: "Interieurontwerp · Bekijk de details",
  },
];

export default function PraktijkCases() {
  return <div className="nh-cases">
    {CASES.map((c) => {
      const project = projects.find((p) => p.slug === c.slug)!;
      return <article key={c.slug} className="nh-case" style={{ "--case": c.kleur } as React.CSSProperties}>
        <div className="nh-case-tekst">
          <p className="nh-ey nh-case-ey"><i aria-hidden="true" />{project.category}</p>
          <h3>{c.kop[0]}<br />{c.kop[1]}</h3>
          <p className="nh-case-p">{c.tekst}</p>
          <ul className="nh-tags" aria-label="Werkzaamheden">
            {project.services!.slice(0, 4).map((s) => <li key={s}>{s}</li>)}
          </ul>
          <span className="nh-case-ruimte" aria-hidden="true" />
          <Pil naar={`/project/${c.slug}`}>Ontdek het verhaal</Pil>
        </div>
        <Link className="nh-case-beeld" to={`/project/${c.slug}`} aria-hidden="true" tabIndex={-1}>
          <img className="nh-case-groot" src={c.groot} alt="" width="272" height="160" loading="lazy" decoding="async" />
          <span className="nh-case-rij">
            {c.klein.map((src) => <img key={src} src={src} alt="" width="85" height="176" loading="lazy" decoding="async" />)}
          </span>
          <span className="nh-case-onder">{c.onder}</span>
        </Link>
      </article>;
    })}
  </div>;
}

export function CasesEinde({ naar = "/projecten" }: { naar?: string }) {
  return <div className="nh-cases-einde">
    <p>Van dit oog voor detail naar jouw eigen OS.</p>
    <Pil naar={naar} kleur="wit">Bekijk al onze cases</Pil>
  </div>;
}

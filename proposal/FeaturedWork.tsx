import React, { useState } from "react";
import { projects } from "./projecten";
import { AmbientVideo } from "./motion";
import { MediaDialog, type MediaItem } from "./MediaSliders";
import { Action, Heading } from "./ui";
import "./cases.css";

// 22 september 2026 (Marinus): de namen en het vergrootteken staan niet meer over de beelden heen;
// het werk spreekt voor zich. De namen blijven in de captions staan, want ze vullen nog het
// aria-label en de titel in het vergrootvenster.
export const selections = [
  {
    slug: "raveg-branding",
    color: "#F5940D",
    title: "Een merk.\nVol beweging.",
    description:
      "Van identiteit en website tot video en motion design. Voor RAVEG brachten we één herkenbare merkstijl tot leven in alle uitingen.",
    captions: ["Dyadium", "Hyperpower / 01", "Hyperpower / 02"],
  },
  {
    slug: "universal-sony-banners",
    color: "#00A3E0",
    title: "Groot beeld.\nTot in de details.",
    description:
      "Campagnebeelden voor filmreleases van Universal en Sony Pictures. Van social content tot groot formaat: een visuele wereld die op ieder scherm herkenbaar blijft.",
    captions: ["Fast X", "The Flash", "Oppenheimer", "No Hard Feelings"],
  },
  {
    slug: "az-alkmaar-socials",
    color: "#F62961",
    title: "De energie\nvan AZ.",
    description:
      "Social artworks, spelersvisuals en campagnebeelden voor AZ. Ontworpen voor de momenten waarop de club en haar supporters samenkomen.",
    captions: [
      "Champions League",
      "Spelersvisual",
      "25K volgers",
      "Boadu / Bedankt",
    ],
  },
  {
    slug: "print-bind-interieur",
    color: "#25D366",
    title: "Een merk.\nOok in de ruimte.",
    description: "Voor Print & Bind vertaalden we de merkidentiteit naar het interieur, met banners, stickers en bewegwijzering.",
    captions: ["Print & Bind", "Banners", "Meeting room", "Interieur"],
  },
];

// 12 december 2026: de tegels per case staan in één functie, zodat de nieuwe case-kaarten (PraktijkCases.tsx) precies
// dezelfde beelden, films, titels en vergrootvensters tonen als deze sectie. RAVEG heeft een omslagbeeld en drie
// motionfilms; de andere cases het hoofdbeeld plus de galerij.
export function caseTegels(slug: string) {
  const selection = selections.find((s) => s.slug === slug)!;
  const project = projects.find((item) => item.slug === slug)!;
  const motion = slug === "raveg-branding";
  const sources = motion ? project.gallery! : [project.image, ...project.gallery!];
  const tegels: MediaItem[] = sources.map((src, tile) => ({
    src,
    title: `${project.category} · ${selection.captions[tile]}`,
    kind: motion ? "video" : "image",
    slug: project.slug,
  }));
  const omslag: MediaItem | undefined = motion ? { src: project.image, title: "RAVEG · Hyperpower packaging", kind: "image", slug: project.slug } : undefined;
  return { selection, project, motion, tegels, omslag };
}

// kop={false}: op /projecten opent ResultatenHero de pagina, dan staat hier geen tweede intro (18 oktober 2026).
// 25 november 2026 (Marinus): "Verder boven video en motion nog deze 2 tiles met bekijk onze projecten oid. Client Cases." Daarom
// kan de homepage met `alleen` een paar cases kiezen (Universal/Sony en AZ) en met `eind` de knop onderaan naar Client Cases zetten.
export default function FeaturedWork({ kop = true, alleen, eind }: { kop?: boolean; alleen?: string[]; eind?: { tekst: string; knop: string } }) {
  const gekozen = alleen ? selections.filter((s) => alleen.includes(s.slug)) : selections;
  const [selected, setSelected] = useState<MediaItem | null>(null);
  return (
    <section
      className="h-section h-wrap h-featured-work"
      id="uitgelicht-werk"
      aria-labelledby={kop ? "featured-work-title" : undefined}
      aria-label={kop ? undefined : "Uitgelicht werk"}
    >
      {kop && <Heading
        id="featured-work-title"
        label="Uitgelicht werk / Gemaakt door SocialNow"
        title={
          <>
            Werk dat je
            <br />
            <span>bijblijft.</span>
          </>
        }
        text="Bewegend beeld. Sterke merken. Oog voor ieder detail. Ontdek het werk achter onze ervaring."
      >

      </Heading>}
      <div className="h-featured-cases">
        {gekozen.map((gekozenCase, index) => {
          const { selection, project, motion, tegels, omslag } = caseTegels(gekozenCase.slug);
          return (
            <article
              key={project.slug}
              className={`h-featured-case ${motion ? "h-featured-motion" : "h-featured-collage"}`}
              style={
                { "--case-accent": selection.color } as React.CSSProperties
              }
            >
              <div className="h-featured-copy">
                <span className="h-featured-number">
                  0{index + 1} / SELECTED WORK
                </span>
                <p className="h-eyebrow">
                  <i />
                  {project.category}
                </p>
                <h3>
                  {selection.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h3>
                <p>{selection.description}</p>
                <ul aria-label="Werkzaamheden">
                  {project.services!.slice(0, 4).map((service) => (
                    <li key={service}>{service}</li>
                  ))}
                </ul>
                <Action to={`/project/${project.slug}`}>
                  Ontdek het verhaal
                </Action>
              </div>
              <div className="h-featured-media">
                {omslag && <button type="button" className="h-featured-tile h-featured-cover"
                  onClick={() => setSelected(omslag)}
                  aria-label={omslag.title}>
                  <img src={omslag.src} alt={omslag.title} width="1920" height="1091" loading="lazy" />
                </button>}
                {tegels.map((item, tile) => {
                  const { src } = item;
                  return (
                    <button
                      type="button"
                      key={src}
                      className="h-featured-tile"
                      onClick={() => setSelected(item)}
                      aria-label={`${motion ? "Speel video af" : "Vergroot beeld"}: ${item.title}`}
                    >
                      {motion ? (
                        <AmbientVideo
                          src={src}
                          poster={project.image}
                          label={item.title}
                          suspended={!!selected}
                          hoverSound
                        />
                      ) : (
                        <img
                          src={src}
                          alt={item.title}
                          loading="lazy"
                          width={tile ? 400 : 1000}
                          height={tile ? 600 : 560}
                        />
                      )}
                    </button>
                  );
                })}
                <span className="h-featured-media-note">
                  {motion
                    ? "Motion design · Tik voor de volledige video"
                    : "Campaign design · Bekijk de details"}
                </span>
              </div>
            </article>
          );
        })}
      </div>
      <div className="h-featured-end">
        <p>{eind?.tekst ?? "Van dit oog voor detail naar jouw eigen OS."}</p>
        <Action to="/projecten" secondary>
          {eind?.knop ?? "Bekijk al ons werk"}
        </Action>
      </div>
      <MediaDialog item={selected} close={() => setSelected(null)} />
    </section>
  );
}

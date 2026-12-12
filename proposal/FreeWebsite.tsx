import { useEffect, useRef, useState } from "react";
import "./free-website.css";
import { webShowcaseProjects } from "../data/projects";
import { AmbientVideo } from "./motion";

const productionEmbeds = new Set(["kwh-garant-website"]);
// 12 december 2026 (Marinus): "Zorg dat elke website een hoogwaardige schermopname krijgt zodat je de mooie loops kan zien."
// Elke site met een opname speelt die af in plaats van het iframe: <basis>.mp4 (2560 breed), <basis>-1280.mp4 voor schermen
// tot 1100 px en <basis>.webp als poster. Sites zonder opname tonen nog steeds de live site.
const opnamen: Record<string, string> = {
  "vastiq-website": `${import.meta.env.BASE_URL}video/vastiq/website-demo-20261123`,
  "kwh-garant-website": `${import.meta.env.BASE_URL}video/websites/kwhgarant`,
  "ilgordo-website": `${import.meta.env.BASE_URL}video/websites/ilgordo`,
  "vdz-brigade-website": `${import.meta.env.BASE_URL}video/websites/vdz-brigade`,
  "newblack-website": `${import.meta.env.BASE_URL}video/websites/newblack`,
  "divine-machines-website": `${import.meta.env.BASE_URL}video/websites/divine-machines`,
};

// Vaste labels: de prerender eist een vertaling per tekst (proposal/i18n/*.json).
const opnameLabels: Record<string, string> = {
  "vastiq-website": "Schermopname van de VASTIQ-website",
  "kwh-garant-website": "Schermopname van de kWh Garant-website",
  "ilgordo-website": "Schermopname van de Il Gordo-website",
  "vdz-brigade-website": "Schermopname van de VDZ Brigade-website",
  "newblack-website": "Schermopname van de NEW BLACK-website",
  "divine-machines-website": "Schermopname van de Divine Machines-website",
};

const examples = webShowcaseProjects
  .filter(project => project.slug !== "vintage-watches-website" && project.url && (!project.offline || project.previewUrl))
  .map(project => ({ name: project.title, url: project.url!, slug: project.slug,
    previewUrl: project.previewUrl || (project.slug === "vdz-brigade-website" ? "https://www.vdz-brigade.nl/" : undefined), image: project.image }));

export function WebsiteExamples({ stap = false }: { stap?: boolean }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [productionHost, setProductionHost] = useState(false);
  const [opened, setOpened] = useState<number[]>([0]);
  const [loadedFrames, setLoadedFrames] = useState<Record<number, boolean>>({});
  const [previewScale, setPreviewScale] = useState(1);
  const [kleinScherm, setKleinScherm] = useState(false);
  const region = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const meetRef = useRef<() => void>(() => {});
  const choose = (next: number) => {
    const target = (next + examples.length) % examples.length;
    setOpened(previous => previous.includes(target) ? previous : [...previous, target]);
    setIndex(target);
  };
  useEffect(() => {
    const query = window.matchMedia("(max-width: 1100px)");
    const zet = () => setKleinScherm(query.matches);
    zet();
    query.addEventListener("change", zet);
    return () => query.removeEventListener("change", zet);
  }, []);
  useEffect(() => {
    setProductionHost(["https://socialnow.nl", "https://www.socialnow.nl"].includes(window.location.origin));
    const element = region.current;
    if (!element) return;
    // 18 oktober 2026 (Marinus): "En de website-tiles gelijk laden." Zodra het blok in de buurt komt, laden alle
    // websites tegelijk, zodat bladeren niet meer op "Website laden…" wacht.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); setOpened(examples.map((_, i) => i)); observer.disconnect(); }
    }, { rootMargin: "1200px" });
    observer.observe(element);
    // 20 oktober 2026 (Marinus): "ALTIJD ALLEMAAL LADEN". Niet pas als het blok in beeld komt: direct na het laden van de
    // pagina starten alle sites, zodat ze klaar zijn voordat iemand bij de websites is.
    const allesLaden = () => { setVisible(true); setOpened(examples.map((_, i) => i)); };
    const start = () => window.setTimeout(allesLaden, 300);
    if (document.readyState === "complete") start(); else window.addEventListener("load", start, { once: true });
    // 27 oktober 2026 (Marinus: "Gaat niet helemaal goed met VASTIQ.AI"). De schaal hing alleen aan één ResizeObserver op de
    // eerste tegel; vuurde die niet (herladen, verborgen venster), dan bleef hij 1 en viel de site van 1280 px links en rechts
    // buiten de tegel. Nu meten we direct, bij elke resize en pageshow, na het laden van elke site en via de observer op het blok.
    const meet = () => {
      const breed = element.querySelector<HTMLElement>(".sn-web-tile.is-active .sn-web-preview")?.clientWidth;
      if (breed) setPreviewScale(breed / 1280);
    };
    meet();
    const frame = requestAnimationFrame(meet);
    const resize = new ResizeObserver(meet);
    resize.observe(element);
    window.addEventListener("resize", meet);
    window.addEventListener("pageshow", meet);
    window.addEventListener("load", meet, { once: true });
    meetRef.current = meet;
    return () => {
      observer.disconnect(); resize.disconnect(); cancelAnimationFrame(frame);
      window.removeEventListener("load", start); window.removeEventListener("load", meet);
      window.removeEventListener("resize", meet); window.removeEventListener("pageshow", meet);
    };
  }, []);
  return <div className="sn-fw-examples" ref={region} role="region" aria-label="Live websitevoorbeelden" aria-roledescription="carrousel">
    {/* 25 november 2026 (Marinus): "Kan deze tekst meer op basis van de stappen vanuit de video zelf?" Op de homepage is dit stap 01 van
        het stappenplan (Stappenplan.tsx); elders blijft de oude kop. */}
    {stap
      ? <div className="sn-fw-showcase-head"><div><p className="sn-fw-label">Stap 01 · Basis</p><h3>We beginnen bij je website en je merk.</h3></div><p>Vertrouwen en herkenning zijn je sterkste kracht. Daarom maken we altijd eerst een gratis websitedemo, persoonlijk en zonder AI-slop.</p></div>
      : <div className="sn-fw-showcase-head"><div><p className="sn-fw-label">Onze websites</p><h3>Altijd een gratis websitedemo.</h3></div><p>Persoonlijk gemaakt. Geen AI-slop.</p></div>}
    <div className="sn-web-deck" tabIndex={0} aria-label="Websitevoorbeelden. Gebruik de pijltjestoetsen om te bladeren."
      onKeyDown={event => { if (event.key === "ArrowRight" || event.key === "ArrowLeft") { event.preventDefault(); choose(index + (event.key === "ArrowRight" ? 1 : -1)); } }}
      onPointerDown={event => { pointer.current = { x: event.clientX, y: event.clientY }; dragged.current = false; }}
      onPointerMove={event => { if (pointer.current && Math.abs(event.clientX - pointer.current.x) > 12) dragged.current = true; }}
      onPointerUp={event => {
        if (!pointer.current) return;
        const dx = event.clientX - pointer.current.x, dy = event.clientY - pointer.current.y;
        pointer.current = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { dragged.current = true; choose(index + (dx < 0 ? 1 : -1)); }
      }} onPointerCancel={() => { pointer.current = null; }}>
      {examples.map((item, i) => {
        let offset = (i - index + examples.length) % examples.length;
        if (offset > examples.length / 2) offset -= examples.length;
        const active = offset === 0;
        const opname = opnamen[item.slug];
        const hasRecording = Boolean(opname);
        const canEmbed = !hasRecording && (productionHost || !productionEmbeds.has(item.slug));
        return <article key={item.slug} className={`sn-web-tile${active ? " is-active" : ""}`} data-offset={offset}
          style={{ "--offset": offset, "--distance": Math.abs(offset), "--preview-scale": previewScale } as import("react").CSSProperties}>
          <div className="sn-web-address"><span className="sn-web-lights" aria-hidden="true"><i /><i /><i /></span><span className="sn-web-host" translate="no">{new URL(item.url).hostname.replace(/^www\./, "")}</span>
            {active && <a href={item.url} target="_blank" rel="noopener noreferrer" onClick={event => { if (dragged.current) event.preventDefault(); }}>Bekijk live <span aria-hidden="true">↗</span></a>}
          </div>
          <div className="sn-web-preview" role={active ? undefined : "button"} tabIndex={active ? undefined : 0} aria-label={active ? undefined : item.name}
            onKeyDown={event => { if (!active && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); choose(i); } }}
            onClick={event => { if ((!dragged.current || event.detail === 0) && !active) choose(i); }}>
            {hasRecording && active ? (
              <AmbientVideo className="sn-web-recording" src={`${opname}${kleinScherm ? "-1280" : ""}.mp4`}
                poster={`${opname}.webp`} label={opnameLabels[item.slug]} />
            ) : (
              <img className={`sn-web-thumbnail${hasRecording ? " sn-web-recording" : ""}`}
                src={hasRecording ? `${opname}.webp` : item.image}
                alt="" width="1280" height="800" loading="lazy" decoding="async" />
            )}
            {active && canEmbed && !loadedFrames[i] && <span className="sn-web-loading" role="status">Website laden…</span>}
            {visible && canEmbed && opened.includes(i) && <iframe src={item.previewUrl || item.url} title={item.name} tabIndex={active ? 0 : -1}
              inert={!active ? true : undefined} aria-hidden={!active ? true : undefined} loading="eager"
              data-ready={loadedFrames[i] ? "true" : "false"} onLoad={() => { meetRef.current(); setLoadedFrames(previous => ({ ...previous, [i]: true })); }}
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" />}
          </div>
        </article>;
      })}
    </div>
    {/* 6 november 2026 (Marinus): "Pijltjes weg". Alleen de stippen; klikken, slepen en de pijltoetsen bladeren nog. */}
    <div className="sn-web-navigation">
      <div className="sn-web-pagination" role="group" aria-label="Kies een website" onKeyDown={event => {
        const stap = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        if (!stap) return;
        event.preventDefault();
        const volgende = (index + stap + examples.length) % examples.length;
        choose(volgende);
        (event.currentTarget.children[volgende] as HTMLElement | undefined)?.focus();
      }}>{examples.map((item, i) => <button type="button" key={item.slug} aria-label={item.name} aria-pressed={i === index} onClick={() => choose(i)}><span /></button>)}</div>
    </div>
    <p className="sn-web-announcement" aria-live="polite" translate="no">{examples[index].name} · {index + 1} / {examples.length}</p>
  </div>;
}

// 19 oktober 2026 (Marinus): op Resultaten vervangt deze websitetegel de oude LiveWebsites-tegel.
export function WebsiteTegel() {
  return <section className="sn-free-website sn-fw-resultaten">
    <div className="h-wrap sn-fw-binnen"><WebsiteExamples /></div>
  </section>;
}

export default function FreeWebsite({ stap = false }: { stap?: boolean }) {
  return <section id={stap ? "stap-website" : "free-website"} className="sn-free-website" aria-labelledby="free-website-titel">
    <div className="h-wrap sn-fw-binnen">
      <WebsiteExamples stap={stap} />
      {/* 20 oktober 2026 (Marinus): "Apps is misschien iets voor os zelf niet voor de homepage." De appwand staat niet meer op de
          homepage; AppWand.tsx, apps.ts en public/images/apps blijven voor het OS. */}
    </div>
  </section>;
}

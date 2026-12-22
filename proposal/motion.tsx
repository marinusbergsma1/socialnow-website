import React, { startTransition,
  createContext,
  useContext,
  useEffect,
  useRef,
  useState, } from "react";
import { Pause, Play } from "lucide-react";

const MotionContext = createContext({
  enabled: false,
  paused: false,
  reduced: true,
  toggle: () => {},
});
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    // startTransition (22 december 2026): een gewone update vóór het hydrateren laat React de voorgerenderde pagina weggooien en opnieuw tekenen.
    const update = () => startTransition(() => setReduced(preference.matches));
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  return (
    <MotionContext.Provider
      value={{
        enabled: !paused && !reduced,
        paused,
        reduced,
        toggle: () => setPaused((value) => !value),
      }}
    >
      {/* data-motion-pauze: alleen als de bezoeker zelf pauzeert. data-motion begint op "paused" tot het eerste effect
          (reduced staat standaard aan); de stippen (proposal/stippen.ts) letten daarom op dit attribuut. */}
      <div data-motion={paused || reduced ? "paused" : "playing"} data-motion-pauze={paused ? "ja" : undefined}>
        {children}
      </div>
    </MotionContext.Provider>
  );
}
export const useMotion = () => useContext(MotionContext);
export function MotionControl() {
  const { enabled, reduced, toggle } = useMotion();
  if (reduced)
    return <span className="h-motion-note">Minder beweging ingeschakeld</span>;
  return (
    <button
      className="h-motion-control"
      type="button"
      onClick={toggle}
      aria-pressed={!enabled}
    >
      {enabled ? <Pause size={13} /> : <Play size={13} />}
      {enabled ? "Animaties pauzeren" : "Animaties afspelen"}
    </button>
  );
}
export function useInView<T extends HTMLElement>(rootMargin = "0px") {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.05, rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);
  return { ref, visible };
}
export function AmbientVideo({
  src,
  sources,
  poster,
  label,
  className = "",
  suspended = false,
  hoverSound = false,
  wacht = false,
  preloadMargin = "0px",
  originalSrc,
}: {
  src?: string;
  sources?: { src: string; type: string }[];
  poster?: string;
  label: string;
  className?: string;
  suspended?: boolean;
  hoverSound?: boolean;
  // 30 september 2026: zolang wacht aan staat, laadt de film nog niet (in de hero: tot de poster van de OS-film staat).
  wacht?: boolean;
  preloadMargin?: string;
  originalSrc?: string;
}) {
  const { enabled } = useMotion();
  const { ref, visible } = useInView<HTMLSpanElement>();
  const { ref: preloadRef, visible: nearby } = useInView<HTMLSpanElement>(preloadMargin);
  const video = useRef<HTMLVideoElement>(null);
  const shouldPlay = useRef(false);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (nearby && !wacht) setLoaded(true);
  }, [nearby, wacht]);
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const sync = () => {
      shouldPlay.current = enabled && visible && !suspended && !wacht && !document.hidden;
      if (shouldPlay.current) {
        void element
          .play()
          .then(() => {
            if (!shouldPlay.current) element.pause();
          })
          .catch(() => {});
      } else { element.muted = true; element.pause(); }
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => {
      shouldPlay.current = false;
      element.pause();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [enabled, visible, loaded, suspended, wacht]);
  return (
    <span
      ref={element => { ref.current = element; preloadRef.current = element; }}
      className={`h-ambient-video ${className}`}
      role="img"
      data-playing={playing}
      onPointerEnter={(event) => {
        if (!hoverSound || event.pointerType !== "mouse" || !video.current || !enabled || suspended) return;
        video.current.muted = false;
        void video.current.play().catch(() => { if (video.current) { video.current.muted = true; void video.current.play().catch(() => {}); } });
      }}
      onPointerLeave={() => { if (video.current) video.current.muted = true; }}
      aria-label={label}
    >
      {poster && (
        <img src={poster} alt="" width="512" height="512" loading="lazy" />
      )}
      {!poster && (
        <span className="h-video-placeholder" aria-hidden="true">
          <span>{label}</span>
        </span>
      )}
      {loaded && (
        <video
          ref={video}
          src={src}
          poster={poster}
          muted
          playsInline
          loop
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={() => setPlaying(true)}
          onPlaying={() => setPlaying(true)}
          onError={() => setPlaying(false)}
          style={{ opacity: playing ? 1 : 0 }}
        >
          {sources?.map((source) => (
            <source key={source.src} {...source} />
          ))}
        </video>
      )}
      {loaded && playing && originalSrc && <video src={originalSrc} preload="auto" hidden style={{display:"none"}} muted aria-hidden="true" tabIndex={-1} />}
    </span>
  );
}
// 30 september 2026 (Marinus): "WIL ECHT INSTANT LOADING". Milo in de maat waarin hij getoond wordt: 128 px voor de pillen
// van 38 px, 256 px voor de tegels van 90 tot 140 px, zonder maat het origineel van 512 px (scripts/media-licht.py).
export type MiloMaat = 128 | 256;
export function miloPoster(role: string, maat?: MiloMaat) {
  return `/proposal/milo/${role === "ads" ? "ads-magenta" : role}${maat ? `-${maat}` : ""}.webp`;
}
export function miloVideoSources(role: string, safari: boolean, maat?: MiloMaat) {
  const base = `/proposal/milo/${role === "ads" ? "ads-magenta" : role}-alpha${maat ? `-${maat}` : ""}`;
  return safari ? [{src: `${base}.mov`, type: 'video/mp4; codecs="hvc1"'}] : [{src: `${base}.webm`, type: "video/webm"}];
}
export function MiloMotion({ role, name, maat, wacht = false }: { role: string; name: string; maat?: MiloMaat; wacht?: boolean }) {
  const [safari, setSafari] = useState<boolean | null>(null);
  useEffect(() => { setSafari(/^((?!chrome|crios|fxios|edg|android).)*safari/i.test(navigator.userAgent)); }, []);
  return (
    <AmbientVideo
      poster={miloPoster(role, maat)}
      key={safari === null ? "poster" : String(safari)}
      sources={safari === null ? [] : miloVideoSources(role, safari, maat)}
      wacht={wacht}

      label={name}
      className="h-milo-animated"
    />
  );
}

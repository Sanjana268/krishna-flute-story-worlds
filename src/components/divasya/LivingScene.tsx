import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const MotionContext = createContext(false);

/** One motion preference controls film, ambient artwork and pointer depth. */
export function LivingWorld({ children }: { children: React.ReactNode }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);
  const still = paused || reduced;
  return (
    <MotionContext.Provider value={still}>
      <div className={`divasya-app living-world ${still ? "living-world--paused" : ""}`}
        onPointerMove={(event) => {
          if (still || event.pointerType !== "mouse") return;
          const bounds = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty("--scene-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 18}px`);
          event.currentTarget.style.setProperty("--scene-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * 12}px`);
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.setProperty("--scene-x", "0px");
          event.currentTarget.style.setProperty("--scene-y", "0px");
        }}>
        {children}
        <Button className="scene-motion-toggle" variant="outline" type="button" disabled={reduced} aria-pressed={still} onClick={() => setPaused((current) => !current)}>
          {still ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          {reduced ? "Reduced motion" : paused ? "Resume motion" : "Pause motion"}
        </Button>
      </div>
    </MotionContext.Provider>
  );
}

export function SceneBackdrop({ image, video, imageClassName = "" }: { image: string; video?: string; imageClassName?: string }) {
  const paused = useContext(MotionContext);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) element.pause();
    else void element.play().catch(() => undefined);
  }, [paused, video]);
  return (
    <div className="world-backdrop" aria-hidden="true">
      <div className="world-backdrop__depth">
        <img className={`world-backdrop__image ${imageClassName}`} src={image} alt="" width={1440} height={1024} fetchPriority="high" decoding="async" />
        {video && !videoFailed ? <video ref={videoRef} className="world-backdrop__video" src={video} poster={image} muted loop playsInline preload="metadata" onError={() => setVideoFailed(true)} /> : null}
      </div>
      <div className="scene-atmosphere"><span /><span /><span /><span /><span /></div>
    </div>
  );
}

export function TemplePortrait({ image, name, landmark }: { image: string; name: string; landmark: string }) {
  return (
    <figure className="temple-portrait" aria-label={`${landmark} illustrated view`}>
      <img src={image} alt={`Illustrated view of ${landmark} in ${name}`} width={1440} height={1024} decoding="async" />
      <span className="temple-portrait__light" aria-hidden="true" />
      <span className="temple-portrait__orbit" aria-hidden="true" />
      <figcaption><span>LOOK CLOSER · ILLUSTRATED WORLD</span><strong>{landmark}</strong></figcaption>
    </figure>
  );
}
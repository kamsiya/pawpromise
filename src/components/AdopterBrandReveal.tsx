import { useEffect, useState } from "react";
import { filmNucleusHeroVideo } from "../data/filmVideos";
import { FilmVideoLayer } from "./FilmVideoLayer";

const BRAND_TEXT = "Paw Promise";
const TYPE_BASE_MS = 88;
const HOLD_MS = 720;
const EXPAND_MS = 4200;

type Phase = "typing" | "hold" | "expanding" | "done";

type AdopterBrandRevealProps = {
  onComplete: () => void;
};

export function AdopterBrandReveal({ onComplete }: AdopterBrandRevealProps) {
  const [phase, setPhase] = useState<Phase>("typing");
  const [charIndex, setCharIndex] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);

  const typingDone = charIndex >= BRAND_TEXT.length;
  const displayed = BRAND_TEXT.slice(0, charIndex);

  useEffect(() => {
    const timer = window.setInterval(() => setCursorVisible((value) => !value), 520);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (phase !== "typing") return;
    if (typingDone) {
      const timer = window.setTimeout(() => setPhase("hold"), 360);
      return () => window.clearTimeout(timer);
    }

    const jitter = Math.floor(Math.random() * 36);
    const timer = window.setTimeout(() => setCharIndex((value) => value + 1), TYPE_BASE_MS + jitter);
    return () => window.clearTimeout(timer);
  }, [phase, charIndex, typingDone]);

  useEffect(() => {
    if (phase !== "hold") return;
    const timer = window.setTimeout(() => setPhase("expanding"), HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "expanding") return;
    const timer = window.setTimeout(() => {
      setPhase("done");
      onComplete();
    }, EXPAND_MS);
    return () => window.clearTimeout(timer);
  }, [phase, onComplete]);

  return (
    <section className={`paw-reveal paw-reveal--${phase}`} aria-live="polite">
      <div className="paw-reveal-stage">
        <div className={`paw-reveal-type${typingDone ? " is-complete" : ""}`}>
          <h1 className="paw-reveal-wordmark">
            <span className="paw-reveal-spark paw-reveal-spark--left" aria-hidden="true">
              ✦
            </span>
            <span className="paw-reveal-wordmark-text">{displayed}</span>
            {phase === "typing" && !typingDone && (
              <span className={`paw-reveal-cursor${cursorVisible ? " is-visible" : ""}`} aria-hidden="true">
                |
              </span>
            )}
            <span className="paw-reveal-spark paw-reveal-spark--right" aria-hidden="true">
              ✦
            </span>
          </h1>
        </div>

        <div
          className="paw-reveal-portal"
          style={{ backgroundImage: `url(${filmNucleusHeroVideo.poster})` }}
          aria-hidden={phase === "typing" || phase === "hold"}
        >
          <FilmVideoLayer
            videos={[filmNucleusHeroVideo]}
            className="film-video-layer--paw-reveal film-video-layer--continuous"
          />
          <div className="paw-reveal-portal-vignette" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

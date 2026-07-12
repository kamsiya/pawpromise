import { useEffect, useState } from "react";
import { ui } from "../i18n";
import { getRegisteredDisplayName } from "../lib/registration";
import type { AdopterProfile, Locale, MatchResult } from "../types";

const ADOPTER_IMAGE =
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80";

type Phase = "drift" | "unite" | "hold";

type MatchRevealScreenProps = {
  locale: Locale;
  profile: AdopterProfile;
  topMatch: MatchResult;
  onComplete: () => void;
};

export function MatchRevealScreen({ locale, profile, topMatch, onComplete }: MatchRevealScreenProps) {
  const copy = ui[locale];
  const [phase, setPhase] = useState<Phase>("drift");
  const adopterName = getRegisteredDisplayName(locale) ?? copy.matchRevealYou;

  useEffect(() => {
    const uniteTimer = window.setTimeout(() => setPhase("unite"), 520);
    const holdTimer = window.setTimeout(() => setPhase("hold"), 3200);
    const doneTimer = window.setTimeout(() => onComplete(), 4600);
    return () => {
      window.clearTimeout(uniteTimer);
      window.clearTimeout(holdTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <section className={`match-reveal match-reveal--${phase}`} aria-live="polite">
      <div className="match-reveal-stage">
        <p className="match-reveal-eyebrow">{copy.matchRevealEyebrow}</p>

        <div className="match-reveal-frame">
          <div className="match-reveal-cluster">
            <figure className="match-reveal-piece match-reveal-piece--adopter">
              <img src={ADOPTER_IMAGE} alt="" />
              <figcaption>{adopterName}</figcaption>
            </figure>

            <figure className="match-reveal-piece match-reveal-piece--pet">
              <img src={topMatch.pet.image} alt="" />
              <figcaption>{topMatch.pet.name}</figcaption>
            </figure>

            <div className="match-reveal-bridge" aria-hidden="true" />
            <div className="match-reveal-spark" aria-hidden="true" />
          </div>
        </div>

        <div className="match-reveal-caption">
          <p className="match-reveal-date">{copy.matchRevealDate}</p>
          <h1>{copy.matchRevealTitle}</h1>
          <p>{profile.bestFit}</p>
        </div>
      </div>
    </section>
  );
}

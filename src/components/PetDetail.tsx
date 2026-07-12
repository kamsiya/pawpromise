import { useEffect, useState } from "react";
import {
  ageLabel,
  energyLabel,
  idealHomeLabel,
  medicalNoteLabel,
  sizeLabel,
  speciesLabel,
  ui,
} from "../i18n";
import { fetchAiExplanation } from "../lib/aiExplanation";
import type { AdopterProfile, Locale, MatchResult } from "../types";
import { LanguageToggle } from "./LanguageToggle";

type PetDetailProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  profile: AdopterProfile;
  match: MatchResult;
  onBack: () => void;
  onRestart: () => void;
};

export function PetDetail({ locale, onLocaleChange, profile, match, onBack, onRestart }: PetDetailProps) {
  const { pet } = match;
  const copy = ui[locale];
  const fallbackImage =
    "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1200&q=80";

  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setAiLoading(true);
    setAiSummary(null);

    fetchAiExplanation(locale, profile, match).then((result) => {
      if (cancelled) return;
      setAiLoading(false);
      if (result.available && result.summary) {
        setAiSummary(result.summary);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [locale, profile, match]);

  return (
    <section className="detail-screen">
      <div className="topbar">
        <button className="ghost-button" type="button" onClick={onBack}>
          {copy.backToMatches}
        </button>
        <span>{copy.matchReview}</span>
        <button className="ghost-button" type="button" onClick={onRestart}>
          {copy.restart}
        </button>
        <LanguageToggle locale={locale} onChange={onLocaleChange} />
      </div>

      <div className="detail-hero">
        <img
          src={pet.image}
          alt={`${pet.name}, ${speciesLabel(pet.species, locale)} ${copy.availableAlt}`}
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
        />
        <div className="detail-copy">
          <p className="eyebrow">
            {speciesLabel(pet.species, locale)} {copy.match}
          </p>
          <h1>{pet.name}</h1>
          <p className="hero-line">
            {match.score} {copy.matchIndex} · {copy.strongFit}
          </p>
          <p>
            {ageLabel(pet, locale)} · {sizeLabel(pet.size, locale)} ·{" "}
            {locale === "zh" ? `${energyLabel(pet.energyLevel, locale)}型` : `${energyLabel(pet.energyLevel, locale)} ${copy.energyWord}`}.{" "}
            {medicalNoteLabel(pet, locale)}
          </p>
          <div className="tag-row">
            {pet.idealHome.map((item) => (
              <span key={item}>{idealHomeLabel(item, locale)}</span>
            ))}
          </div>
        </div>
      </div>

      {aiLoading && (
        <section className="ai-insight-section">
          <p className="eyebrow">{copy.aiInsight}</p>
          <p className="ai-loading">{copy.aiLoading}</p>
        </section>
      )}

      {!aiLoading && aiSummary && (
        <section className="ai-insight-section">
          <p className="eyebrow">{copy.aiInsight}</p>
          <p className="ai-summary">{aiSummary}</p>
        </section>
      )}

      <div className="detail-grid">
        <section className="detail-section">
          <h2>{copy.whyWorks}</h2>
          <ul>
            {match.reasons.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
        </section>

        <section className="detail-section caution-section">
          <h2>{copy.beforePromise}</h2>
          {match.cautions.length > 0 ? (
            <ul>
              {match.cautions.map((caution) => (
                <li key={caution}>{caution}</li>
              ))}
            </ul>
          ) : (
            <p>{copy.noMajorFlags}</p>
          )}
        </section>

        <section className="detail-section checklist-section">
          <h2>{copy.prepChecklist}</h2>
          <ul>
            {match.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}

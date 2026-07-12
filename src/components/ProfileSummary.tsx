import { careNeedLabel, energyLabel, ui } from "../i18n";
import { adoptionReadinessLabel } from "../lib/explanation";
import type { AdopterProfile, Locale, MatchResult } from "../types";

type ProfileSummaryProps = {
  profile: AdopterProfile;
  locale: Locale;
  topMatch?: MatchResult;
};

export function ProfileSummary({ profile, locale, topMatch }: ProfileSummaryProps) {
  const copy = ui[locale];

  return (
    <section className="profile-band profile-band--brand">
      <div className="profile-band-main">
        <p className="profile-band-eyebrow">{copy.adopterProfile}</p>
        <h2>{profile.bestFit}</h2>
        <p className="profile-band-summary">
          {adoptionReadinessLabel(profile.readinessScore, locale)}. {copy.recommendedPace}:{" "}
          <strong>{energyLabel(profile.recommendedEnergy, locale)}</strong>. {copy.careCapacity}:{" "}
          <strong>{careNeedLabel(profile.careCapacity, locale)}</strong>.
        </p>

        {topMatch && (
          <div className="profile-match-chip">
            <img src={topMatch.pet.image} alt="" />
            <div>
              <span>{copy.matchIndexWithPet}</span>
              <strong>{topMatch.pet.name}</strong>
            </div>
          </div>
        )}
      </div>

      <div className="score-pair" aria-label={`${copy.readiness} ${profile.readinessScore}`}>
        <div
          className="score-meter score-meter--readiness"
          style={{ ["--score" as string]: String(profile.readinessScore) }}
        >
          <div className="score-meter-core">
            <strong>{profile.readinessScore}</strong>
            <span>{copy.readiness}</span>
          </div>
        </div>
      </div>

      <div className="profile-lists">
        <div className="profile-list-panel">
          <h3>{copy.strengths}</h3>
          <ul>
            {profile.strengths.slice(0, 3).map((strength) => (
              <li key={strength}>{strength}</li>
            ))}
          </ul>
        </div>
        <div className="profile-list-panel profile-list-panel--watch">
          <h3>{copy.watchouts}</h3>
          <ul>
            {profile.riskFlags.slice(0, 3).map((risk) => (
              <li key={risk}>{risk}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

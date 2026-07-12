import { ageLabel, energyLabel, speciesLabel, traitLabel, ui } from "../i18n";
import type { Locale } from "../types";
import type { MatchResult } from "../types";

type PetCardProps = {
  locale: Locale;
  match: MatchResult;
  onSelect: () => void;
};

export function PetCard({ locale, match, onSelect }: PetCardProps) {
  const { pet } = match;
  const copy = ui[locale];
  const fallbackImage =
    "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=900&q=80";

  return (
    <article className="pet-card">
      <img
        src={pet.image}
        alt={`${pet.name}, ${speciesLabel(pet.species, locale)} ${copy.availableAlt}`}
        onError={(event) => {
          event.currentTarget.src = fallbackImage;
        }}
      />
      <div className="pet-card-body">
        <div className="pet-title-row">
          <div>
            <h3>{pet.name}</h3>
            <p>
              {ageLabel(pet, locale)} {speciesLabel(pet.species, locale)} · {energyLabel(pet.energyLevel, locale)}
            </p>
          </div>
          <div className="score-badge">
            <strong>{match.score}</strong>
            <span>{copy.matchIndex}</span>
          </div>
        </div>
        <div className="tag-row">
          {pet.temperament.slice(0, 3).map((trait) => (
            <span key={trait}>{traitLabel(trait, locale)}</span>
          ))}
        </div>
        <ul className="reason-list">
          {match.reasons.slice(0, 2).map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
        <button className="card-button" type="button" onClick={onSelect}>
          {copy.reviewFit}
        </button>
      </div>
    </article>
  );
}

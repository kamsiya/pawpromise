import { ui } from "../i18n";
import type { Locale } from "../types";
import type { MatchResult } from "../types";
import { PetCard } from "./PetCard";

type MatchResultsProps = {
  locale: Locale;
  matches: MatchResult[];
  onSelect: (match: MatchResult) => void;
};

export function MatchResults({ locale, matches, onSelect }: MatchResultsProps) {
  const copy = ui[locale];

  return (
    <section className="matches-section">
      <div className="section-heading">
        <p className="eyebrow">{copy.topMatches}</p>
        <h2>{copy.petsWorth}</h2>
        <p>{copy.scoreExplainer}</p>
      </div>
      <div className="pet-grid">
        {matches.map((match) => (
          <PetCard key={match.pet.id} locale={locale} match={match} onSelect={() => onSelect(match)} />
        ))}
      </div>
    </section>
  );
}

import type { AdopterProfile, Locale, MatchResult } from "../types";

export type AiExplanation = {
  available: boolean;
  summary?: string;
};

export async function fetchAiExplanation(
  locale: Locale,
  profile: AdopterProfile,
  match: MatchResult,
): Promise<AiExplanation> {
  try {
    const response = await fetch("/api/explain", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        locale,
        petName: match.pet.name,
        species: match.pet.species,
        score: match.score,
        reasons: match.reasons,
        cautions: match.cautions,
        profileSummary: {
          bestFit: profile.bestFit,
          readinessScore: profile.readinessScore,
          riskFlags: profile.riskFlags,
        },
      }),
    });

    if (!response.ok) return { available: false };
    return (await response.json()) as AiExplanation;
  } catch {
    return { available: false };
  }
}

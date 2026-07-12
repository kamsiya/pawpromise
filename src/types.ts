export type Species = "cat" | "dog";
export type SpeciesPreference = Species | "either";
export type EnergyLevel = "calm" | "moderate" | "active";
export type CareNeed = "low" | "medium" | "high";
export type Tolerance = "low" | "medium" | "high";
export type Locale = "en" | "zh";
export type LocalizedText = Record<Locale, string>;

export type AdopterAnswers = {
  livingSpace: "apartment" | "house" | "shared";
  careTime: "under_1" | "one_to_two" | "two_plus";
  experience: "first_time" | "some" | "experienced";
  household: "alone" | "family" | "children" | "other_pets";
  budget: "low" | "medium" | "high";
  allergies: "none" | "mild" | "strong";
  energyPreference: EnergyLevel;
  noiseTolerance: Tolerance;
  groomingTolerance: Tolerance;
  speciesPreference: SpeciesPreference;
};

export type QuestionOption = {
  value: string;
  label: LocalizedText;
  description: LocalizedText;
};

export type Question = {
  key: keyof AdopterAnswers;
  eyebrow: LocalizedText;
  title: LocalizedText;
  help: LocalizedText;
  options: QuestionOption[];
};

export type Pet = {
  id: string;
  name: string;
  species: Species;
  age: string;
  ageGroup: "young" | "adult" | "senior";
  size: "small" | "medium" | "large";
  energyLevel: EnergyLevel;
  temperament: string[];
  groomingNeed: CareNeed;
  noiseLevel: Tolerance;
  careTimePerDay: CareNeed;
  experienceNeeded: "first_time_ok" | "some_experience" | "experienced";
  monthlyCost: CareNeed;
  goodWithChildren: boolean;
  goodWithOtherPets: boolean;
  medicalNotes: string;
  idealHome: string[];
  image: string;
};

export type AdopterProfile = {
  bestFit: string;
  recommendedEnergy: EnergyLevel;
  careCapacity: CareNeed;
  readinessScore: number;
  riskFlags: string[];
  strengths: string[];
};

export type MatchResult = {
  pet: Pet;
  score: number;
  fitScore: number;
  reasons: string[];
  cautions: string[];
  checklist: string[];
};

export type ProviderListingStatus = "submitted" | "reviewing" | "matched";
export type ProviderType = "shelter" | "individual";

export type ProviderListing = {
  id: string;
  providerType: ProviderType;
  name: string;
  species: Species;
  age: string;
  energyLevel: EnergyLevel;
  careTimePerDay: CareNeed;
  groomingNeed: CareNeed;
  goodWithChildren: boolean;
  goodWithOtherPets: boolean;
  medicalNotes: string;
  imageUrl: string;
  status: ProviderListingStatus;
  viewCount: number;
  interestCount: number;
  createdAt: string;
};

export type ProviderListingDraft = Omit<
  ProviderListing,
  "id" | "status" | "viewCount" | "interestCount" | "createdAt"
>;

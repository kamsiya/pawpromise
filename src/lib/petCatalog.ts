import { pets } from "../data/pets";
import type { Pet, ProviderListing } from "../types";
import { loadProviderListings } from "./providerListings";

function parseAgeGroup(age: string): Pet["ageGroup"] {
  const lower = age.toLowerCase();
  if (/month|mo\b|幼|puppy|kitten/.test(lower)) return "young";
  const yearMatch = lower.match(/(\d+)\s*year/);
  if (yearMatch) {
    const years = Number(yearMatch[1]);
    if (years >= 7) return "senior";
    if (years < 2) return "young";
    return "adult";
  }
  if (/senior|老/.test(lower)) return "senior";
  return "adult";
}

function inferSize(listing: ProviderListing): Pet["size"] {
  if (listing.species === "cat") return "small";
  if (listing.energyLevel === "active") return "large";
  if (listing.energyLevel === "calm") return "small";
  return "medium";
}

function inferNoiseLevel(energy: Pet["energyLevel"]): Pet["noiseLevel"] {
  if (energy === "active") return "high";
  if (energy === "calm") return "low";
  return "medium";
}

function inferExperience(listing: ProviderListing): Pet["experienceNeeded"] {
  if (listing.energyLevel === "active" && listing.careTimePerDay === "high") return "experienced";
  if (listing.energyLevel === "active" || listing.careTimePerDay === "high") return "some_experience";
  return "first_time_ok";
}

function inferMonthlyCost(careTime: Pet["careTimePerDay"]): Pet["monthlyCost"] {
  if (careTime === "high") return "high";
  if (careTime === "medium") return "medium";
  return "low";
}

export function providerListingToPet(listing: ProviderListing): Pet {
  const ageGroup = parseAgeGroup(listing.age);
  const energyLevel = listing.energyLevel;

  return {
    id: listing.id,
    name: listing.name,
    species: listing.species,
    age: listing.age,
    ageGroup,
    size: inferSize(listing),
    energyLevel,
    temperament: listing.providerType === "shelter" ? ["resilient", "adaptable"] : ["affectionate", "home-ready"],
    groomingNeed: listing.groomingNeed,
    noiseLevel: inferNoiseLevel(energyLevel),
    careTimePerDay: listing.careTimePerDay,
    experienceNeeded: inferExperience(listing),
    monthlyCost: inferMonthlyCost(listing.careTimePerDay),
    goodWithChildren: listing.goodWithChildren,
    goodWithOtherPets: listing.goodWithOtherPets,
    medicalNotes: listing.medicalNotes,
    idealHome:
      listing.providerType === "shelter"
        ? ["Shelter-verified health", "Post-adoption support available"]
        : ["Direct foster handoff", "Owner transition notes included"],
    image: listing.imageUrl,
  };
}

/** Static catalog plus provider-submitted listings (deduped by id). */
export function getMatchablePets(): Pet[] {
  const staticIds = new Set(pets.map((pet) => pet.id));
  const fromProviders = loadProviderListings()
    .filter((listing) => listing.status !== "matched")
    .map(providerListingToPet)
    .filter((pet) => !staticIds.has(pet.id));

  return [...pets, ...fromProviders];
}

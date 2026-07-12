import { useState } from "react";
import { getPetBrowseProfile } from "../data/petBrowse";
import { pets } from "../data/pets";
import {
  ageLabel,
  energyLabel,
  sizeLabel,
  speciesLabel,
  ui,
} from "../i18n";
import type { Locale } from "../types";
import { LanguageToggle } from "./LanguageToggle";

type PetProfileScreenProps = {
  locale: Locale;
  petId: string;
  onLocaleChange: (locale: Locale) => void;
  onBack: () => void;
  onStart: () => void;
};

export function PetProfileScreen({
  locale,
  petId,
  onLocaleChange,
  onBack,
  onStart,
}: PetProfileScreenProps) {
  const copy = ui[locale];
  const pet = pets.find((item) => item.id === petId);
  const profile = getPetBrowseProfile(petId);
  const [imageSrc, setImageSrc] = useState(pet?.image ?? "");

  if (!pet || !profile) {
    return null;
  }

  const facts = [
    { label: copy.profileFactAge, value: ageLabel(pet, locale) },
    { label: copy.profileFactCity, value: profile.city[locale] },
    { label: copy.profileFactBreed, value: profile.breed[locale] },
    { label: copy.profileFactSpecies, value: speciesLabel(pet.species, locale) },
    { label: copy.profileFactSize, value: sizeLabel(pet.size, locale) },
    { label: copy.profileFactEnergy, value: energyLabel(pet.energyLevel, locale) },
  ];

  return (
    <section className="pet-profile-screen" aria-label={pet.name}>
      <header className="pet-profile-nav">
        <button type="button" onClick={onBack}>
          {copy.back}
        </button>
        <span>{copy.profileEyebrow}</span>
        <LanguageToggle locale={locale} onChange={onLocaleChange} />
      </header>

      <div className="pet-profile-layout">
        <figure className="pet-profile-portrait">
          <img
            src={imageSrc || pet.image}
            alt={pet.name}
            onError={() => setImageSrc(pet.image)}
          />
        </figure>

        <div className="pet-profile-copy">
          <p className="pet-profile-eyebrow">{copy.profileEyebrow}</p>
          <h1>{pet.name}</h1>
          <p className="pet-profile-lede">
            {locale === "zh"
              ? `${profile.city.zh} · ${profile.breed.zh} · ${ageLabel(pet, locale)}`
              : `${profile.city.en} · ${profile.breed.en} · ${ageLabel(pet, locale)}`}
          </p>

          <dl className="pet-profile-facts">
            {facts.map((fact) => (
              <div className="pet-profile-fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="pet-profile-tags" aria-label={copy.profileTemperament}>
            {pet.temperament.map((trait) => (
              <span key={trait}>{trait}</span>
            ))}
          </div>

          <p className="pet-profile-note">{pet.medicalNotes}</p>

          <button className="pet-profile-cta" type="button" onClick={onStart}>
            {copy.storyMatchCta}
          </button>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { ui } from "../i18n";
import type { CareNeed, EnergyLevel, Locale, ProviderListingDraft, ProviderType, Species } from "../types";

type ProviderPetFormProps = {
  locale: Locale;
  open: boolean;
  providerType: ProviderType;
  onClose: () => void;
  onSubmit: (draft: ProviderListingDraft) => void;
};

const defaultImages: Record<Species, string> = {
  cat: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=900&q=80",
  dog: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=80",
};

export function ProviderPetForm({ locale, open, providerType, onClose, onSubmit }: ProviderPetFormProps) {
  const copy = ui[locale];
  const [species, setSpecies] = useState<Species>("dog");

  if (!open) return null;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const nextSpecies = (data.get("species") as Species) ?? "dog";
    const imageUrl = String(data.get("imageUrl") ?? "").trim() || defaultImages[nextSpecies];

    onSubmit({
      providerType,
      name: String(data.get("name") ?? "").trim(),
      species: nextSpecies,
      age: String(data.get("age") ?? "").trim(),
      energyLevel: data.get("energyLevel") as EnergyLevel,
      careTimePerDay: data.get("careTimePerDay") as CareNeed,
      groomingNeed: data.get("groomingNeed") as CareNeed,
      goodWithChildren: data.get("goodWithChildren") === "on",
      goodWithOtherPets: data.get("goodWithOtherPets") === "on",
      medicalNotes: String(data.get("medicalNotes") ?? "").trim(),
      imageUrl,
    });
    onClose();
  }

  return (
    <div className="join-modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="join-modal provider-pet-form"
        role="dialog"
        aria-modal="true"
        aria-labelledby="provider-pet-form-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="join-modal-close" type="button" onClick={onClose} aria-label={copy.joinModalClose}>
          ×
        </button>

        <h2 id="provider-pet-form-title">{copy.providerFormTitle}</h2>
        <p className="join-modal-subtitle">{copy.providerFormSubtitle}</p>

        <form className="join-modal-form provider-pet-form-grid" onSubmit={handleSubmit}>
          <label>
            <span>{copy.providerFormName}</span>
            <input name="name" type="text" required />
          </label>

          <label>
            <span>{copy.providerFormSpecies}</span>
            <select
              name="species"
              value={species}
              onChange={(event) => setSpecies(event.target.value as Species)}
            >
              <option value="dog">{copy.providerFormDog}</option>
              <option value="cat">{copy.providerFormCat}</option>
            </select>
          </label>

          <label>
            <span>{copy.providerFormAge}</span>
            <input name="age" type="text" placeholder={copy.providerFormAgePlaceholder} required />
          </label>

          <label>
            <span>{copy.providerFormEnergy}</span>
            <select name="energyLevel" defaultValue="moderate">
              <option value="calm">{copy.providerFormEnergyCalm}</option>
              <option value="moderate">{copy.providerFormEnergyModerate}</option>
              <option value="active">{copy.providerFormEnergyActive}</option>
            </select>
          </label>

          <label>
            <span>{copy.providerFormCareTime}</span>
            <select name="careTimePerDay" defaultValue="medium">
              <option value="low">{copy.providerFormCareLow}</option>
              <option value="medium">{copy.providerFormCareMedium}</option>
              <option value="high">{copy.providerFormCareHigh}</option>
            </select>
          </label>

          <label>
            <span>{copy.providerFormGrooming}</span>
            <select name="groomingNeed" defaultValue="medium">
              <option value="low">{copy.providerFormCareLow}</option>
              <option value="medium">{copy.providerFormCareMedium}</option>
              <option value="high">{copy.providerFormCareHigh}</option>
            </select>
          </label>

          <label>
            <span>{copy.providerFormPhoto}</span>
            <input name="imageUrl" type="url" placeholder={copy.providerFormPhotoPlaceholder} />
          </label>

          <label className="provider-pet-form-check">
            <input name="goodWithChildren" type="checkbox" />
            <span>{copy.providerFormGoodWithChildren}</span>
          </label>

          <label className="provider-pet-form-check">
            <input name="goodWithOtherPets" type="checkbox" />
            <span>{copy.providerFormGoodWithOtherPets}</span>
          </label>

          <label className="provider-pet-form-wide">
            <span>{copy.providerFormMedical}</span>
            <textarea name="medicalNotes" rows={3} placeholder={copy.providerFormMedicalPlaceholder} />
          </label>

          <button className="join-modal-submit provider-pet-form-wide" type="submit">
            {copy.providerFormSubmit}
          </button>
        </form>
      </div>
    </div>
  );
}

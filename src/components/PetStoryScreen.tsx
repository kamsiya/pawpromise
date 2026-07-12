import { useEffect, useState } from "react";
import { getPetBrowseProfile } from "../data/petBrowse";
import { getPetStory } from "../data/petStories";
import { pets } from "../data/pets";
import { ui } from "../i18n";
import type { Locale } from "../types";
import { LanguageToggle } from "./LanguageToggle";

type PetStoryScreenProps = {
  locale: Locale;
  petId: string;
  onLocaleChange: (locale: Locale) => void;
  onBack: () => void;
  onStart: () => void;
  onDemo: () => void;
};

export function PetStoryScreen({
  locale,
  petId,
  onLocaleChange,
  onBack,
  onStart,
  onDemo,
}: PetStoryScreenProps) {
  const copy = ui[locale];
  const pet = pets.find((item) => item.id === petId);
  const story = getPetStory(petId);
  const profile = getPetBrowseProfile(petId);
  const photos = profile?.photos?.length
    ? profile.photos
    : [pet?.image, story?.storyImage].filter(Boolean) as string[];
  const [phase, setPhase] = useState<"intro" | "content">("intro");
  const [activePhoto, setActivePhoto] = useState(0);
  const [broken, setBroken] = useState<Record<number, string>>({});

  useEffect(() => {
    setPhase("intro");
    setActivePhoto(0);
    setBroken({});
  }, [petId]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setPhase("content");
      return;
    }

    const timer = window.setTimeout(() => setPhase("content"), 1800);
    return () => window.clearTimeout(timer);
  }, [petId]);

  if (!pet) {
    return null;
  }

  const currentSrc = broken[activePhoto] ?? photos[activePhoto] ?? pet.image;
  const location = profile?.city[locale] ?? story?.location[locale] ?? "";

  return (
    <section className={`pet-story-screen ${phase === "content" ? "is-ready" : "is-intro"}`}>
      <div className="story-intro" aria-hidden={phase === "content"}>
        <p className="story-intro-line">{pet.name}</p>
        <p className="story-intro-subline">{copy.galleryIntroSubline}</p>
      </div>

      <div className="story-content">
        <header className="story-nav" aria-label="PawPromise story navigation">
          <nav>
            <button type="button" onClick={onBack}>
              {copy.back}
            </button>
            <button type="button" onClick={onStart}>
              {copy.navAbout}
            </button>
            <button type="button" onClick={onDemo}>
              {copy.navVentures}
            </button>
          </nav>
          <div className="story-nav-right">
            <LanguageToggle locale={locale} onChange={onLocaleChange} />
          </div>
        </header>

        <div className="story-stage story-stage--gallery">
          <figure className="story-frame story-frame--gallery">
            <img
              src={currentSrc}
              alt={
                locale === "zh"
                  ? `${pet.name} 的照片 ${activePhoto + 1}`
                  : `${pet.name} photo ${activePhoto + 1}`
              }
              onError={() => {
                if (currentSrc !== pet.image) {
                  setBroken((prev) => ({ ...prev, [activePhoto]: pet.image }));
                }
              }}
            />
            <figcaption className="story-overlay">
              <p className="story-meta">
                {location ? `${location} · ` : ""}
                {pet.name.toUpperCase()}
              </p>
              <h1>{pet.name}</h1>
              <p className="story-caption">
                {story?.caption[locale] ?? copy.galleryFallbackCaption}
              </p>
            </figcaption>
          </figure>

          <div className="story-gallery-thumbs" role="list" aria-label={copy.galleryThumbsLabel}>
            {photos.map((photo, index) => (
              <button
                className={`story-gallery-thumb${index === activePhoto ? " is-active" : ""}`}
                type="button"
                key={`${pet.id}-${photo}-${index}`}
                role="listitem"
                aria-label={
                  locale === "zh"
                    ? `查看照片 ${index + 1}`
                    : `View photo ${index + 1}`
                }
                aria-current={index === activePhoto}
                onClick={() => setActivePhoto(index)}
              >
                <img src={broken[index] ?? photo} alt="" aria-hidden="true" />
              </button>
            ))}
          </div>

          <button className="story-cta" type="button" onClick={onStart}>
            {copy.storyMatchCta}
          </button>
        </div>

        <footer className="story-footer">
          <span>PawPromise</span>
          <span>{copy.galleryFooterLabel}</span>
        </footer>
      </div>
    </section>
  );
}

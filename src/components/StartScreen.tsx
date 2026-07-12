import { useRef, type RefObject } from "react";
import { filmReelVideos, filmSecondReelImage } from "../data/filmVideos";
import { ui } from "../i18n";
import { pets } from "../data/pets";
import type { Locale } from "../types";
import { FilmImageLayer } from "./FilmImageLayer";
import { FilmVideoLayer } from "./FilmVideoLayer";
import { FooterDoodle } from "./FooterDoodle";
import { PetNameCloud } from "./PetNameCloud";
import { PetVideoHero } from "./PetVideoHero";
import { StartGate } from "./StartGate";

type StartScreenProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onAdopter: () => void;
  onProvider: () => void;
  onDemo: () => void;
  onSelectPetPhotos: (petId: string) => void;
  onSelectPetProfile: (petId: string) => void;
};

const reelMeta = [
  { labelKey: "reelTwoLabel" as const, titleKey: "reelTwoTitle" as const },
  { labelKey: "reelThreeLabel" as const, titleKey: "reelThreeTitle" as const },
];

export function StartScreen({
  locale,
  onLocaleChange,
  onAdopter,
  onProvider,
  onDemo,
  onSelectPetPhotos,
  onSelectPetProfile,
}: StartScreenProps) {
  const copy = ui[locale];
  const startGateRef = useRef<HTMLElement>(null);
  const filmsRef = useRef<HTMLElement>(null);
  const storiesRef = useRef<HTMLElement>(null);

  function scrollToRef(target: RefObject<HTMLElement | null>) {
    target.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const gridItems = pets.map((pet, index) => ({
    id: pet.id,
    image: pet.image,
    label: `${pet.name.toUpperCase()}_${pet.species.toUpperCase()}_${String(index + 1).padStart(2, "0")}`,
    alt:
      locale === "zh"
        ? `查看 ${pet.name} 的${copy.profileGridAlt}`
        : `View ${pet.name} ${copy.profileGridAlt}`,
  }));

  return (
    <div className="start-experience">
      <StartGate
        ref={startGateRef}
        locale={locale}
        onLocaleChange={onLocaleChange}
        onAdopter={onAdopter}
        onProvider={onProvider}
      />

      <PetVideoHero
        locale={locale}
        onLocaleChange={onLocaleChange}
        onGetStarted={onAdopter}
        onDemo={onDemo}
        onContact={onProvider}
        onScrollAbout={() => scrollToRef(startGateRef)}
        onScrollMatch={() => scrollToRef(storiesRef)}
        onScrollFilms={() => scrollToRef(filmsRef)}
        onScrollStories={() => scrollToRef(storiesRef)}
        onScrollFaq={() => scrollToRef(startGateRef)}
      />

      {filmReelVideos.slice(1).map((video, index) => {
        const meta = reelMeta[index];
        const title = copy[meta.titleKey];
        const isImageReel = index === 0;
        return (
          <section
            className="barkas-film-reel barkas-film-reel-visual-only"
            key={meta.titleKey}
            aria-label={title}
            ref={index === 0 ? filmsRef : undefined}
            style={isImageReel ? undefined : { backgroundImage: `url(${video.poster})` }}
          >
            {isImageReel ? (
              <FilmImageLayer
                src={filmSecondReelImage.src}
                alt={locale === "zh" ? "猫咪特写" : "Cat portrait"}
                className="film-image-layer--reel"
              />
            ) : (
              <FilmVideoLayer videos={[video]} className="film-video-layer--continuous" />
            )}
            <span className="barkas-film-reel-index">{String(index + 2).padStart(2, "0")}</span>
          </section>
        );
      })}

      <PetNameCloud label={copy.petNameCloudLabel} onSelectPet={onSelectPetPhotos} />

      <section className="project-grid-section" ref={storiesRef}>
        <p className="project-grid-label">{copy.projectGridLabel}</p>
        <div className="project-grid" aria-label={copy.projectGridLabel}>
          {gridItems.map((item, index) => (
            <button
              className="project-tile"
              type="button"
              key={item.id}
              onClick={() => onSelectPetProfile(item.id)}
              aria-label={item.alt}
            >
              <img src={item.image} alt="" aria-hidden="true" />
              <span>{item.label}</span>
              <small>{String(index + 1).padStart(2, "0")}</small>
            </button>
          ))}
        </div>
      </section>

      <footer className="promise-footer">
        <div className="promise-footer-nav" aria-label="PawPromise footer navigation">
          <nav>
            <button type="button" onClick={onAdopter}>
              {copy.navAbout}
            </button>
            <button type="button" onClick={onAdopter}>
              {copy.navWork}
            </button>
            <button type="button" onClick={onDemo}>
              {copy.navVentures}
            </button>
          </nav>
          <button type="button" onClick={onProvider}>
            {copy.navContact}
          </button>
        </div>

        <div className="promise-footer-info">
          <div className="promise-newsletter">
            <p>{copy.footerNewsletter}</p>
            <a href="mailto:updates@pawpromise.app">{copy.footerSubscribe}</a>
          </div>
          <div>
            <h3>{copy.footerWorkTitle}</h3>
            <p>{copy.footerWorkBody}</p>
            <a href="mailto:shelters@pawpromise.app">{copy.footerWorkEmail}</a>
          </div>
          <div>
            <h3>{copy.footerApplicationsTitle}</h3>
            <p>{copy.footerApplicationsBody}</p>
            <button type="button" onClick={onDemo}>
              {copy.footerApplicationsLink}
            </button>
          </div>
        </div>

        <div className="promise-line-stage" aria-hidden="true">
          <FooterDoodle />
        </div>

        <div className="promise-footer-bottom">
          <span>{copy.footerCities}</span>
          <div className="promise-footer-brand">
            <h2>PawPromise</h2>
            <p>{copy.footerTagline}</p>
          </div>
          <span>{copy.footerSocial}</span>
        </div>
      </footer>
    </div>
  );
}

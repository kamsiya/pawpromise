import { filmNucleusHeroVideo } from "../data/filmVideos";
import { ui } from "../i18n";
import type { Locale } from "../types";
import { FilmVideoLayer } from "./FilmVideoLayer";
import { LanguageToggle } from "./LanguageToggle";

type PetVideoHeroProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onGetStarted: () => void;
  onDemo: () => void;
  onContact: () => void;
  onScrollAbout: () => void;
  onScrollMatch: () => void;
  onScrollFilms: () => void;
  onScrollStories: () => void;
  onScrollFaq: () => void;
};

export function PetVideoHero({
  locale,
  onLocaleChange,
  onGetStarted,
  onDemo,
  onContact,
  onScrollAbout,
  onScrollMatch,
  onScrollFilms,
  onScrollStories,
  onScrollFaq,
}: PetVideoHeroProps) {
  const copy = ui[locale];

  return (
    <section
      className="nucleus-hero"
      style={{ backgroundImage: `url(${filmNucleusHeroVideo.poster})` }}
      aria-label={copy.getStartedHeadline}
    >
      <FilmVideoLayer videos={[filmNucleusHeroVideo]} className="film-video-layer--nucleus film-video-layer--continuous" />

      <header className="nucleus-hero-nav" aria-label="PawPromise navigation">
        <div className="nucleus-hero-brand-mark">
          <span className="nucleus-hero-logo" aria-hidden="true" />
          <span>PawPromise</span>
        </div>
        <nav>
          <button type="button" onClick={onScrollAbout}>
            {copy.navAbout}
          </button>
          <button type="button" onClick={onScrollMatch}>
            {copy.navWork}
          </button>
          <button type="button" onClick={onDemo}>
            {copy.navVentures}
          </button>
        </nav>
        <div className="nucleus-hero-nav-right">
          <button type="button" onClick={onContact}>
            {copy.navContact}
          </button>
          <LanguageToggle locale={locale} onChange={onLocaleChange} />
        </div>
      </header>

      <div className="nucleus-hero-stage">
        <h1 className="nucleus-hero-headline">{copy.getStartedHeadline}</h1>
      </div>

      <div className="nucleus-hero-footer">
        <div className="nucleus-hero-primary">
          <p>{copy.getStartedBody}</p>
          <button className="nucleus-hero-cta" type="button" onClick={onGetStarted}>
            {copy.getStartedCta}
          </button>
        </div>
        <div className="nucleus-hero-secondary">
          <button type="button" onClick={onDemo}>
            {copy.getStartedDemo}
          </button>
          <button type="button" onClick={onScrollStories}>
            {copy.getStartedStories}
          </button>
          <button type="button" onClick={onScrollFaq}>
            {copy.getStartedFaq}
          </button>
        </div>
      </div>

      <button className="nucleus-hero-scroll" type="button" onClick={onScrollFilms} aria-label={copy.scrollCue}>
        {copy.scrollCue}
      </button>
    </section>
  );
}

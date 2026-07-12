import { ui } from "../i18n";
import type { Locale } from "../types";
import { LanguageToggle } from "./LanguageToggle";

type FilmCoverNavProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onAbout: () => void;
  onWork: () => void;
  onVentures: () => void;
  onContact: () => void;
  tone?: "light" | "dark";
};

export function FilmCoverNav({
  locale,
  onLocaleChange,
  onAbout,
  onWork,
  onVentures,
  onContact,
  tone = "dark",
}: FilmCoverNavProps) {
  const copy = ui[locale];

  return (
    <header className={`barkas-film-nav barkas-film-nav-${tone}`} aria-label="PawPromise navigation">
      <nav>
        <button type="button" onClick={onAbout}>
          {copy.navAbout}
        </button>
        <button type="button" onClick={onWork}>
          {copy.navWork}
        </button>
        <button type="button" onClick={onVentures}>
          {copy.navVentures}
        </button>
      </nav>
      <div className="barkas-film-nav-right">
        <button type="button" onClick={onContact}>
          {copy.navContact}
        </button>
        <LanguageToggle locale={locale} onChange={onLocaleChange} />
      </div>
    </header>
  );
}

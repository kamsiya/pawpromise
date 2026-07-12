import { otherLocale, ui } from "../i18n";
import type { Locale } from "../types";

type LanguageToggleProps = {
  locale: Locale;
  onChange: (locale: Locale) => void;
};

export function LanguageToggle({ locale, onChange }: LanguageToggleProps) {
  return (
    <button
      className="language-toggle"
      type="button"
      onClick={() => onChange(otherLocale(locale))}
      aria-label={locale === "en" ? "Switch to Chinese" : "切换到英文"}
    >
      {ui[locale].languageLabel}
    </button>
  );
}

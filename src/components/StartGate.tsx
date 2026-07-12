import { forwardRef } from "react";
import { ui } from "../i18n";
import type { Locale } from "../types";
import { LanguageToggle } from "./LanguageToggle";

type StartGateProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onAdopter: () => void;
  onProvider: () => void;
};

const gateIcons = ["paw", "home", "heart", "pet", "bond", "promise"] as const;

export const StartGate = forwardRef<HTMLElement, StartGateProps>(function StartGate(
  { locale, onLocaleChange, onAdopter, onProvider },
  ref,
) {
  const copy = ui[locale];

  return (
    <section className="start-gate" aria-label={copy.roleEntryTitle} ref={ref}>
      <header className="start-gate-nav">
        <span className="start-gate-logo">PawPromise</span>
        <LanguageToggle locale={locale} onChange={onLocaleChange} />
      </header>

      <div className="start-gate-stage">
        <div className="start-gate-icons" aria-hidden="true">
          {gateIcons.map((icon) => (
            <span className={`start-gate-icon start-gate-icon-${icon}`} key={icon} />
          ))}
        </div>

        <div className="start-gate-actions">
          <p className="start-gate-prompt">{copy.roleEntrySubtitle}</p>
          <button className="start-gate-role start-gate-adopter" type="button" onClick={onAdopter}>
            <strong>{copy.roleAdopterTitle}</strong>
            <span>{copy.roleAdopterBody}</span>
          </button>
          <button className="start-gate-role start-gate-provider" type="button" onClick={onProvider}>
            <strong>{copy.roleProviderTitle}</strong>
            <span>{copy.roleProviderBody}</span>
          </button>
        </div>
      </div>

      <span className="start-gate-mark" aria-hidden="true" />
    </section>
  );
});

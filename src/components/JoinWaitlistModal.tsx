import { useState } from "react";
import { ui } from "../i18n";
import { markRegistered } from "../lib/registration";
import type { Locale } from "../types";
import type { UserRole } from "./RoleHeroScreen";

type JoinWaitlistModalProps = {
  locale: Locale;
  role: UserRole;
  open: boolean;
  onClose: () => void;
  onContinue: () => void;
  onRegistered?: () => void;
};

export function JoinWaitlistModal({ locale, role, open, onClose, onContinue, onRegistered }: JoinWaitlistModalProps) {
  const copy = ui[locale];
  const [submitted, setSubmitted] = useState(false);

  if (!open) {
    return null;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    markRegistered({
      firstName: String(data.get("firstName") ?? "").trim(),
      lastName: String(data.get("lastName") ?? "").trim(),
    });
    onRegistered?.();
    setSubmitted(true);
  }

  function handleClose() {
    setSubmitted(false);
    onClose();
  }

  return (
    <div className="join-modal-backdrop" role="presentation" onClick={handleClose}>
      <div
        className="join-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="join-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="join-modal-close" type="button" onClick={handleClose} aria-label={copy.joinModalClose}>
          ×
        </button>

        <div className="join-modal-mark" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>

        {!submitted ? (
          <>
            <h2 id="join-modal-title">{copy.joinModalTitle}</h2>
            <p className="join-modal-subtitle">
              {role === "adopter" ? copy.joinModalSubtitleAdopter : copy.joinModalSubtitleProvider}
            </p>

            <form className="join-modal-form" onSubmit={handleSubmit}>
              <fieldset>
                <legend>{copy.joinModalNameLabel}</legend>
                <div className="join-modal-row">
                  <label>
                    <span>{copy.joinModalFirstName}</span>
                    <input name="firstName" type="text" autoComplete="given-name" required />
                  </label>
                  <label>
                    <span>{copy.joinModalLastName}</span>
                    <input name="lastName" type="text" autoComplete="family-name" required />
                  </label>
                </div>
              </fieldset>

              <label>
                <span>{copy.joinModalEmailLabel}</span>
                <input name="email" type="email" autoComplete="email" placeholder={copy.joinModalEmailPlaceholder} required />
              </label>

              <label>
                <span>{copy.joinModalPhoneLabel}</span>
                <input name="phone" type="tel" autoComplete="tel" placeholder={copy.joinModalPhonePlaceholder} />
              </label>

              <p className="join-modal-consent">{copy.joinModalConsent}</p>

              <button className="join-modal-submit" type="submit">
                {copy.joinModalSubmit}
              </button>
            </form>
          </>
        ) : (
          <div className="join-modal-success">
            <h2 id="join-modal-title">{copy.joinModalSuccessTitle}</h2>
            <p>{copy.joinModalSuccessBody}</p>
            <button className="join-modal-submit" type="button" onClick={onContinue}>
              {role === "adopter" ? copy.adopterHeroCta : copy.providerHeroCta}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

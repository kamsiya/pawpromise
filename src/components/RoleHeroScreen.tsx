import { useState } from "react";
import { filmNucleusHeroVideo } from "../data/filmVideos";
import { ui } from "../i18n";
import { isRegistered } from "../lib/registration";
import type { Locale } from "../types";
import { AdopterBrandReveal } from "./AdopterBrandReveal";
import { MemoHeroMedia } from "./MemoHeroMedia";
import { JoinWaitlistModal } from "./JoinWaitlistModal";
import { LanguageToggle } from "./LanguageToggle";

export type UserRole = "adopter" | "provider";

type RoleHeroScreenProps = {
  locale: Locale;
  role: UserRole;
  onLocaleChange: (locale: Locale) => void;
  onBack: () => void;
  onContinue: () => void;
  onDemo?: () => void;
};

export function RoleHeroScreen({
  locale,
  role,
  onLocaleChange,
  onBack,
  onContinue,
  onDemo,
}: RoleHeroScreenProps) {
  const copy = ui[locale];
  const [registerOpen, setRegisterOpen] = useState(false);
  const [registered, setRegistered] = useState(() => isRegistered());
  const continueCta = role === "adopter" ? copy.adopterHeroCta : copy.providerHeroCta;
  const roleCopy =
    role === "adopter"
      ? { lead: copy.memoAdopterLead, note: copy.adopterHeroBody }
      : { lead: copy.memoProviderLead, note: copy.providerHeroBody };

  function handleRegistrationComplete() {
    setRegistered(true);
    setRegisterOpen(false);
  }

  if (role === "adopter" && registered) {
    return <AdopterBrandReveal onComplete={onContinue} />;
  }

  return (
    <section className={`memo-hero memo-hero-${role}${registerOpen ? " is-register-open" : ""}`}>
      <header className="memo-hero-nav">
        <button className="memo-hero-back" type="button" onClick={onBack}>
          {copy.back}
        </button>
        <LanguageToggle locale={locale} onChange={onLocaleChange} />
      </header>

      <div className="memo-hero-copy">
        <p className="memo-hero-eyebrow">{copy.startEyebrow}</p>
        <p className="memo-hero-lead">{roleCopy.lead}</p>
        <h1>{copy.memoHeadline}</h1>
      </div>

      <div className="memo-hero-media">
        <MemoHeroMedia video={filmNucleusHeroVideo} />
        <div className={`memo-hero-bar${registered && role === "provider" ? " is-registered" : ""}`}>
          {role === "provider" && registered ? (
            <button className="memo-hero-register" type="button" onClick={onContinue}>
              {continueCta}
            </button>
          ) : (
            <>
              <button className="memo-hero-register" type="button" onClick={() => setRegisterOpen(true)}>
                {copy.joinModalCta}
              </button>
              <button className="memo-hero-skip" type="button" onClick={() => setRegisterOpen(true)}>
                {copy.memoRegisterHint}
              </button>
            </>
          )}
        </div>
      </div>

      <p className="memo-hero-note">{roleCopy.note}</p>

      {role === "provider" && onDemo && (
        <button className="memo-hero-demo" type="button" onClick={onDemo}>
          {copy.providerSeeDemo}
        </button>
      )}

      {!registered && (
        <JoinWaitlistModal
          locale={locale}
          role={role}
          open={registerOpen}
          onClose={() => setRegisterOpen(false)}
          onRegistered={handleRegistrationComplete}
          onContinue={() => {
            setRegisterOpen(false);
            if (role === "provider") {
              onContinue();
            }
          }}
        />
      )}
    </section>
  );
}

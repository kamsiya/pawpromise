import { useEffect, useMemo, useState } from "react";
import { AdoptionChecklist } from "./components/AdoptionChecklist";
import { LanguageToggle } from "./components/LanguageToggle";
import { MatchRevealScreen } from "./components/MatchRevealScreen";
import { MatchResults } from "./components/MatchResults";
import { PetDetail } from "./components/PetDetail";
import { PetProfileScreen } from "./components/PetProfileScreen";
import { PetStoryScreen } from "./components/PetStoryScreen";
import { ProviderEntryScreen } from "./components/ProviderEntryScreen";
import { ProfileSummary } from "./components/ProfileSummary";
import { Questionnaire } from "./components/Questionnaire";
import { RoleHeroScreen, type UserRole } from "./components/RoleHeroScreen";
import { StartScreen } from "./components/StartScreen";
import { demoAnswers } from "./data/questions";
import { ui } from "./i18n";
import { generateAdopterProfile, getTopMatches } from "./lib/matching";
import { clearRegistration } from "./lib/registration";
import { clearProviderListings } from "./lib/providerListings";
import { resetDemoSeedFlag, seedDemoDataIfNeeded } from "./lib/seedDemoData";
import type { AdopterAnswers, Locale, MatchResult } from "./types";

type Screen =
  | "start"
  | "story"
  | "profile"
  | "role-hero"
  | "provider"
  | "questionnaire"
  | "match-reveal"
  | "results"
  | "detail";

const STORAGE_KEY = "pawpromise-state-v2";

type SavedState = {
  locale: Locale;
  screen: Screen;
  userRole: UserRole | null;
  answers: AdopterAnswers | null;
  selectedMatchId: string | null;
  selectedStoryPetId: string | null;
};

function loadSavedState(): Partial<SavedState> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<SavedState>;
  } catch {
    return {};
  }
}

export default function App() {
  const saved = loadSavedState();
  const [locale, setLocale] = useState<Locale>(saved.locale ?? "en");
  const [screen, setScreen] = useState<Screen>(saved.screen ?? "start");
  const [answers, setAnswers] = useState<AdopterAnswers | null>(saved.answers ?? null);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(saved.selectedMatchId ?? null);
  const [selectedStoryPetId, setSelectedStoryPetId] = useState<string | null>(saved.selectedStoryPetId ?? null);
  const [userRole, setUserRole] = useState<UserRole | null>(saved.userRole ?? null);
  const [questionnaireEntering, setQuestionnaireEntering] = useState(false);
  const [resultsEntering, setResultsEntering] = useState(false);

  const copy = ui[locale];
  const profile = useMemo(() => (answers ? generateAdopterProfile(answers, locale) : null), [answers, locale]);
  const matches = useMemo(() => (answers ? getTopMatches(answers, 3, locale) : []), [answers, locale]);
  const selectedMatch = matches.find((match) => match.pet.id === selectedMatchId) ?? matches[0];

  useEffect(() => {
    seedDemoDataIfNeeded();
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [screen]);

  useEffect(() => {
    const state: SavedState = { locale, screen, userRole, answers, selectedMatchId, selectedStoryPetId };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [locale, screen, userRole, answers, selectedMatchId, selectedStoryPetId]);

  function showResults(nextAnswers: AdopterAnswers) {
    setAnswers(nextAnswers);
    setSelectedMatchId(null);
    setResultsEntering(false);
    setScreen("match-reveal");
  }

  function useDemoScenario() {
    showResults(demoAnswers);
  }

  function restart() {
    setAnswers(null);
    setSelectedMatchId(null);
    setSelectedStoryPetId(null);
    setUserRole(null);
    setScreen("start");
    localStorage.removeItem(STORAGE_KEY);
    clearRegistration();
    clearProviderListings();
    resetDemoSeedFlag();
    seedDemoDataIfNeeded();
  }

  function openPetPhotos(petId: string) {
    setSelectedStoryPetId(petId);
    setScreen("story");
  }

  function openPetProfile(petId: string) {
    setSelectedStoryPetId(petId);
    setScreen("profile");
  }

  function openRoleHero(role: UserRole) {
    setUserRole(role);
    setScreen("role-hero");
  }

  return (
    <main className="app">
      {screen === "start" && (
        <StartScreen
          locale={locale}
          onLocaleChange={setLocale}
          onAdopter={() => openRoleHero("adopter")}
          onProvider={() => openRoleHero("provider")}
          onDemo={useDemoScenario}
          onSelectPetPhotos={openPetPhotos}
          onSelectPetProfile={openPetProfile}
        />
      )}

      {screen === "role-hero" && userRole && (
        <RoleHeroScreen
          locale={locale}
          role={userRole}
          onLocaleChange={setLocale}
          onBack={() => setScreen("start")}
          onContinue={() => {
            if (userRole === "adopter") {
              setQuestionnaireEntering(true);
              setScreen("questionnaire");
              return;
            }
            setScreen("provider");
          }}
          onDemo={userRole === "provider" ? useDemoScenario : undefined}
        />
      )}

      {screen === "provider" && (
        <ProviderEntryScreen
          locale={locale}
          onLocaleChange={setLocale}
          onBack={() => setScreen("role-hero")}
          onDemo={useDemoScenario}
        />
      )}

      {screen === "story" && selectedStoryPetId && (
        <PetStoryScreen
          locale={locale}
          petId={selectedStoryPetId}
          onLocaleChange={setLocale}
          onBack={() => setScreen("start")}
          onStart={() => setScreen("questionnaire")}
          onDemo={useDemoScenario}
        />
      )}

      {screen === "profile" && selectedStoryPetId && (
        <PetProfileScreen
          locale={locale}
          petId={selectedStoryPetId}
          onLocaleChange={setLocale}
          onBack={() => setScreen("start")}
          onStart={() => setScreen("questionnaire")}
        />
      )}

      {screen === "questionnaire" && (
        <Questionnaire
          locale={locale}
          onLocaleChange={setLocale}
          onComplete={showResults}
          onDemo={useDemoScenario}
          onBack={() => {
            setQuestionnaireEntering(false);
            setScreen("start");
          }}
          entering={questionnaireEntering}
        />
      )}

      {screen === "match-reveal" && answers && profile && matches[0] && (
        <MatchRevealScreen
          locale={locale}
          profile={profile}
          topMatch={matches[0]}
          onComplete={() => {
            setResultsEntering(true);
            setScreen("results");
          }}
        />
      )}

      {screen === "results" && answers && profile && (
        <section className={`results-shell${resultsEntering ? " is-entering" : ""}`}>
          <div className="results-layout results-layout--brand">
            <div className="topbar topbar--brand">
              <button className="ghost-button ghost-button--brand" type="button" onClick={restart}>
                {copy.restart}
              </button>
              <span>{copy.matchReview}</span>
              <LanguageToggle locale={locale} onChange={setLocale} />
            </div>
            <ProfileSummary profile={profile} locale={locale} topMatch={matches[0]} />
            <MatchResults
              locale={locale}
              matches={matches}
              onSelect={(match: MatchResult) => {
                setSelectedMatchId(match.pet.id);
                setScreen("detail");
              }}
            />
            <AdoptionChecklist compact locale={locale} />
          </div>
        </section>
      )}

      {screen === "detail" && selectedMatch && profile && (
        <PetDetail
          locale={locale}
          onLocaleChange={setLocale}
          profile={profile}
          match={selectedMatch}
          onBack={() => setScreen("results")}
          onRestart={restart}
        />
      )}
    </main>
  );
}

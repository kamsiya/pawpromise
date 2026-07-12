import { useMemo, useState } from "react";
import { questions } from "../data/questions";
import { ui } from "../i18n";
import type { AdopterAnswers, Locale } from "../types";
import { LanguageToggle } from "./LanguageToggle";

type QuestionnaireProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  onComplete: (answers: AdopterAnswers) => void;
  onDemo: () => void;
  onBack: () => void;
  entering?: boolean;
};

const optionMoods = ["mint", "sunset", "sky"] as const;

export function Questionnaire({ locale, onLocaleChange, onComplete, onDemo, onBack, entering = false }: QuestionnaireProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<AdopterAnswers>>({});
  const question = questions[step];
  const copy = ui[locale];
  const progress = Math.round(((step + 1) / questions.length) * 100);
  const selectedValue = answers[question.key];
  const isLast = step === questions.length - 1;

  const canContinue = useMemo(() => Boolean(selectedValue), [selectedValue]);

  function choose(value: string) {
    setAnswers((current) => ({ ...current, [question.key]: value }));
  }

  function next() {
    if (!canContinue) return;
    if (isLast) {
      onComplete(answers as AdopterAnswers);
      return;
    }
    setStep((current) => current + 1);
  }

  return (
    <section className={`questionnaire questionnaire--cute${entering ? " is-entering" : ""}`}>
      <header className="cute-questionnaire-header">
        <div className="cute-questionnaire-intro">
          <p className="cute-questionnaire-kicker">{copy.questionnaireKicker}</p>
          <h1>{copy.questionnaireTitle}</h1>
          <p>{copy.questionnaireSubtitle}</p>
        </div>

        <div className="cute-questionnaire-tools">
          <button className="cute-chip-button" type="button" onClick={onBack}>
            {copy.back}
          </button>
          <span className="cute-step-badge">
            {copy.question} {step + 1} {copy.of} {questions.length}
          </span>
          <button className="cute-chip-button" type="button" onClick={onDemo}>
            {copy.demo}
          </button>
          <LanguageToggle locale={locale} onChange={onLocaleChange} />
        </div>
      </header>

      <div className="cute-progress-track" aria-label={`${progress}% complete`}>
        <div style={{ width: `${progress}%` }} />
      </div>

      <div className="question-card cute-question-card">
        <div className="cute-question-face" aria-hidden="true">
          <span />
          <span />
        </div>

        <p className="cute-question-eyebrow">{question.eyebrow[locale]}</p>
        <h2>{question.title[locale]}</h2>
        <p className="cute-question-help">{question.help[locale]}</p>

        <div className="option-grid cute-option-grid">
          {question.options.map((option, index) => (
            <button
              className={`option cute-option cute-option-${optionMoods[index % optionMoods.length]}${
                selectedValue === option.value ? " selected" : ""
              }`}
              type="button"
              key={option.value}
              onClick={() => choose(option.value)}
            >
              <span className="cute-option-face" aria-hidden="true" />
              <strong>{option.label[locale]}</strong>
              <span>{option.description[locale]}</span>
            </button>
          ))}
        </div>

        <div className="step-actions cute-step-actions">
          <button
            className="cute-secondary-button"
            type="button"
            disabled={step === 0}
            onClick={() => setStep((current) => Math.max(0, current - 1))}
          >
            {copy.previous}
          </button>
          <button className="cute-primary-button" type="button" disabled={!canContinue} onClick={next}>
            {isLast ? copy.seeMatches : copy.continue}
          </button>
        </div>
      </div>
    </section>
  );
}

import { ui } from "../i18n";
import type { Locale } from "../types";

type AdoptionChecklistProps = {
  compact?: boolean;
  locale: Locale;
};

const baselineChecklist = {
  en: [
    "Can you cover food, supplies, and routine vet care?",
    "Do you have daily time for care and adjustment?",
    "Is your home safe and pet-ready?",
    "Have all household members agreed?",
    "Do you have a plan for travel or emergencies?",
  ],
  zh: [
    "你能承担食物、用品和常规医疗开销吗？",
    "你每天有稳定照护和适应陪伴时间吗？",
    "你的家已经安全且适合宠物了吗？",
    "所有家庭成员都同意了吗？",
    "你有旅行或突发情况的照护预案吗？",
  ],
};

export function AdoptionChecklist({ compact = false, locale }: AdoptionChecklistProps) {
  const copy = ui[locale];

  return (
    <section className={compact ? "baseline-checklist compact" : "baseline-checklist"}>
      <div className="section-heading">
        <p className="eyebrow">{copy.promiseCheck}</p>
        <h2>{copy.adoptionPlan}</h2>
      </div>
      <ul>
        {baselineChecklist[locale].map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

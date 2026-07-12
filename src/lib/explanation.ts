import type { AdopterAnswers, Locale, Pet } from "../types";

export function buildChecklist(answers: AdopterAnswers, pet: Pet, locale: Locale = "en"): string[] {
  const checklist =
    locale === "zh"
      ? [
          `把 ${pet.name} 到家的第一周当作适应期来安排，而不是按理想状态安排。`,
          "领养前确认食物、用品和常规医疗预算。",
          "提前准备一个安静的减压空间。",
        ]
      : [
          `Plan the first week around ${pet.name}'s adjustment, not your ideal routine.`,
          "Confirm food, supplies, and routine vet-care budget before adoption day.",
          "Prepare a quiet decompression space at home.",
        ];

  if (pet.energyLevel === "active") {
    checklist.push(
      locale === "zh"
        ? "接回家前先准备每日运动和精力消耗计划。"
        : "Create a daily exercise and enrichment plan before bringing this pet home.",
    );
  }

  if (pet.groomingNeed !== "low") {
    checklist.push(
      locale === "zh" ? "第一个月前就安排好毛发护理时间和预算。" : "Schedule grooming time and budget before the first month.",
    );
  }

  if (answers.household === "children") {
    checklist.push(
      locale === "zh" ? "和所有家庭成员确认孩子与宠物互动的安全规则。" : "Agree on child-safe handling rules with every family member.",
    );
  }

  if (answers.household === "other_pets") {
    checklist.push(
      locale === "zh" ? "为已有宠物准备分区空间，并采用慢速引入。" : "Use slow introductions and separate spaces for existing pets.",
    );
  }

  if (answers.allergies !== "none") {
    checklist.push(
      locale === "zh"
        ? "最终承诺前，安排试接触或过敏确认。"
        : "Arrange a trial visit or allergy check before making a final commitment.",
    );
  }

  return checklist.slice(0, 6);
}

export function adoptionReadinessLabel(score: number, locale: Locale = "en") {
  if (locale === "zh") {
    if (score >= 82) return "准备度较高";
    if (score >= 65) return "有潜力，但需要计划";
    return "需要先做更多准备";
  }

  if (score >= 82) return "Strong readiness";
  if (score >= 65) return "Promising with a plan";
  return "Needs preparation first";
}

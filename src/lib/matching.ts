import type {
  AdopterAnswers,
  AdopterProfile,
  CareNeed,
  EnergyLevel,
  Locale,
  MatchResult,
  Pet,
  Tolerance,
} from "../types";
import { getMatchablePets } from "./petCatalog";
import { buildChecklist } from "./explanation";

const levelValue: Record<CareNeed | Tolerance | EnergyLevel, number> = {
  low: 1,
  calm: 1,
  medium: 2,
  moderate: 2,
  high: 3,
  active: 3,
};

function careCapacityFromTime(careTime: AdopterAnswers["careTime"]): CareNeed {
  if (careTime === "under_1") return "low";
  if (careTime === "one_to_two") return "medium";
  return "high";
}

function labelEnergy(energy: EnergyLevel, locale: Locale = "en") {
  if (locale === "zh") {
    return energy === "calm" ? "安静" : energy === "moderate" ? "中等活跃" : "高活跃";
  }

  return energy === "calm" ? "calm" : energy === "moderate" ? "moderately active" : "active";
}

export function generateAdopterProfile(answers: AdopterAnswers, locale: Locale = "en"): AdopterProfile {
  const careCapacity = careCapacityFromTime(answers.careTime);
  const riskFlags: string[] = [];
  const strengths: string[] = [];
  let readinessScore = 78;

  if (answers.careTime === "under_1") {
    riskFlags.push(locale === "zh" ? "工作日照护时间有限" : "Limited weekday care time");
    readinessScore -= 12;
  } else {
    strengths.push(locale === "zh" ? "有稳定的每日照护时间" : "Reliable daily care window");
  }

  if (answers.allergies === "strong") {
    riskFlags.push(locale === "zh" ? "明显过敏风险，需要试接触计划" : "Strong allergy sensitivity needs a trial plan");
    readinessScore -= 18;
  } else if (answers.allergies === "mild") {
    riskFlags.push(locale === "zh" ? "轻微过敏敏感" : "Mild allergy sensitivity");
    readinessScore -= 6;
  } else {
    strengths.push(locale === "zh" ? "没有已知过敏限制" : "No known allergy constraints");
  }

  if (answers.budget === "low") {
    riskFlags.push(locale === "zh" ? "预算需要更可预测的照护成本" : "Budget needs predictable care costs");
    readinessScore -= 10;
  } else {
    strengths.push(locale === "zh" ? "预算可以支持常规照护" : "Budget can support routine care");
  }

  if (answers.experience === "first_time") {
    riskFlags.push(locale === "zh" ? "首次领养应避开高复杂度宠物" : "First adoption should avoid high-complexity pets");
    readinessScore -= 4;
  } else {
    strengths.push(locale === "zh" ? "有过宠物照护经验" : "Prior pet-care experience");
  }

  if (answers.household === "children") {
    strengths.push(locale === "zh" ? "已考虑孩子友好度" : "Household is considering child compatibility");
  }
  if (answers.household === "other_pets") {
    riskFlags.push(locale === "zh" ? "需要宠物之间的引入计划" : "Needs pet-to-pet introduction plan");
  }

  const bestFit =
    answers.speciesPreference === "dog" && careCapacity !== "low"
      ? locale === "zh"
        ? `${labelEnergy(answers.energyPreference, locale)}成年犬`
        : `${labelEnergy(answers.energyPreference, locale)} adult dog`
      : answers.speciesPreference === "cat"
        ? locale === "zh"
          ? `${labelEnergy(answers.energyPreference, locale)}成年猫`
          : `${labelEnergy(answers.energyPreference, locale)} adult cat`
        : careCapacity === "low"
          ? locale === "zh"
            ? "安静成年猫或老年小型犬"
            : "calm adult cat or senior small dog"
          : locale === "zh"
            ? `${labelEnergy(answers.energyPreference, locale)}成年宠物`
            : `${labelEnergy(answers.energyPreference, locale)} adult pet`;

  return {
    bestFit,
    recommendedEnergy: answers.energyPreference,
    careCapacity,
    readinessScore: Math.max(35, Math.min(96, readinessScore)),
    riskFlags,
    strengths,
  };
}

function canHandle(userLevel: CareNeed | Tolerance, petLevel: CareNeed | Tolerance) {
  return levelValue[userLevel] >= levelValue[petLevel];
}

function addCompatibility(
  condition: boolean,
  points: number,
  reason: string,
  caution: string,
  state: { score: number; reasons: string[]; cautions: string[] },
) {
  if (condition) {
    state.score += points;
    state.reasons.push(reason);
  } else {
    state.score -= Math.round(points * 0.65);
    state.cautions.push(caution);
  }
}

export function composeMatchIndex(fitScore: number, readinessScore: number): number {
  // Match index blends lifestyle fit with adopter readiness so a weak readiness
  // cannot still show a near-perfect pet match number.
  const blended = fitScore * 0.62 + readinessScore * 0.38;
  return Math.max(30, Math.min(96, Math.round(blended)));
}

export function calculateMatchScore(answers: AdopterAnswers, pet: Pet, locale: Locale = "en"): MatchResult {
  const state = { score: 42, reasons: [] as string[], cautions: [] as string[] };
  const profile = generateAdopterProfile(answers, locale);
  const energyGap = Math.abs(levelValue[answers.energyPreference] - levelValue[pet.energyLevel]);

  if (answers.speciesPreference === pet.species) {
    state.score += 10;
    state.reasons.push(locale === "zh" ? `你本来就愿意领养${pet.species === "cat" ? "猫" : "狗"}。` : `You are already open to adopting a ${pet.species}.`);
  } else if (answers.speciesPreference === "either") {
    state.score += 6;
    state.reasons.push(locale === "zh" ? "你更看重是否合适，而不是只限定某一种宠物。" : "You are open to the best fit rather than only one species.");
  } else {
    state.score -= 12;
    state.cautions.push(locale === "zh" ? `这是一只${pet.species === "cat" ? "猫" : "狗"}，和你的第一偏好不同。` : `This is a ${pet.species}, while your first preference was different.`);
  }

  if (energyGap === 0) {
    state.score += 20;
    state.reasons.push(
      locale === "zh"
        ? `${pet.name} 的${labelEnergy(pet.energyLevel, locale)}节奏符合你的生活偏好。`
        : `${pet.name}'s ${labelEnergy(pet.energyLevel, locale)} pace matches your preferred rhythm.`,
    );
  } else if (energyGap === 1) {
    state.score -= 8;
    state.cautions.push(
      locale === "zh"
        ? `${pet.name} 的精力水平和你的偏好有一点差距。`
        : `${pet.name}'s energy level is a bit off from your preference.`,
    );
  } else {
    state.score -= 22;
    state.cautions.push(
      locale === "zh"
        ? `${pet.name} 的精力水平与你想要的${labelEnergy(answers.energyPreference, locale)}节奏明显不符。`
        : `${pet.name}'s energy level clearly conflicts with your ${labelEnergy(answers.energyPreference, locale)} preference.`,
    );
  }

  addCompatibility(
    canHandle(profile.careCapacity, pet.careTimePerDay),
    14,
    locale === "zh" ? `你的每日照护时间可以支持 ${pet.name} 的日常。` : `Your daily care window can support ${pet.name}'s routine.`,
    locale === "zh" ? `${pet.name} 可能需要比你能稳定投入的更多照护时间。` : `${pet.name} may need more daily care time than you can reliably give.`,
    state,
  );

  addCompatibility(
    canHandle(answers.groomingTolerance, pet.groomingNeed),
    8,
    locale === "zh" ? "毛发护理需求符合你的接受程度。" : "Grooming needs fit your comfort level.",
    locale === "zh" ? "毛发护理可能会变成隐藏工作量。" : "Grooming needs may become a hidden workload.",
    state,
  );

  addCompatibility(
    canHandle(answers.noiseTolerance, pet.noiseLevel),
    8,
    locale === "zh" ? "噪音水平看起来适合你的居住环境。" : "Noise level appears compatible with your home.",
    locale === "zh" ? "噪音可能会成为居住环境里的风险点。" : "Noise could be a concern for your home setup.",
    state,
  );

  if (answers.experience === "first_time" && pet.experienceNeeded !== "first_time_ok") {
    state.score -= pet.experienceNeeded === "experienced" ? 18 : 10;
    state.cautions.push(locale === "zh" ? `${pet.name} 可能更适合有更多照护经验的人。` : `${pet.name} may be better for someone with more pet-care experience.`);
  } else if (pet.experienceNeeded === "first_time_ok") {
    state.score += 6;
    state.reasons.push(locale === "zh" ? "它的经验要求对你来说比较现实。" : "Experience requirements are realistic for you.");
  }

  if (answers.household === "children") {
    addCompatibility(
      pet.goodWithChildren,
      10,
      locale === "zh" ? `${pet.name} 的资料显示较适合与孩子相处。` : `${pet.name} has a child-friendly profile.`,
      locale === "zh" ? `${pet.name} 对有孩子的家庭可能不是最稳妥选择。` : `${pet.name} may not be the safest fit for a home with children.`,
      state,
    );
  }

  if (answers.household === "other_pets") {
    addCompatibility(
      pet.goodWithOtherPets,
      10,
      locale === "zh" ? `${pet.name} 有机会和其他宠物共同生活。` : `${pet.name} has potential to live with other pets.`,
      locale === "zh" ? `${pet.name} 可能更适合单宠家庭，或需要谨慎引入。` : `${pet.name} may need to be the only pet or require careful introductions.`,
      state,
    );
  }

  if (answers.budget === "low" && pet.monthlyCost !== "low") {
    state.score -= pet.monthlyCost === "high" ? 14 : 7;
    state.cautions.push(locale === "zh" ? "每月照护成本可能超出你当前预算舒适区。" : "Monthly care costs may stretch your stated budget.");
  } else if (pet.monthlyCost === "low" || answers.budget !== "low") {
    state.score += 5;
    state.reasons.push(locale === "zh" ? "预期照护成本符合你的预算舒适区。" : "Expected care costs fit your budget comfort.");
  }

  if (answers.allergies === "strong" && pet.groomingNeed !== "low") {
    state.score -= 16;
    state.cautions.push(locale === "zh" ? "过敏敏感意味着需要重点确认毛发和清洁负担。" : "Allergy sensitivity makes coat and cleanup needs important to validate.");
  } else if (answers.allergies === "mild" && pet.groomingNeed === "high") {
    state.score -= 10;
    state.cautions.push(locale === "zh" ? "轻微过敏在高毛发护理需求下可能更难管理。" : "Mild allergy sensitivity may be harder with higher grooming needs.");
  } else if (answers.allergies === "strong" && pet.groomingNeed === "low") {
    state.score += 4;
    state.reasons.push(locale === "zh" ? "低护理需求有助于降低过敏管理压力。" : "Lower grooming needs help reduce allergy management pressure.");
  }

  if (answers.livingSpace === "apartment" && pet.size === "large" && pet.energyLevel === "active") {
    state.score -= 16;
    state.cautions.push(locale === "zh" ? "大型高活跃宠物住公寓，需要非常明确的运动计划。" : "A large active pet can be challenging in an apartment without a strong exercise plan.");
  }

  const fitScore = Math.max(24, Math.min(94, state.score));
  const score = composeMatchIndex(fitScore, profile.readinessScore);

  return {
    pet,
    score,
    fitScore,
    reasons: state.reasons.slice(0, 4),
    cautions: state.cautions.slice(0, 3),
    checklist: buildChecklist(answers, pet, locale),
  };
}

export function getTopMatches(answers: AdopterAnswers, count = 3, locale: Locale = "en"): MatchResult[] {
  const ranked = getMatchablePets()
    .map((pet) => calculateMatchScore(answers, pet, locale))
    .sort((a, b) => b.score - a.score);

  if (ranked.length >= count) return ranked.slice(0, count);

  return ranked.concat(ranked).slice(0, count);
}

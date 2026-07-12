import type { Question } from "../types";

export const questions: Question[] = [
  {
    key: "livingSpace",
    eyebrow: { en: "Home", zh: "居住空间" },
    title: { en: "What kind of home will this pet live in?", zh: "宠物会住在什么样的家里？" },
    help: {
      en: "Space shapes energy fit, noise risk, and adjustment needs.",
      zh: "居住空间会影响精力匹配、噪音风险和适应难度。",
    },
    options: [
      {
        value: "apartment",
        label: { en: "Apartment", zh: "公寓" },
        description: { en: "Compact space, likely shared walls", zh: "空间较紧凑，可能有邻居噪音限制" },
      },
      {
        value: "house",
        label: { en: "House", zh: "独立住宅" },
        description: { en: "More room and outdoor access possible", zh: "空间更大，可能有户外活动条件" },
      },
      {
        value: "shared",
        label: { en: "Shared housing", zh: "合租/共享住房" },
        description: { en: "Roommates or landlord constraints", zh: "需要考虑室友或房东限制" },
      },
    ],
  },
  {
    key: "careTime",
    eyebrow: { en: "Time", zh: "时间" },
    title: { en: "How much daily care time can you reliably give?", zh: "你每天能稳定投入多少照护时间？" },
    help: {
      en: "Be honest. This is about the ordinary weekday, not the ideal weekend.",
      zh: "请按普通工作日回答，不按理想周末回答。",
    },
    options: [
      {
        value: "under_1",
        label: { en: "Under 1 hour", zh: "少于 1 小时" },
        description: { en: "Short routines and low-maintenance care", zh: "适合短流程、低维护照护" },
      },
      {
        value: "one_to_two",
        label: { en: "1-2 hours", zh: "1-2 小时" },
        description: { en: "Steady daily care and playtime", zh: "可以稳定照护和陪玩" },
      },
      {
        value: "two_plus",
        label: { en: "2+ hours", zh: "2 小时以上" },
        description: { en: "Training, walks, enrichment, and bonding", zh: "可投入训练、散步和互动陪伴" },
      },
    ],
  },
  {
    key: "experience",
    eyebrow: { en: "Experience", zh: "经验" },
    title: { en: "How experienced are you with pet care?", zh: "你的宠物照护经验如何？" },
    help: { en: "First-time adopters can be great matches with the right pet.", zh: "第一次领养也可以很合适，关键是匹配正确。" },
    options: [
      {
        value: "first_time",
        label: { en: "First-time", zh: "第一次" },
        description: { en: "I want guidance and a forgiving match", zh: "希望有指导，适合低复杂度匹配" },
      },
      {
        value: "some",
        label: { en: "Some experience", zh: "有一些经验" },
        description: { en: "I have cared for pets before", zh: "曾经照顾过宠物" },
      },
      {
        value: "experienced",
        label: { en: "Experienced", zh: "经验丰富" },
        description: { en: "I can handle special needs or training", zh: "可以处理特殊需求或训练" },
      },
    ],
  },
  {
    key: "household",
    eyebrow: { en: "Household", zh: "家庭" },
    title: { en: "Who else is part of the home?", zh: "家里还有哪些成员？" },
    help: { en: "A responsible match considers everyone the pet will live with.", zh: "负责任的匹配需要考虑宠物将要共同生活的每个人。" },
    options: [
      { value: "alone", label: { en: "Just me", zh: "只有我" }, description: { en: "One primary caregiver", zh: "一位主要照护者" } },
      {
        value: "family",
        label: { en: "Family", zh: "家人" },
        description: { en: "Multiple adults or family members", zh: "多位成人或家庭成员" },
      },
      {
        value: "children",
        label: { en: "Children", zh: "有孩子" },
        description: { en: "Child-friendly temperament matters", zh: "需要考虑是否适合孩子相处" },
      },
      {
        value: "other_pets",
        label: { en: "Other pets", zh: "已有宠物" },
        description: { en: "Compatibility with animals matters", zh: "需要考虑与其他动物相处" },
      },
    ],
  },
  {
    key: "budget",
    eyebrow: { en: "Budget", zh: "预算" },
    title: { en: "What level of monthly pet cost feels comfortable?", zh: "你能接受怎样的每月养宠支出？" },
    help: { en: "Food, supplies, insurance, routine care, and surprises add up.", zh: "食物、用品、保险、常规医疗和突发开销都会叠加。" },
    options: [
      {
        value: "low",
        label: { en: "Tight", zh: "较紧" },
        description: { en: "I need predictable low monthly costs", zh: "需要尽量可控、较低的月支出" },
      },
      {
        value: "medium",
        label: { en: "Moderate", zh: "中等" },
        description: { en: "I can handle ordinary care costs", zh: "可以承担日常照护费用" },
      },
      {
        value: "high",
        label: { en: "Flexible", zh: "较灵活" },
        description: { en: "I can absorb higher or variable costs", zh: "可以承担更高或波动性开销" },
      },
    ],
  },
  {
    key: "allergies",
    eyebrow: { en: "Health", zh: "健康" },
    title: { en: "Any allergy sensitivity in the household?", zh: "家里有人对宠物过敏吗？" },
    help: { en: "Allergies do not always rule out adoption, but they change the risk.", zh: "过敏不一定完全排除领养，但会显著改变风险。" },
    options: [
      { value: "none", label: { en: "None", zh: "没有" }, description: { en: "No known sensitivity", zh: "没有已知敏感情况" } },
      {
        value: "mild",
        label: { en: "Mild", zh: "轻微" },
        description: { en: "Some sensitivity, manageable with care", zh: "有轻微敏感，可通过护理管理" },
      },
      {
        value: "strong",
        label: { en: "Strong", zh: "明显" },
        description: { en: "High risk; needs careful consideration", zh: "风险较高，需要谨慎评估" },
      },
    ],
  },
  {
    key: "energyPreference",
    eyebrow: { en: "Pace", zh: "节奏" },
    title: { en: "What energy level fits your life?", zh: "哪种精力水平更适合你的生活？" },
    help: { en: "A mismatch here is one of the fastest ways adoption becomes stressful.", zh: "精力水平不匹配，是领养很快变得吃力的常见原因。" },
    options: [
      { value: "calm", label: { en: "Calm", zh: "安静" }, description: { en: "Quiet companionship and simple routines", zh: "安静陪伴、简单日常" } },
      {
        value: "moderate",
        label: { en: "Moderate", zh: "中等" },
        description: { en: "Playful, but not constant activity", zh: "有互动需求，但不需要持续高强度活动" },
      },
      {
        value: "active",
        label: { en: "Active", zh: "活跃" },
        description: { en: "Walks, training, games, and structure", zh: "需要散步、训练、游戏和规律安排" },
      },
    ],
  },
  {
    key: "noiseTolerance",
    eyebrow: { en: "Noise", zh: "噪音" },
    title: { en: "How much noise can your home handle?", zh: "你的居住环境能接受多少噪音？" },
    help: { en: "Neighbors, children, and work-from-home routines all matter.", zh: "邻居、孩子和居家办公节奏都会影响选择。" },
    options: [
      {
        value: "low",
        label: { en: "Low", zh: "低" },
        description: { en: "Quiet home, shared walls, or sensitive schedule", zh: "需要安静，或有共享墙/敏感作息" },
      },
      { value: "medium", label: { en: "Medium", zh: "中" }, description: { en: "Some noise is okay", zh: "可以接受一定声音" } },
      {
        value: "high",
        label: { en: "High", zh: "高" },
        description: { en: "Noise is rarely a dealbreaker", zh: "噪音通常不是主要限制" },
      },
    ],
  },
  {
    key: "groomingTolerance",
    eyebrow: { en: "Care style", zh: "护理方式" },
    title: { en: "How much grooming are you willing to handle?", zh: "你愿意承担多少毛发护理？" },
    help: { en: "Coat care is a real workload, not a cosmetic detail.", zh: "毛发护理是真实工作量，不只是外观问题。" },
    options: [
      { value: "low", label: { en: "Low", zh: "低" }, description: { en: "Minimal brushing and cleanup", zh: "希望尽量少梳毛和清理" } },
      { value: "medium", label: { en: "Medium", zh: "中" }, description: { en: "Regular brushing is fine", zh: "可以接受规律梳毛" } },
      {
        value: "high",
        label: { en: "High", zh: "高" },
        description: { en: "I can handle frequent grooming", zh: "可以承担高频毛发护理" },
      },
    ],
  },
  {
    key: "speciesPreference",
    eyebrow: { en: "Preference", zh: "偏好" },
    title: { en: "Are you leaning toward cats or dogs?", zh: "你更偏向猫还是狗？" },
    help: { en: "We will still show responsible alternatives if they fit better.", zh: "如果其他选择更合适，我们也会给出负责任的替代建议。" },
    options: [
      { value: "cat", label: { en: "Cat", zh: "猫" }, description: { en: "Independent companionship", zh: "更独立的陪伴" } },
      { value: "dog", label: { en: "Dog", zh: "狗" }, description: { en: "More social care and structure", zh: "更需要社交照护和规律安排" } },
      {
        value: "either",
        label: { en: "Either", zh: "都可以" },
        description: { en: "Best fit matters more than species", zh: "合适比物种偏好更重要" },
      },
    ],
  },
];

export const demoAnswers = {
  livingSpace: "apartment",
  careTime: "one_to_two",
  experience: "first_time",
  household: "alone",
  budget: "medium",
  allergies: "mild",
  energyPreference: "calm",
  noiseTolerance: "low",
  groomingTolerance: "low",
  speciesPreference: "either",
} as const;

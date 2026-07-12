import type { LocalizedText } from "../types";

export type PetStory = {
  petId: string;
  storyImage: string;
  ownerName: LocalizedText;
  caption: LocalizedText;
  location: LocalizedText;
};

export const petStories: PetStory[] = [
  {
    petId: "miso",
    storyImage:
      "https://images.unsplash.com/photo-1571566882372-1598d88abd90?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Lin", zh: "林" },
    caption: {
      en: "Miso found a quiet corner and a steady evening routine.",
      zh: "Miso 找到了一个安静的角落，和稳定的晚间作息。",
    },
    location: { en: "Shanghai", zh: "上海" },
  },
  {
    petId: "juniper",
    storyImage:
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Maya", zh: "玛雅" },
    caption: {
      en: "Juniper turned curiosity into trust during the first home week.",
      zh: "Juniper 在第一周把好奇心变成了信任。",
    },
    location: { en: "Hangzhou", zh: "杭州" },
  },
  {
    petId: "olive",
    storyImage:
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Chen", zh: "陈" },
    caption: {
      en: "Olive needed calm, and found it in a slower-paced home.",
      zh: "Olive 需要安静，也在更慢节奏的家找到了。",
    },
    location: { en: "Suzhou", zh: "苏州" },
  },
  {
    petId: "pepper",
    storyImage:
      "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Ava", zh: "艾娃" },
    caption: {
      en: "Pepper keeps grooming and playtime on the same daily rhythm.",
      zh: "Pepper 把梳毛和游戏都放进了固定的日常节奏里。",
    },
    location: { en: "Nanjing", zh: "南京" },
  },
  {
    petId: "maple",
    storyImage:
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Noah", zh: "诺亚" },
    caption: {
      en: "Maple matched a family that could keep daily walks gentle and steady.",
      zh: "Maple 匹配到了一个能稳定散步的家庭。",
    },
    location: { en: "Chengdu", zh: "成都" },
  },
  {
    petId: "rocket",
    storyImage:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Sam", zh: "山姆" },
    caption: {
      en: "Rocket needed structure, training, and room to move.",
      zh: "Rocket 需要结构、训练和足够的活动空间。",
    },
    location: { en: "Shenzhen", zh: "深圳" },
  },
  {
    petId: "biscuit",
    storyImage:
      "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Ella", zh: "艾拉" },
    caption: {
      en: "Biscuit settled into short walks, cozy naps, and patient care.",
      zh: "Biscuit 适应了短散步、舒服午睡和耐心的照护。",
    },
    location: { en: "Guangzhou", zh: "广州" },
  },
  {
    petId: "nova",
    storyImage:
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "River", zh: "River" },
    caption: {
      en: "Nova found an adopter who loved outdoor time as much as she did.",
      zh: "Nova 找到了一个同样热爱户外的主人。",
    },
    location: { en: "Beijing", zh: "北京" },
  },
  {
    petId: "doudou",
    storyImage:
      "https://images.unsplash.com/photo-1513360371669-4adf7dd7df8f?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Yuki", zh: "由纪" },
    caption: {
      en: "DouDou went from street cat to the calmest lap companion.",
      zh: "豆豆从流浪猫变成了最安静的膝上伙伴。",
    },
    location: { en: "Wuhan", zh: "武汉" },
  },
  {
    petId: "mochi",
    storyImage:
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Leo", zh: "里奥" },
    caption: {
      en: "Mochi learned that playtime and naps can share the same schedule.",
      zh: "麻薯学会了游戏时间和午睡可以排在同一张日程表里。",
    },
    location: { en: "Chongqing", zh: "重庆" },
  },
  {
    petId: "cooper",
    storyImage:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Grace", zh: "格蕾丝" },
    caption: {
      en: "Cooper proved big dogs can be gentle roommates for a young family.",
      zh: "库珀证明了大狗也可以成为年轻家庭的温柔室友。",
    },
    location: { en: "Xi'an", zh: "西安" },
  },
  {
    petId: "tofu",
    storyImage:
      "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=1200&q=82",
    ownerName: { en: "Min", zh: "敏" },
    caption: {
      en: "Tofu needed patience — and found it in a quiet, steady home.",
      zh: "豆腐需要耐心，也在安静稳定的家找到了。",
    },
    location: { en: "Qingdao", zh: "青岛" },
  },
];

export function getPetStory(petId: string): PetStory | undefined {
  return petStories.find((story) => story.petId === petId);
}

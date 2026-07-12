import type { LocalizedText } from "../types";
import { pets } from "./pets";
import { getPetStory } from "./petStories";

export type PetBrowseProfile = {
  breed: LocalizedText;
  city: LocalizedText;
  photos: string[];
};

const profiles: Record<string, PetBrowseProfile> = {
  miso: {
    breed: { en: "Domestic Shorthair", zh: "中华田园猫" },
    city: { en: "Shanghai", zh: "上海" },
    photos: [
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1571566882372-1598d88abd90?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  juniper: {
    breed: { en: "Tabby Mix", zh: "虎斑混血" },
    city: { en: "Hangzhou", zh: "杭州" },
    photos: [
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1596854407944-bf87f6fdd46e?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  olive: {
    breed: { en: "Domestic Longhair", zh: "长毛家猫" },
    city: { en: "Suzhou", zh: "苏州" },
    photos: [
      "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1511044567668-c11acdc95e98?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  pepper: {
    breed: { en: "Persian Mix", zh: "波斯混血" },
    city: { en: "Nanjing", zh: "南京" },
    photos: [
      "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  maple: {
    breed: { en: "Beagle Mix", zh: "比格混血" },
    city: { en: "Chengdu", zh: "成都" },
    photos: [
      "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  rocket: {
    breed: { en: "Labrador Mix", zh: "拉布拉多混血" },
    city: { en: "Shenzhen", zh: "深圳" },
    photos: [
      "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  biscuit: {
    breed: { en: "Corgi Mix", zh: "柯基混血" },
    city: { en: "Guangzhou", zh: "广州" },
    photos: [
      "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  nova: {
    breed: { en: "Husky Mix", zh: "哈士奇混血" },
    city: { en: "Beijing", zh: "北京" },
    photos: [
      "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  doudou: {
    breed: { en: "Domestic Shorthair", zh: "中华田园猫" },
    city: { en: "Wuhan", zh: "武汉" },
    photos: [
      "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1513360371669-4adf7dd7df8f?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  mochi: {
    breed: { en: "British Shorthair Mix", zh: "英短混血" },
    city: { en: "Chongqing", zh: "重庆" },
    photos: [
      "https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  cooper: {
    breed: { en: "Golden Retriever Mix", zh: "金毛混血" },
    city: { en: "Xi'an", zh: "西安" },
    photos: [
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=1200&q=82",
    ],
  },
  tofu: {
    breed: { en: "Pomeranian Mix", zh: "博美混血" },
    city: { en: "Qingdao", zh: "青岛" },
    photos: [
      "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=1200&q=82",
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1200&q=82",
    ],
  },
};

export function getPetBrowseProfile(petId: string): PetBrowseProfile | undefined {
  const base = profiles[petId];
  if (base) {
    return base;
  }

  const pet = pets.find((item) => item.id === petId);
  const story = getPetStory(petId);
  if (!pet) {
    return undefined;
  }

  return {
    breed: {
      en: pet.species === "cat" ? "Mixed breed cat" : "Mixed breed dog",
      zh: pet.species === "cat" ? "混种猫" : "混种狗",
    },
    city: story?.location ?? { en: "Unknown", zh: "未知" },
    photos: [pet.image, ...(story ? [story.storyImage] : [])],
  };
}

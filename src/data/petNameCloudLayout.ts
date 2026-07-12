export type PetNameCloudItem = {
  key: string;
  petId: string;
  left: string;
  top: string;
  size: string;
  italic: boolean;
  driftDelay: number;
  pulseDelay: number;
};

/** Editorial name positions — loosely overlapping like a typographic wall. */
export const petNameCloudLayout: PetNameCloudItem[] = [
  { key: "miso-a", petId: "miso", left: "4%", top: "6%", size: "clamp(2.8rem, 7.2vw, 6.4rem)", italic: false, driftDelay: 0, pulseDelay: 0.2 },
  { key: "juniper-a", petId: "juniper", left: "34%", top: "2%", size: "clamp(2.2rem, 5.4vw, 4.8rem)", italic: true, driftDelay: 1.1, pulseDelay: 0.8 },
  { key: "olive-a", petId: "olive", left: "62%", top: "8%", size: "clamp(2.4rem, 6vw, 5.2rem)", italic: false, driftDelay: 0.4, pulseDelay: 1.4 },
  { key: "pepper-a", petId: "pepper", left: "78%", top: "18%", size: "clamp(1.8rem, 4.2vw, 3.6rem)", italic: true, driftDelay: 2.2, pulseDelay: 0.5 },
  { key: "maple-a", petId: "maple", left: "8%", top: "28%", size: "clamp(3rem, 8vw, 7rem)", italic: false, driftDelay: 1.6, pulseDelay: 1.8 },
  { key: "rocket-a", petId: "rocket", left: "42%", top: "24%", size: "clamp(2.6rem, 6.8vw, 5.8rem)", italic: true, driftDelay: 0.7, pulseDelay: 2.1 },
  { key: "biscuit-a", petId: "biscuit", left: "68%", top: "34%", size: "clamp(2.1rem, 5vw, 4.4rem)", italic: false, driftDelay: 2.8, pulseDelay: 1.1 },
  { key: "nova-a", petId: "nova", left: "22%", top: "46%", size: "clamp(2.9rem, 7.6vw, 6.2rem)", italic: true, driftDelay: 1.3, pulseDelay: 0.3 },
  { key: "miso-b", petId: "miso", left: "52%", top: "48%", size: "clamp(1.9rem, 4.6vw, 3.8rem)", italic: true, driftDelay: 3.1, pulseDelay: 2.4 },
  { key: "juniper-b", petId: "juniper", left: "76%", top: "52%", size: "clamp(2.5rem, 6.2vw, 5rem)", italic: false, driftDelay: 0.9, pulseDelay: 1.6 },
  { key: "maple-b", petId: "maple", left: "2%", top: "58%", size: "clamp(2rem, 4.8vw, 4rem)", italic: true, driftDelay: 2.4, pulseDelay: 0.9 },
  { key: "olive-b", petId: "olive", left: "30%", top: "66%", size: "clamp(2.3rem, 5.6vw, 4.6rem)", italic: false, driftDelay: 1.8, pulseDelay: 2.6 },
  { key: "pepper-b", petId: "pepper", left: "58%", top: "68%", size: "clamp(2.7rem, 6.6vw, 5.4rem)", italic: true, driftDelay: 0.2, pulseDelay: 1.2 },
  { key: "rocket-b", petId: "rocket", left: "84%", top: "72%", size: "clamp(1.7rem, 3.8vw, 3.2rem)", italic: false, driftDelay: 3.4, pulseDelay: 0.6 },
  { key: "biscuit-b", petId: "biscuit", left: "14%", top: "78%", size: "clamp(2.4rem, 5.8vw, 4.8rem)", italic: true, driftDelay: 2.0, pulseDelay: 2.0 },
  { key: "nova-b", petId: "nova", left: "44%", top: "82%", size: "clamp(2.2rem, 5.2vw, 4.2rem)", italic: false, driftDelay: 1.5, pulseDelay: 1.0 },
];

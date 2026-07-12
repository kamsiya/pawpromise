import { pets } from "../data/pets";

export type FamilyGridMember = {
  id: string;
  name: string;
  image: string;
  kind: "human" | "pet";
};

export const familyGridMembers: FamilyGridMember[] = [
  {
    id: "mom",
    name: "Mom",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80",
    kind: "human",
  },
  {
    id: "dad",
    name: "Dad",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    kind: "human",
  },
  {
    id: "miso",
    name: pets[0].name,
    image: pets[0].image,
    kind: "pet",
  },
  {
    id: "kid",
    name: "Tad",
    image: "https://images.unsplash.com/photo-1503454537845-60e0988ddb0e?auto=format&fit=crop&w=600&q=80",
    kind: "human",
  },
  {
    id: "maple",
    name: pets[4].name,
    image: pets[4].image,
    kind: "pet",
  },
  {
    id: "grandma",
    name: "Grandma",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80",
    kind: "human",
  },
];

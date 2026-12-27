import type {
  PerfumeCard,
  PerfumeWithRelations,
} from "@/modules/perfumes/types";

export const perfumeCardFixture = {
  id: "perfume-1",
  name: "Sauvage",
  slug: "sauvage",
  price: 100,
  discount: 20,
  rating: 4.5,
  reviewCount: 12,
  image: "/images/sauvage.png",
  stock: 8,
  remainingMl: 500,
  gender: "MALE",
  type: "DESIGNER",
  designer: { id: "designer-1", name: "Dior" },
} as unknown as PerfumeCard;

export const perfumeFixture = {
  ...perfumeCardFixture,
  description: "Una fragancia fresca y especiada.",
  decants: [
    {
      id: "decant-5",
      perfumeId: "perfume-1",
      ml: 5,
      price: 30,
      stock: 4,
      image: null,
    },
    {
      id: "decant-10",
      perfumeId: "perfume-1",
      ml: 10,
      price: 50,
      stock: 3,
      image: null,
    },
  ],
  accords: [],
  notes: [],
  season: null,
  timeOfDay: null,
  longevity: null,
  feeling: null,
  sillage: null,
  projection: null,
} as unknown as PerfumeWithRelations;

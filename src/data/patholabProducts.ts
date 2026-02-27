export const CATEGORIES = [
  "All",
  "Blood Tests",
  "Wellness",
  "COVID & Flu",
  "Hormones",
  "Vitamins",
] as const;

export type Category = (typeof CATEGORIES)[number];

export type Product = {
  id: string;
  name: string;
  category: Exclude<Category, "All">;
  price: number;
  turnaround: string;
  rating: number;
  tags: string[];
  description: string;
};

export const sampleProducts: Product[] = [
  {
    id: "cbc",
    name: "Complete Blood Count (CBC)",
    category: "Blood Tests",
    price: 29,
    turnaround: "Same day",
    rating: 4.8,
    tags: ["Popular", "Basics"],
    description: "A snapshot of overall health: red/white cells and platelets.",
  },
  {
    id: "lipid",
    name: "Lipid Profile",
    category: "Wellness",
    price: 39,
    turnaround: "Next day",
    rating: 4.7,
    tags: ["Heart"],
    description: "Cholesterol and triglycerides to assess cardiovascular risk.",
  },
  {
    id: "a1c",
    name: "HbA1c (Diabetes)",
    category: "Blood Tests",
    price: 35,
    turnaround: "Next day",
    rating: 4.6,
    tags: ["Metabolic"],
    description: "Average blood sugar over ~3 months; diabetes screening/monitoring.",
  },
  {
    id: "vitd",
    name: "Vitamin D (25-OH)",
    category: "Vitamins",
    price: 32,
    turnaround: "2 days",
    rating: 4.5,
    tags: ["Energy"],
    description: "Check Vitamin D status linked to bone health and immunity.",
  },
  {
    id: "thyroid",
    name: "Thyroid Panel (TSH, T3, T4)",
    category: "Hormones",
    price: 55,
    turnaround: "2 days",
    rating: 4.7,
    tags: ["Hormones"],
    description: "Evaluate thyroid function for fatigue, weight changes, and mood.",
  },
  {
    id: "covidflu",
    name: "COVID-19 + Flu A/B Rapid",
    category: "COVID & Flu",
    price: 49,
    turnaround: "Within hours",
    rating: 4.4,
    tags: ["Rapid"],
    description: "Quick combined screening for respiratory symptoms.",
  },
  {
    id: "wellnessplus",
    name: "Wellness Plus Package",
    category: "Wellness",
    price: 119,
    turnaround: "2–3 days",
    rating: 4.9,
    tags: ["Best value", "Bundle"],
    description: "Comprehensive panel: CBC, Lipids, Liver, Kidney, HbA1c.",
  },
  {
    id: "iron",
    name: "Iron Studies",
    category: "Blood Tests",
    price: 44,
    turnaround: "2 days",
    rating: 4.5,
    tags: ["Fatigue"],
    description: "Ferritin and iron markers to investigate anemia and low energy.",
  },
];
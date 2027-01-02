export type ProductCategoryId = "poultry" | "fish" | "dogs";

export const PRODUCT_CATEGORIES: {
  id: ProductCategoryId;
  label: string;
}[] = [
  { id: "poultry", label: "Poultry" },
  { id: "fish", label: "Fish" },
  { id: "dogs", label: "Dogs" },
];

export type ProductStockUnit = "birds" | "pieces" | "kg" | "puppies";

export type ProductOfferDefinition = {
  id: string;
  productSlug: string;
  displayName: string;
  category: ProductCategoryId;
  stockUnit: ProductStockUnit;
  unitPrice?: number;
  unitPricePerKg?: number;
  quantityUnit?: "bird" | "puppy" | "item";
  weights?: readonly { label: string; minKg?: number; maxKg?: number }[];
  priceOptions?: readonly { label: string; unitPrice: number }[];
  image?: string;
};

export const PRODUCT_OFFERS = [
  {
    id: "live-broiler",
    productSlug: "broilers",
    displayName: "Live Broiler",
    category: "poultry",
    stockUnit: "birds",
    unitPricePerKg: 6000,
    quantityUnit: "bird",
    weights: [
      { label: "2–2.5 kg", minKg: 2, maxKg: 2.5 },
      { label: "2.5–3 kg", minKg: 2.5, maxKg: 3 },
      { label: "3–3.5 kg", minKg: 3, maxKg: 3.5 },
    ],
  },
  {
    id: "processed-chicken",
    productSlug: "broilers",
    displayName: "Processed Chicken",
    category: "poultry",
    stockUnit: "birds",
    unitPricePerKg: 7000,
    quantityUnit: "bird",
    weights: [
      { label: "2–2.5 kg", minKg: 2, maxKg: 2.5 },
      { label: "2.5–3 kg", minKg: 2.5, maxKg: 3 },
      { label: "3–3.5 kg", minKg: 3, maxKg: 3.5 },
    ],
  },
  {
    id: "chicken-wings",
    productSlug: "broilers",
    displayName: "Chicken Wings",
    category: "poultry",
    stockUnit: "pieces",
    unitPricePerKg: 7500,
    quantityUnit: "item",
    image: "/Images/chicken-wings.png",
  },
  {
    id: "chicken-breast",
    productSlug: "broilers",
    displayName: "Chicken Breast",
    category: "poultry",
    stockUnit: "pieces",
    unitPricePerKg: 8000,
    quantityUnit: "item",
    image: "/Images/chicken-breast-current.png",
  },
  {
    id: "chicken-laps",
    productSlug: "broilers",
    displayName: "Chicken Laps",
    category: "poultry",
    stockUnit: "pieces",
    unitPricePerKg: 8000,
    quantityUnit: "item",
    image: "/Images/chicken-laps.png",
  },
  {
    id: "live-catfish",
    productSlug: "catfish",
    displayName: "Live Catfish",
    category: "fish",
    stockUnit: "kg",
    weights: [{ label: "500 g" }, { label: "1 kg" }, { label: "1.5–2 kg" }],
  },
  {
    id: "dried-catfish",
    productSlug: "catfish",
    displayName: "Dried Catfish",
    category: "fish",
    stockUnit: "kg",
    weights: [{ label: "500 g" }, { label: "1 kg" }],
    image: "/Images/dried-fish-20270102.png",
  },
  {
    id: "rottweiler-puppies",
    productSlug: "dogs",
    displayName: "Rottweiler Puppies",
    category: "dogs",
    stockUnit: "puppies",
    priceOptions: [
      { label: "Breed standard", unitPrice: 400000 },
      { label: "Pedigree", unitPrice: 800000 },
    ],
    quantityUnit: "puppy",
    image: "/Images/rottweiler-puppies.png",
  },
  {
    id: "boerboel-puppies",
    productSlug: "dogs",
    displayName: "Boerboel Puppies",
    category: "dogs",
    stockUnit: "puppies",
    priceOptions: [
      { label: "Breed standard", unitPrice: 400000 },
      { label: "Pedigree", unitPrice: 800000 },
    ],
    quantityUnit: "puppy",
    image: "/Images/boerboel-puppies.png",
  },
] as const satisfies readonly ProductOfferDefinition[];

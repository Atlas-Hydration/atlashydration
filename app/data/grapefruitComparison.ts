export const grapefruitTotalMg = 1_600;
export const grapefruitTotal = `${grapefruitTotalMg.toLocaleString("en-US")} mg`;
export const electrolyteBasis = "Atlas: reported total. Other brands: sum of listed minerals.";

export const comparisonProducts = [
  { name: "Atlas", flavor: "Grapefruit Zest", sodium: 600, potassium: 500, magnesium: 200, sugar: 0, vitaminC: 90, bVitamins: 4, vitamins: "C · B3 · B5 · B6 · B12" },
  { name: "LMNT", flavor: "Grapefruit Salt", sodium: 1000, potassium: 200, magnesium: 60, sugar: 0, vitaminC: null, bVitamins: null, vitamins: null },
  { name: "Promix", flavor: "Unsweetened Grapefruit", sodium: 1000, potassium: 200, magnesium: 60, sugar: 0, vitaminC: 100, bVitamins: null, vitamins: "C" },
  { name: "Liquid I.V. Original", flavor: "Lemon Lime", sodium: 560, potassium: 370, magnesium: null, sugar: 11, vitaminC: 62, bVitamins: 4, vitamins: "C · B3 · B5 · B6 · B12" },
] as const;

export const electrolyteAmounts = comparisonProducts.map(product =>
  product.name === "Atlas" ? grapefruitTotalMg : product.sodium + product.potassium + (product.magnesium ?? 0),
);

export const comparisonMatrix = [
  { name: "Electrolytes", unit: "mg", values: electrolyteAmounts },
  { name: "Potassium", unit: "mg", values: comparisonProducts.map(p => p.potassium) },
  { name: "Magnesium", unit: "mg", values: comparisonProducts.map(p => p.magnesium) },
  { name: "Sodium", unit: "mg", values: comparisonProducts.map(p => p.sodium) },
  { name: "Total sugars", unit: "g", values: comparisonProducts.map(p => p.sugar) },
  { name: "Vitamin C", unit: "mg", values: comparisonProducts.map(p => p.vitaminC) },
  { name: "B vitamins listed", unit: "", values: comparisonProducts.map(p => p.bVitamins) },
] as const;

export function formatComparisonAmount(value: number | null, unit: string) {
  return value === null ? "Not listed" : `${value.toLocaleString("en-US")}${unit ? " " + unit : ""}`;
}

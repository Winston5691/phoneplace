import type { Product } from "../types/product";

const tabletBrands = [
  "Samsung",
  "Apple",
  "Lenovo",
  "Huawei",
  "Xiaomi",
  "Nokia",
];

const tabletModels = [
  "Galaxy Tab A9",
  "Galaxy Tab S9",
  "Galaxy Tab S9 FE",
  "iPad 10th Gen",
  "iPad Air M2",
  "iPad Pro 11 M2",
  "Tab M10",
  "Tab P11",
  "MatePad 11",
  "Redmi Pad",
  "Redmi Pad SE",
  "T20",
];

export const tabletProducts: Product[] = Array.from(
  { length: 50 },
  (_, index): Product => {
    const brand = tabletBrands[index % tabletBrands.length];
    const model = tabletModels[index % tabletModels.length];
    const idBase = `${brand}-${model}`.toLowerCase().replace(/\s+/g, "-");
    const storage = index % 2 === 0 ? "64GB" : "128GB";
    const ram = index % 3 === 0 ? "4GB" : index % 3 === 1 ? "6GB" : "8GB";

    const basePrice =
      brand === "Apple"
        ? 80000
        : brand === "Samsung"
        ? 60000
        : 35000;

    const price = basePrice + (index % 4) * 4000;
    const originalPrice = price + 6000;

    const tags: Product["tags"] = [
      "sale",
      ...(index % 5 === 0 ? (["new"] as const) : []),
      ...(brand === "Samsung" ? (["samsung"] as const) : []),
    ];

    const descriptions = [
      `Portable ${brand} ${model} with ${ram} RAM and ${storage} storage.\nGreat for study, streaming, and browsing.\nOfficial warranty.\nDelivery across Kenya.`,
      `Versatile tablet: ${brand} ${model}.\nCrisp display, long battery.\nPerfect for students and families.\nBrand new.\nLipa pole pole available.`,
      `${brand} ${model} — ${ram} / ${storage}.\nWork and play on a big screen.\n1-year warranty.\nFree nationwide delivery.`,
      `Premium tablet with vibrant display.\n${brand} ${model} for entertainment and productivity.\nSame-day dispatch.\nPay in installments.`,
      `Get the ${brand} ${model} with ${ram} and ${storage}.\nLightweight, powerful.\nOfficial warranty.\nWe deliver to all counties.`,
    ];

    return {
      id: `${idBase}-${storage.toLowerCase()}-${index}`,
      name: `${brand} ${model} (${ram} / ${storage})`,
      description: descriptions[index % descriptions.length],
      brand,
      category: "Tablet",
      price,
      originalPrice,
      badge:
        index % 3 === 0
          ? "Student Offer"
          : index % 3 === 1
          ? "Entertainment"
          : "Work & Play",
      isNew: index % 5 === 0,
      isOnSale: true,
      imageUrl: `/products/tablets/tablet-${(index % 5) + 1}.jpg`,
      section: "Tablets",
      tags,
    };
  },
);


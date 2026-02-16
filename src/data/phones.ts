import type { Product } from "../types/product";

// Kenyan market: popular brands and models with KSh pricing (2024–2025)
const phoneEntries: { brand: string; model: string; basePriceKSh: number }[] = [
  { brand: "Apple", model: "iPhone 14 Pro Max", basePriceKSh: 185000 },
  { brand: "Apple", model: "iPhone 14 Pro", basePriceKSh: 165000 },
  { brand: "Apple", model: "iPhone 15", basePriceKSh: 135000 },
  { brand: "Apple", model: "iPhone 15 Plus", basePriceKSh: 155000 },
  { brand: "Apple", model: "iPhone 15 Pro", basePriceKSh: 195000 },
  { brand: "Apple", model: "iPhone 15 Pro Max", basePriceKSh: 215000 },
  { brand: "Apple", model: "iPhone 14", basePriceKSh: 115000 },
  { brand: "Apple", model: "iPhone 14 Plus", basePriceKSh: 125000 },
  { brand: "Apple", model: "iPhone 13", basePriceKSh: 95000 },
  { brand: "Samsung", model: "Galaxy S24 Ultra", basePriceKSh: 165000 },
  { brand: "Samsung", model: "Galaxy S24", basePriceKSh: 115000 },
  { brand: "Samsung", model: "Galaxy S24+", basePriceKSh: 135000 },
  { brand: "Samsung", model: "Galaxy S23 FE", basePriceKSh: 75000 },
  { brand: "Samsung", model: "Galaxy A55 5G", basePriceKSh: 52000 },
  { brand: "Samsung", model: "Galaxy A35 5G", basePriceKSh: 45000 },
  { brand: "Samsung", model: "Galaxy A25", basePriceKSh: 38000 },
  { brand: "Samsung", model: "Galaxy A15", basePriceKSh: 28000 },
  { brand: "Tecno", model: "Camon 30 Pro", basePriceKSh: 42000 },
  { brand: "Tecno", model: "Camon 20", basePriceKSh: 32000 },
  { brand: "Tecno", model: "Spark 20 Pro", basePriceKSh: 22000 },
  { brand: "Tecno", model: "Spark 20", basePriceKSh: 18500 },
  { brand: "Tecno", model: "Hot 40 Pro", basePriceKSh: 24500 },
  { brand: "Tecno", model: "Hot 40", basePriceKSh: 19500 },
  { brand: "Tecno", model: "Pova 5", basePriceKSh: 26500 },
  { brand: "Infinix", model: "Note 40", basePriceKSh: 38000 },
  { brand: "Infinix", model: "Note 30", basePriceKSh: 28500 },
  { brand: "Infinix", model: "Hot 40i", basePriceKSh: 17500 },
  { brand: "Infinix", model: "Hot 40", basePriceKSh: 20500 },
  { brand: "Infinix", model: "Zero 30", basePriceKSh: 35000 },
  { brand: "Infinix", model: "Smart 8", basePriceKSh: 12500 },
  { brand: "Xiaomi", model: "Redmi Note 13 Pro", basePriceKSh: 42000 },
  { brand: "Xiaomi", model: "Redmi Note 13", basePriceKSh: 32000 },
  { brand: "Xiaomi", model: "Redmi 13C", basePriceKSh: 19500 },
  { brand: "Xiaomi", model: "Poco X6 Pro", basePriceKSh: 48000 },
  { brand: "Xiaomi", model: "Poco M6", basePriceKSh: 24500 },
  { brand: "Oppo", model: "Reno 11 F", basePriceKSh: 45000 },
  { brand: "Oppo", model: "A79", basePriceKSh: 28500 },
  { brand: "Oppo", model: "A59", basePriceKSh: 22500 },
  { brand: "Vivo", model: "V30", basePriceKSh: 52000 },
  { brand: "Vivo", model: "Y36", basePriceKSh: 26500 },
  { brand: "Vivo", model: "Y27", basePriceKSh: 23500 },
  { brand: "Realme", model: "C67", basePriceKSh: 28500 },
  { brand: "Realme", model: "C55", basePriceKSh: 22500 },
  { brand: "Realme", model: "Narzo 60", basePriceKSh: 32000 },
  { brand: "Nokia", model: "G42", basePriceKSh: 24500 },
  { brand: "Nokia", model: "C32", basePriceKSh: 18500 },
  { brand: "Huawei", model: "Nova 12i", basePriceKSh: 38000 },
  { brand: "Huawei", model: "Y70", basePriceKSh: 22500 },
];

const storageOptions = ["64GB", "128GB", "256GB", "512GB"];
const ramOptions = ["4GB", "6GB", "8GB", "12GB"];

function getPhoneImageSlug(_brand: string, _model: string, index: number): string {
  return `phone-${(index % 5) + 1}`;
}

export const phoneProducts: Product[] = Array.from({ length: 50 }, (_, index): Product => {
  const entry = phoneEntries[index % phoneEntries.length];
  const storage = storageOptions[index % storageOptions.length];
  const ram = ramOptions[index % ramOptions.length];
  const idBase = `${entry.brand}-${entry.model}`.toLowerCase().replace(/\s+/g, "-");
  const price = entry.basePriceKSh + (index % 7) * 2500;
  const originalPrice = price + 4000;
  const slug = getPhoneImageSlug(entry.brand, entry.model, index);

  const tags: Product["tags"] = [
    "sale",
    ...(index % 4 === 0 ? (["new"] as const) : []),
    ...(entry.brand === "Samsung" ? (["samsung"] as const) : []),
  ];

  const descriptions = [
    `Premium smartphone with vibrant display, ${storage} storage and ${ram} RAM.\nDual SIM, long battery life.\nOfficial warranty.\nFree delivery across Kenya.\nLipa pole pole available.`,
    `${entry.brand} ${entry.model}: crisp display, great camera, and reliable performance.\nBrand new, sealed box.\nCountrywide delivery.\nPay in installments.`,
    `Latest ${entry.brand} ${entry.model} — ${storage} storage, ${ram} RAM.\nPerfect for work and play.\n1-year warranty.\nSame-day dispatch in Nairobi.`,
    `Get the ${entry.brand} ${entry.model} with ${storage} and ${ram}.\nFast charging, fingerprint unlock.\nTrusted seller.\nDelivery to all counties.`,
    `Smart buy: ${entry.brand} ${entry.model}.\nBig screen, smooth performance, dual SIM.\nOfficial warranty.\nWe deliver nationwide.`,
  ];
  return {
    id: `${idBase}-${storage.toLowerCase()}-${index}`,
    name: `${entry.brand} ${entry.model} (${ram} / ${storage})`,
    description: descriptions[index % descriptions.length],
    brand: entry.brand,
    category: "Smartphone",
    price,
    originalPrice,
    badge:
      entry.brand === "Samsung"
        ? "Samsung Offer"
        : index % 3 === 0
          ? "Hot Deal"
          : "Best Seller",
    isNew: index % 4 === 0,
    isOnSale: true,
    imageUrl: `/products/phones/${slug}.jpg`,
    section: "Phones",
    tags,
  };
});

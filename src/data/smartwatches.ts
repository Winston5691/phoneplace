import type { Product } from "../types/product";

// Kenyan market: smartwatches & fitness bands, KSh
const watchEntries: { brand: string; model: string; basePriceKSh: number }[] = [
  { brand: "Apple", model: "Watch Series 9", basePriceKSh: 65000 },
  { brand: "Apple", model: "Watch Ultra 2", basePriceKSh: 125000 },
  { brand: "Apple", model: "Watch SE 2", basePriceKSh: 42000 },
  { brand: "Samsung", model: "Galaxy Watch6", basePriceKSh: 45000 },
  { brand: "Samsung", model: "Galaxy Watch6 Classic", basePriceKSh: 55000 },
  { brand: "Samsung", model: "Galaxy Fit3", basePriceKSh: 12000 },
  { brand: "Samsung", model: "Galaxy Watch4", basePriceKSh: 32000 },
  { brand: "Xiaomi", model: "Redmi Watch 3", basePriceKSh: 9500 },
  { brand: "Xiaomi", model: "Mi Band 8", basePriceKSh: 6500 },
  { brand: "Amazfit", model: "GTR 4", basePriceKSh: 22000 },
  { brand: "Amazfit", model: "GTS 4 Mini", basePriceKSh: 18500 },
  { brand: "Amazfit", model: "Bip 5", basePriceKSh: 9500 },
  { brand: "Huawei", model: "Watch GT 4", basePriceKSh: 35000 },
  { brand: "Huawei", model: "Band 8", basePriceKSh: 8500 },
  { brand: "Oraimo", model: "Watch Pro 3", basePriceKSh: 12000 },
  { brand: "Oraimo", model: "Free 2", basePriceKSh: 7500 },
  { brand: "Noise", model: "ColorFit Pro 5", basePriceKSh: 9500 },
  { brand: "Realme", model: "Watch 3", basePriceKSh: 15000 },
  { brand: "Tecno", model: "Watch 2", basePriceKSh: 8500 },
];

function getWatchImageSlug(_brand: string, _model: string, index: number): string {
  return `watch-${(index % 5) + 1}`;
}

export const smartwatchProducts: Product[] = Array.from({ length: 50 }, (_, index): Product => {
  const entry = watchEntries[index % watchEntries.length];
  const idBase = `${entry.brand}-${entry.model}`.toLowerCase().replace(/\s+/g, "-");
  const price = entry.basePriceKSh + (index % 4) * 2000;
  const originalPrice = price + 4000;
  const slug = getWatchImageSlug(entry.brand, entry.model, index);

  const tags: Product["tags"] = [
    "sale",
    ...(index % 4 === 0 ? (["new"] as const) : []),
    ...(entry.brand === "Samsung" ? (["samsung"] as const) : []),
  ];

  const descriptions = [
    `Track fitness, heart rate, and sleep with ${entry.brand} ${entry.model}.\nWater-resistant, long battery.\nOfficial warranty.\nDelivery across Kenya.`,
    `${entry.brand} ${entry.model}: smart notifications, health monitoring, and stylish design.\nBrand new.\nLipa pole pole available.`,
    `Stay connected and fit.\n${entry.brand} ${entry.model} with multiple sport modes and GPS.\n1-year warranty.\nNationwide delivery.`,
    `Premium smartwatch for an active lifestyle.\n${entry.brand} ${entry.model} — AMOLED display, fast charging.\nSame-day dispatch.`,
    `Get the ${entry.brand} ${entry.model} for calls, music, and health tracking.\nLightweight, durable.\nOfficial warranty.\nWe deliver countrywide.`,
  ];

  return {
    id: `${idBase}-${index}`,
    name: `${entry.brand} ${entry.model}`,
    description: descriptions[index % descriptions.length],
    brand: entry.brand,
    category: "Smart Watch",
    price,
    originalPrice,
    badge:
      index % 3 === 0 ? "Fitness & Health" : index % 3 === 1 ? "AMOLED Display" : "Long Battery",
    isNew: index % 4 === 0,
    isOnSale: true,
    imageUrl: `/products/smartwatches/${slug}.jpg`,
    section: "Smart Watches",
    tags,
  };
});

import type { Product } from "../types/product";

const audioBrands = [
  "JBL",
  "Sony",
  "Anker",
  "Apple",
  "Beats",
  "Samsung",
];

const audioModels = [
  "Flip 6",
  "Charge 5",
  "Xtreme 4",
  "Soundcore 3",
  "Soundcore Motion+",
  "Galaxy Buds FE",
  "Galaxy Buds2 Pro",
  "AirPods 3",
  "AirPods Pro 2",
  "Beats Studio 3",
  "Beats Solo 4",
];

export const audioProducts: Product[] = Array.from(
  { length: 50 },
  (_, index): Product => {
    const brand = audioBrands[index % audioBrands.length];
    const model = audioModels[index % audioModels.length];
    const idBase = `${brand}-${model}`.toLowerCase().replace(/\s+/g, "-");

    const isBuds =
      model.toLowerCase().includes("buds") ||
      model.toLowerCase().includes("airpods");

    const category = isBuds ? "Buds" : "Speaker";

    const basePrice =
      brand === "Apple" || brand === "Beats"
        ? 35000
        : brand === "Sony"
        ? 28000
        : 18000;

    const price = basePrice + (index % 4) * 2000;
    const originalPrice = price + 4000;

    const tags: Product["tags"] = [
      "sale",
      ...(index % 5 === 0 ? (["new"] as const) : []),
      ...(brand === "Samsung" ? (["samsung"] as const) : []),
    ];

    const descriptions = [
      `Premium ${brand} ${model}.\nCrystal-clear sound, long battery.\nPerfect for music and calls.\nOfficial warranty.\nDelivery across Kenya.`,
      `${brand} ${model}: immersive audio and comfortable fit.\nBrand new, sealed.\nLipa pole pole available.`,
      `Experience great sound with ${brand} ${model}.\n${isBuds ? "Active noise cancellation." : "Powerful bass and portability."}\n1-year warranty.\nNationwide delivery.`,
      `Top-tier audio for everyday use.\n${brand} ${model} — trusted quality.\nSame-day dispatch.\nPay in installments.`,
      `Get the ${brand} ${model}.\nSuperior sound and build.\nOfficial warranty.\nWe deliver to all counties.`,
    ];

    return {
      id: idBase,
      name: `${brand} ${model}`,
      description: descriptions[index % descriptions.length],
      brand,
      category,
      price,
      originalPrice,
      badge: isBuds ? "Noise Cancelling" : "Deep Bass",
      isNew: index % 5 === 0,
      isOnSale: true,
      imageUrl: `/products/audio/audio-${(index % 5) + 1}.jpg`,
      section: "Audio",
      tags,
    };
  },
);


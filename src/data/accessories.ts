import type { Product } from "../types/product";

// Kenyan market: phone/laptop accessories, KSh
const accessoryEntries: { brand: string; product: string; basePriceKSh: number }[] = [
  { brand: "Samsung", product: "25W Fast Charger", basePriceKSh: 2500 },
  { brand: "Samsung", product: "45W Super Fast Charger", basePriceKSh: 4500 },
  { brand: "Apple", product: "20W USB-C Adapter", basePriceKSh: 4500 },
  { brand: "Apple", product: "MagSafe Charger", basePriceKSh: 7500 },
  { brand: "Baseus", product: "65W GaN Charger", basePriceKSh: 5500 },
  { brand: "Baseus", product: "100W USB-C Cable", basePriceKSh: 1200 },
  { brand: "Anker", product: "PowerCore 20,000mAh", basePriceKSh: 6500 },
  { brand: "Anker", product: "Nano II 45W", basePriceKSh: 5500 },
  { brand: "Oraimo", product: "2-in-1 Cable", basePriceKSh: 800 },
  { brand: "Oraimo", product: "Power Bank 20,000mAh", basePriceKSh: 4500 },
  { brand: "Oraimo", product: "Car Charger 30W", basePriceKSh: 1500 },
  { brand: "Ugreen", product: "100W 4-Port Charger", basePriceKSh: 8500 },
  { brand: "Ugreen", product: "USB-C to HDMI Cable", basePriceKSh: 2500 },
  { brand: "Spigen", product: "Silicone Case", basePriceKSh: 3500 },
  { brand: "Spigen", product: "Clear Case", basePriceKSh: 3200 },
  { brand: "Spigen", product: "Screen Protector", basePriceKSh: 1500 },
  { brand: "Infinix", product: "XPad Case", basePriceKSh: 1200 },
  { brand: "Tecno", product: "Silicone Case", basePriceKSh: 950 },
  { brand: "JBL", product: "Clip 4 Speaker", basePriceKSh: 5500 },
  { brand: "JBL", product: "Tune Flex Earbuds", basePriceKSh: 4500 },
  { brand: "Generic", product: "Wireless Earbuds", basePriceKSh: 1500 },
  { brand: "Generic", product: "Bluetooth Speaker", basePriceKSh: 2500 },
  { brand: "Generic", product: "Phone Stand", basePriceKSh: 800 },
  { brand: "Generic", product: "Laptop Bag", basePriceKSh: 3500 },
  { brand: "Generic", product: "USB Hub 4-in-1", basePriceKSh: 2200 },
];

function getAccessoryImageSlug(_brand: string, _product: string, index: number): string {
  return `accessory-${(index % 5) + 1}`;
}

export const accessoryProducts: Product[] = Array.from({ length: 50 }, (_, index): Product => {
  const entry = accessoryEntries[index % accessoryEntries.length];
  const idBase = `${entry.brand}-${entry.product}`.toLowerCase().replace(/\s+/g, "-");
  const price = entry.basePriceKSh + (index % 5) * 200;
  const originalPrice = price + 500;
  const slug = getAccessoryImageSlug(entry.brand, entry.product, index);

  const tags: Product["tags"] = [
    "sale",
    ...(index % 5 === 0 ? (["new"] as const) : []),
    ...(entry.brand === "Samsung" ? (["samsung"] as const) : []),
  ];

  const descriptions = [
    `Genuine ${entry.brand} ${entry.product}.\nFast, safe charging for your devices.\nOfficial or certified.\nFree delivery in Kenya.`,
    `${entry.brand} ${entry.product}: reliable and durable.\nPerfect companion for your phone or laptop.\nBrand new.\nLipa pole pole available.`,
    `Keep your devices powered and protected.\n${entry.brand} ${entry.product} — trusted quality.\n1-year warranty.\nNationwide delivery.`,
    `Premium accessory for everyday use.\n${entry.brand} ${entry.product}.\nSame-day dispatch in Nairobi.\nPay in installments.`,
    `Get the ${entry.brand} ${entry.product}.\nQuality you can trust.\nOfficial warranty.\nWe deliver to all counties.`,
  ];

  return {
    id: `${idBase}-${index}`,
    name: `${entry.brand} ${entry.product}`,
    description: descriptions[index % descriptions.length],
    brand: entry.brand,
    category: "Accessory",
    price,
    originalPrice,
    badge:
      entry.product.includes("Case") || entry.product.includes("Protector")
        ? "Protective"
        : "Fast Charge",
    isNew: index % 5 === 0,
    isOnSale: true,
    imageUrl: `/products/accessories/${slug}.jpg`,
    section: "Accessories",
    tags,
  };
});

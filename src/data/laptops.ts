import type { Product } from "../types/product";

// Kenyan market: laptops with KSh pricing (2024–2025)
const laptopEntries: { brand: string; model: string; basePriceKSh: number }[] = [
  { brand: "Apple", model: "MacBook Air M2", basePriceKSh: 165000 },
  { brand: "Apple", model: "MacBook Air M3", basePriceKSh: 195000 },
  { brand: "Apple", model: "MacBook Pro 14 M3", basePriceKSh: 285000 },
  { brand: "Apple", model: "MacBook Pro 14 M2", basePriceKSh: 245000 },
  { brand: "HP", model: "ProBook 450 G10", basePriceKSh: 95000 },
  { brand: "HP", model: "EliteBook 840 G10", basePriceKSh: 165000 },
  { brand: "HP", model: "Pavilion 15", basePriceKSh: 85000 },
  { brand: "HP", model: "Victus 16", basePriceKSh: 115000 },
  { brand: "Dell", model: "Inspiron 15", basePriceKSh: 75000 },
  { brand: "Dell", model: "XPS 13", basePriceKSh: 155000 },
  { brand: "Dell", model: "Latitude 5440", basePriceKSh: 125000 },
  { brand: "Dell", model: "Vostro 3520", basePriceKSh: 65000 },
  { brand: "Lenovo", model: "ThinkPad E14", basePriceKSh: 95000 },
  { brand: "Lenovo", model: "ThinkPad T14", basePriceKSh: 145000 },
  { brand: "Lenovo", model: "IdeaPad 3", basePriceKSh: 62000 },
  { brand: "Lenovo", model: "IdeaPad Gaming 3", basePriceKSh: 105000 },
  { brand: "Asus", model: "VivoBook 15", basePriceKSh: 72000 },
  { brand: "Asus", model: "TUF Gaming A15", basePriceKSh: 135000 },
  { brand: "Asus", model: "ROG Strix G16", basePriceKSh: 185000 },
  { brand: "Acer", model: "Aspire 3", basePriceKSh: 58000 },
  { brand: "Acer", model: "Swift 3", basePriceKSh: 85000 },
  { brand: "Acer", model: "Nitro 5", basePriceKSh: 125000 },
  { brand: "Microsoft", model: "Surface Laptop 5", basePriceKSh: 165000 },
  { brand: "Microsoft", model: "Surface Pro 9", basePriceKSh: 195000 },
  { brand: "Samsung", model: "Galaxy Book3", basePriceKSh: 115000 },
  { brand: "Samsung", model: "Galaxy Book2 Pro", basePriceKSh: 145000 },
  { brand: "Huawei", model: "MateBook D16", basePriceKSh: 95000 },
  { brand: "Huawei", model: "MateBook X Pro", basePriceKSh: 185000 },
  { brand: "MSI", model: "Modern 15", basePriceKSh: 85000 },
  { brand: "MSI", model: "Cyborg 15", basePriceKSh: 155000 },
  { brand: "MSI", model: "Raider GE78", basePriceKSh: 285000 },
];

const ramOptions = ["8GB", "16GB", "32GB"];
const storageOptions = ["256GB SSD", "512GB SSD", "1TB SSD"];

function getLaptopImageSlug(_brand: string, _model: string, index: number): string {
  return `laptop-${(index % 5) + 1}`;
}

export const laptopProducts: Product[] = Array.from({ length: 50 }, (_, index): Product => {
  const entry = laptopEntries[index % laptopEntries.length];
  const ram = ramOptions[index % ramOptions.length];
  const storage = storageOptions[index % storageOptions.length];
  const idBase = `${entry.brand}-${entry.model}`.toLowerCase().replace(/\s+/g, "-");
  const price = entry.basePriceKSh + (index % 5) * 5000;
  const originalPrice = price + 12000;
  const slug = getLaptopImageSlug(entry.brand, entry.model, index);

  const tags: Product["tags"] = [
    "sale",
    ...(index % 4 === 0 ? (["new"] as const) : []),
  ];

  const descriptions = [
    `Powerful ${entry.brand} ${entry.model} with ${ram} RAM and ${storage}.\nIdeal for work, study, and entertainment.\nOfficial warranty.\nFree delivery in Kenya.`,
    `${entry.brand} ${entry.model}: ${ram} memory, ${storage} storage.\nLightweight design, long battery.\nBrand new.\nLipa pole pole available.`,
    `Premium laptop for professionals and students.\n${entry.brand} ${entry.model} — ${ram}, ${storage}.\n1-year warranty.\nNationwide delivery.`,
    `Get the ${entry.brand} ${entry.model} with ${ram} and ${storage}.\nFast performance, HD display.\nSame-day dispatch.\nPay in installments.`,
    `Reliable ${entry.brand} ${entry.model}.\nPerfect for office, coding, or streaming.\n${ram} / ${storage}.\nOfficial warranty.\nDelivery countrywide.`,
  ];
  return {
    id: `${idBase}-${storage.toLowerCase().replace(/\s+/g, "-")}-${index}`,
    name: `${entry.brand} ${entry.model} (${ram} / ${storage})`,
    description: descriptions[index % descriptions.length],
    brand: entry.brand,
    category: "Laptop",
    price,
    originalPrice,
    badge:
      index % 3 === 0 ? "Office Ready" : index % 3 === 1 ? "Creator Laptop" : "Gaming Beast",
    isNew: index % 4 === 0,
    isOnSale: true,
    imageUrl: `/products/laptops/${slug}.jpg`,
    section: "Laptops",
    tags,
  };
});

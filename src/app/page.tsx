"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { HiCheckCircle } from "react-icons/hi";
import { HiTruck, HiShieldCheck, HiBadgeCheck, HiStar } from "react-icons/hi";
import type { Product, ProductTag, NavCategoryId } from "../types/product";
import { phoneProducts } from "../data/phones";
import { tabletProducts } from "../data/tablets";
import { laptopProducts } from "../data/laptops";
import { accessoryProducts } from "../data/accessories";
import { smartwatchProducts } from "../data/smartwatches";
import { audioProducts } from "../data/audio";
import { useCart } from "../contexts/CartContext";

const products: Product[] = [
  ...phoneProducts,
  ...tabletProducts,
  ...laptopProducts,
  ...accessoryProducts,
  ...smartwatchProducts,
  ...audioProducts,
];

const tabs: { id: ProductTag | "all"; label: string }[] = [
  { id: "new", label: "New Products" },
  { id: "sale", label: "On Sale!!" },
  { id: "samsung", label: "Samsung Sale" },
  { id: "all", label: "All Products" },
];

const promoSlides = [
  {
    id: "valentines",
    label: "Valentine's Day Offer",
    src: "/banners/valentines.png",
    alt: "Valentine's Day phone and accessories offer banner with free accessories",
  },
  {
    id: "black-friday",
    label: "Black Friday",
    src: "/banners/black-friday.png",
    alt: "Black Friday deals banner with phones and laptops and up to 40% off",
  },
  {
    id: "back-to-school",
    label: "Back to School",
    src: "/banners/back-to-school.png",
    alt: "Back to school offers banner with laptops, tablets and headphones for students in Kenya",
  },
] as const;

export default function Home() {
  const [activeTab, setActiveTab] = useState<ProductTag | "all">("new");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [selectedSection, setSelectedSection] = useState<NavCategoryId>("Phones");
  const { addToCart, getTotalItems } = useCart();
  const [promoIndex, setPromoIndex] = useState(0);

  const brands = useMemo(
    () => ["all", ...Array.from(new Set(products.map((p) => p.brand)))],
    []
  );


  // const brands = useMemo(
  //   () => ["all", ...Array.from(new Set(products.map((p) => p.brand)))],
  //   []
  // );
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      if (selectedSection === "Samsung Offers") {
        if (product.brand !== "Samsung") return false;
      } else if (selectedSection && product.section !== selectedSection) {
        return false;
      }

      if (activeTab !== "all" && !product.tags.includes(activeTab)) {
        return false;
      }

      if (
        selectedBrand !== "all" &&
        product.brand.toLowerCase() !== selectedBrand.toLowerCase()
      ) {
        return false;
      }

      if (!searchTerm.trim()) return true;

      const term = searchTerm.toLowerCase();
      return (
        product.name.toLowerCase().includes(term) ||
        product.brand.toLowerCase().includes(term)
      );
    });
  }, [activeTab, searchTerm, selectedBrand, selectedSection]);

  useEffect(() => {
    if (promoSlides.length <= 1) return;
    const id = setInterval(() => {
      setPromoIndex((prev) => (prev + 1) % promoSlides.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  const getPlaceholderGradient = (product: Product) => {
    const gradients = [
      "from-sky-500 to-blue-600",
      "from-emerald-500 to-teal-600",
      "from-amber-400 to-orange-500",
      "from-indigo-500 to-violet-600",
      "from-slate-500 to-slate-700",
    ];
    const index = Math.abs(product.id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0)) % gradients.length;
    return gradients[index];
  };

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-hidden">
      {/* Top bar */}
      <div className="w-full bg-slate-900 text-slate-100 text-xs">
        <div className="flex w-full items-center justify-between px-4 py-2">
          <span>Phones, Tablets & Accessories in Kenya</span>
          <div className="flex items-center gap-4">
            <span>Call: 0717505062</span>
            <span className="hidden sm:inline">Whatsapp: 0717505062</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="w-full bg-white shadow-sm">
        <div className="flex w-full flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/limart-logo.png"
              alt="Limart Ventures Limited Kenya"
              width={160}
              height={40}
              className="h-12 w-auto shrink-0 object-contain"
              priority
            />
            <div>
              <div className="text-lg font-bold uppercase tracking-tight text-slate-900">
                Limart Ventures Limited Kenya
              </div>
              <div className="text-xs text-slate-500">
                Trusted Phones & Accessories
              </div>
            </div>
          </div>

          <div className="flex-1 md:max-w-xl">
            <div className="flex items-stretch overflow-hidden rounded-md border border-slate-200 bg-white text-sm shadow-sm">
              <input
                type="text"
                placeholder="Search phone, brand or accessory..."
                className="w-full px-3 py-2 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button className="bg-orange-500 px-4 text-xs font-semibold uppercase tracking-wide text-white hover:bg-orange-600">
                Search
              </button>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs md:text-sm">
            <div className="text-right">
              <div className="font-semibold text-slate-800">Visit our Shop</div>
              <div className="text-slate-500">Online Shopping Mall</div>
            </div>
            <Link
              href="/cart"
              className="rounded-md border border-orange-500 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-orange-600 hover:bg-orange-50 transition"
            >
              View Cart ({getTotalItems()})
            </Link>
          </div>
        </div>

        {/* Category nav */}
        <nav className="border-t border-slate-100 bg-slate-50">
          <div className="flex w-full gap-3 overflow-x-auto px-4 py-2 text-xs font-semibold uppercase tracking-wide text-slate-700">
            {(
              [
                "Phones",
                "Tablets",
                "Laptops",
                "Accessories",
                "Smart Watches",
                "Audio",
                "Samsung Offers",
              ] as NavCategoryId[]
            ).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedSection(category);
                  setActiveTab("all");
                }}
                className={`whitespace-nowrap rounded px-3 py-1 transition ${
                  selectedSection === category
                    ? "bg-orange-500 text-white shadow-sm"
                    : "bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </nav>
      </header>

      {/* Main content */}
      <main className="flex w-full flex-col gap-6 px-4 py-6 md:flex-row">
        {/* Left sidebar */}
        <aside className="w-full shrink-0 space-y-4 md:w-64">
          <section className="rounded-md bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Shop by brand
            </h2>
            <div className="flex flex-wrap gap-2 text-xs">
              {brands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand)}
                  className={`rounded-full border px-3 py-1 ${
                    selectedBrand === brand
                      ? "border-orange-500 bg-orange-50 text-orange-600"
                      : "border-slate-200 text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {brand === "all" ? "All Brands" : brand}
                </button>
              ))}
            </div>
          </section>

          <section className="rounded-md bg-white p-4 shadow-sm">
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Why shop with us
            </h2>
            <ul className="space-y-3 text-xs text-slate-700">
              <li className="flex items-start gap-3">
                <HiTruck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <span className="leading-relaxed">Country wide delivery</span>
              </li>
              <li className="flex items-start gap-3">
                <HiStar className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <span className="leading-relaxed">Trusted by thousands of customers</span>
              </li>
              <li className="flex items-start gap-3">
                <HiShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <span className="leading-relaxed">Up to 2 years warranty</span>
              </li>
              <li className="flex items-start gap-3">
                <HiBadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <span className="leading-relaxed">Only the best brands</span>
              </li>
            </ul>
          </section>
        </aside>

        {/* Right content */}
        <section className="flex-1 space-y-6">
          {/* Promo image banners */}
          <section className="space-y-2">
            <div className="relative overflow-hidden rounded-md bg-slate-900 shadow-sm">
              <div className="relative aspect-[21/8] w-full max-h-40 md:max-h-52">
                <Image
                  src={promoSlides[promoIndex].src}
                  alt={promoSlides[promoIndex].alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex justify-center gap-2">
              {promoSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setPromoIndex(index)}
                  className={`h-1.5 w-6 rounded-full transition ${
                    promoIndex === index
                      ? "bg-orange-500"
                      : "bg-slate-300 hover:bg-slate-400"
                  }`}
                  aria-label={slide.label}
                />
              ))}
            </div>
          </section>

          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2 text-xs font-semibold uppercase tracking-wide text-slate-600">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded px-3 py-2 ${
                    activeTab === tab.id
                      ? "bg-orange-500 text-white"
                      : "bg-white text-slate-700 shadow-sm hover:bg-orange-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="text-xs text-slate-500">
              {filteredProducts.length} products found
            </div>
          </div>

          {/* Products: horizontal swipe on mobile, grid on desktop */}
          <section className="md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3 lg:gap-4 flex gap-4 overflow-x-auto overflow-y-visible pb-2 -mx-4 px-4 snap-x snap-mandatory md:mx-0 md:px-0 md:overflow-visible md:pb-0">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group flex flex-shrink-0 w-[78vw] max-w-[320px] snap-center snap-always flex-col overflow-hidden rounded-md bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md md:w-auto md:max-w-none"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  {product.imageUrl ? (
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain"
                    />
                  ) : (
                    <div
                      className={`h-full w-full bg-gradient-to-br ${getPlaceholderGradient(
                        product,
                      )}`}
                    />
                  )}
                  {product.badge && (
                    <span className="absolute left-2 top-2 rounded bg-black/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      {product.badge}
                    </span>
                  )}
                  {product.isNew && (
                    <span className="absolute right-2 top-2 rounded bg-emerald-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      New
                    </span>
                  )}
                  {product.isOnSale && product.originalPrice && (
                    <span className="absolute bottom-2 left-2 rounded bg-rose-500 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white">
                      Save KSh{" "}
                      {product.originalPrice - product.price}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col gap-2 p-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wide text-orange-600">
                    {product.brand}
                  </div>
                  <h3 className="line-clamp-2 text-sm font-semibold text-slate-900">
                    {product.name}
                  </h3>
                  {product.description && (
                    <p className="line-clamp-5 text-xs text-slate-600 whitespace-pre-line">
                      {product.description}
                    </p>
                  )}
                  <div className="mt-1 flex items-baseline gap-2">
                    <div className="text-lg font-bold text-emerald-600">
                      KSh {product.price.toLocaleString()}
                    </div>
                    {product.originalPrice && (
                      <div className="text-xs text-slate-400 line-through">
                        KSh {product.originalPrice.toLocaleString()}
                      </div>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
                    <span>{product.category}</span>
                    <span>Brand new · Warranty</span>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="mt-3 rounded-md bg-orange-500 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white transition group-hover:bg-orange-600"
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </section>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-8 border-t border-slate-200 bg-white py-6 text-xs text-slate-500">
        <div className="flex w-full flex-col items-center justify-between gap-3 px-4 md:flex-row">
          <div>
            &copy; {new Date().getFullYear()} Limart Kenya. All
            rights reserved.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>Delivery country wide</span>
            <span>Secure Payments</span>
            <span>Quality Phones & Accessories</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

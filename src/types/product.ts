export type ProductTag = "new" | "sale" | "samsung";

export type NavCategoryId =
  | "Phones"
  | "Tablets"
  | "Laptops"
  | "Accessories"
  | "Smart Watches"
  | "Audio"
  | "Samsung Offers";

export type Product = {
  id: string;
  name: string;
  description?: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  /**
   * Image URL. Can be a local path under /public (e.g. "/products/phones/galaxy-a55.jpg")
   * or a remote URL from a whitelisted domain (see next.config.ts).
   * Leave undefined to fall back to the gradient placeholder.
   */
  imageUrl?: string;
  badge?: string;
  isNew?: boolean;
  isOnSale?: boolean;
  tags: ProductTag[];
  section: NavCategoryId;
};


export type Gender = "MEN" | "WOMEN" | "UNISEX" | "KIDS";

export interface ProductSourceView {
  id: string;
  storeName: string;
  storeLogoUrl?: string;
  externalUrl: string;
  currentPrice: number;
  previousPrice?: number;
  lowestPrice?: number;
  rating?: number;
  reviewCount: number;
  inStock: boolean;
  deliveryEtaDays?: number;
  couponCode?: string;
}

export interface ProductCardView {
  id: string;
  slug: string;
  title: string;
  brand: string;
  image: string;
  gender: Gender;
  fabricScore?: number;
  bestPrice: number;
  originalPrice?: number;
  storeCount: number;
  isTrending?: boolean;
  isNewArrival?: boolean;
  trend?: "down" | "up" | "flat";
}

export interface ProductDetailView extends ProductCardView {
  images: string[];
  description: string;
  material?: string;
  fabric?: string;
  fit?: string;
  occasion: string[];
  season: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  sources: ProductSourceView[];
  priceHistory: { date: string; price: number }[];
}

export interface CategoryView {
  name: string;
  slug: string;
  image: string;
}

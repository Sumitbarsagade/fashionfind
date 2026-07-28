// Demo catalog data so the UI is fully browsable out of the box.
// In production this is replaced entirely by Prisma queries against
// the aggregated catalog (see prisma/schema.prisma + services/crawler).
import type { ProductCardView, ProductDetailView, CategoryView } from "@/types";

export const categories: CategoryView[] = [
  { name: "Shirts", slug: "shirts", image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&q=80" },
  { name: "T-Shirts", slug: "t-shirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80" },
  { name: "Jeans", slug: "jeans", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80" },
  { name: "Jackets", slug: "jackets", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&q=80" },
  { name: "Dresses", slug: "dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80" },
  { name: "Footwear", slug: "footwear", image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80" },
  { name: "Watches", slug: "watches", image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80" },
  { name: "Bags", slug: "bags", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80" },
];

export const products: ProductCardView[] = [
  { id: "1", slug: "oversized-cotton-shirt", title: "Oversized Cotton Shirt", brand: "Levi's", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80", gender: "MEN", fabricScore: 88, bestPrice: 1499, originalPrice: 2499, storeCount: 4, isTrending: true, trend: "down" },
  { id: "2", slug: "linen-blend-blazer", title: "Linen Blend Blazer", brand: "Zara", image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80", gender: "WOMEN", fabricScore: 92, bestPrice: 4299, originalPrice: 5999, storeCount: 3, isNewArrival: true, trend: "down" },
  { id: "3", slug: "slim-fit-denim-jeans", title: "Slim Fit Denim Jeans", brand: "H&M", image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80", gender: "MEN", fabricScore: 79, bestPrice: 1899, storeCount: 5, trend: "flat" },
  { id: "4", slug: "silk-wrap-dress", title: "Silk Wrap Dress", brand: "Mango", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80", gender: "WOMEN", fabricScore: 95, bestPrice: 3599, originalPrice: 4999, storeCount: 2, isTrending: true, trend: "down" },
  { id: "5", slug: "merino-wool-sweater", title: "Merino Wool Sweater", brand: "Uniqlo", image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80", gender: "UNISEX", fabricScore: 90, bestPrice: 2799, storeCount: 3, trend: "up" },
  { id: "6", slug: "leather-chelsea-boots", title: "Leather Chelsea Boots", brand: "Clarks", image: "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=800&q=80", gender: "MEN", fabricScore: 85, bestPrice: 5499, originalPrice: 6999, storeCount: 4, trend: "down" },
  { id: "7", slug: "pleated-midi-skirt", title: "Pleated Midi Skirt", brand: "Zara", image: "https://images.unsplash.com/photo-1583496661160-fb5886a13d77?w=800&q=80", gender: "WOMEN", fabricScore: 81, bestPrice: 2199, storeCount: 3, isNewArrival: true, trend: "flat" },
  { id: "8", slug: "classic-trench-coat", title: "Classic Trench Coat", brand: "Burberry", image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80", gender: "WOMEN", fabricScore: 97, bestPrice: 18999, originalPrice: 24999, storeCount: 2, isTrending: true, trend: "down" },
];

export function getProductBySlug(slug: string): ProductDetailView | undefined {
  const base = products.find((p) => p.slug === slug);
  if (!base) return undefined;
  return {
    ...base,
    images: [base.image, base.image, base.image],
    description:
      "A wardrobe staple cut from a mid-weight fabric that holds its shape wash after wash. Designed for everyday wear with a fit that layers cleanly under outerwear.",
    material: "100% Cotton",
    fabric: base.fabric ?? "Combed Cotton Twill",
    fit: "Regular Fit",
    occasion: ["Casual", "Office"],
    season: ["Spring", "Summer"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Black", hex: "#111111" },
      { name: "White", hex: "#f5f5f5" },
      { name: "Navy", hex: "#1e3a8a" },
    ],
    sources: [
      { id: "s1", storeName: "Myntra", externalUrl: "https://www.myntra.com", currentPrice: base.bestPrice, previousPrice: base.originalPrice, lowestPrice: base.bestPrice - 200, rating: 4.3, reviewCount: 1240, inStock: true, deliveryEtaDays: 3, couponCode: "FASHION10" },
      { id: "s2", storeName: "Ajio", externalUrl: "https://www.ajio.com", currentPrice: base.bestPrice + 150, previousPrice: base.originalPrice, lowestPrice: base.bestPrice, rating: 4.1, reviewCount: 860, inStock: true, deliveryEtaDays: 4 },
      { id: "s3", storeName: "Amazon Fashion", externalUrl: "https://www.amazon.in", currentPrice: base.bestPrice + 300, rating: 4.4, reviewCount: 2310, inStock: true, deliveryEtaDays: 2 },
      { id: "s4", storeName: "Flipkart Fashion", externalUrl: "https://www.flipkart.com", currentPrice: base.bestPrice + 500, rating: 4.0, reviewCount: 410, inStock: false, deliveryEtaDays: 5 },
    ],
    priceHistory: Array.from({ length: 12 }).map((_, i) => ({
      date: new Date(Date.now() - (11 - i) * 7 * 86400000).toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
      price: Math.round(base.bestPrice + Math.sin(i / 2) * 300 + (i < 8 ? 400 : 0)),
    })),
  };
}

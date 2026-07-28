import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { CategoryRail } from "@/components/home/category-rail";
import { SectionHeader } from "@/components/home/section-header";
import { ProductCard } from "@/components/product/product-card";
import { products, categories } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "Compare fashion prices across every store",
};

// Server Component: catalog reads happen here (Prisma in production,
// mock data in this scaffold) and stream straight to HTML — no client
// fetch waterfall for the above-the-fold content.
export default function HomePage() {
  const trending = products.filter((p) => p.isTrending);
  const deals = [...products].sort((a, b) => (b.originalPrice ?? 0) - b.bestPrice - ((a.originalPrice ?? 0) - a.bestPrice));
  const newArrivals = products.filter((p) => p.isNewArrival);

  return (
    <>
      <Hero />
      <CategoryRail categories={categories} />

      <section className="container py-12">
        <SectionHeader title="Trending now" subtitle="Rising across search and wishlists this week" href="/category/trending" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {trending.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 4} />
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-surface/50 py-12">
        <div className="container">
          <SectionHeader title="Best deals today" subtitle="Biggest price drops across every store we track" href="/deals" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
            {deals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="container py-12">
        <SectionHeader title="New arrivals" subtitle="Freshly indexed from our retail partners" href="/category/new" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/lib/mock-data";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductOptions } from "@/components/product/product-options";
import { StoreComparisonTable } from "@/components/product/store-comparison-table";
import { PriceHistoryChart } from "@/components/product/price-history-chart";
import { PricePulse } from "@/components/product/price-pulse";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product/product-card";
import { formatPrice, percentOff } from "@/lib/utils";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.title} by ${product.brand}`,
    description: `Compare ${product.title} prices across ${product.storeCount} stores. Best price ${formatPrice(product.bestPrice)}.`,
    openGraph: { images: [product.image] },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const discount = product.originalPrice ? percentOff(product.bestPrice, product.originalPrice) : 0;
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="container py-8">
      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} title={product.title} />

        <div>
          <p className="text-sm uppercase tracking-wide text-muted-foreground">{product.brand}</p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight">{product.title}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="font-mono text-2xl font-semibold">{formatPrice(product.bestPrice)}</span>
            {product.originalPrice && (
              <>
                <span className="font-mono text-base text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                <Badge>-{discount}%</Badge>
              </>
            )}
            <PricePulse trend={product.trend} storeCount={product.storeCount} />
          </div>

          {product.fabricScore && (
            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Fabric quality score</span>
              <span className="font-mono font-semibold text-accent">{product.fabricScore}/100</span>
            </div>
          )}

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <div><span className="text-muted-foreground">Material</span><p className="font-medium">{product.material}</p></div>
            <div><span className="text-muted-foreground">Fit</span><p className="font-medium">{product.fit}</p></div>
            <div><span className="text-muted-foreground">Occasion</span><p className="font-medium">{product.occasion.join(", ")}</p></div>
            <div><span className="text-muted-foreground">Season</span><p className="font-medium">{product.season.join(", ")}</p></div>
          </div>

          <div className="mt-8 border-t border-border pt-6">
            <ProductOptions productId={product.id} sizes={product.sizes} colors={product.colors} />
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="mb-4 text-xl font-semibold tracking-tight">Compare across stores</h2>
        <StoreComparisonTable sources={product.sources} />
      </section>

      <section className="mt-16 grid gap-6 lg:grid-cols-[2fr,1fr]">
        <div>
          <h2 className="mb-4 text-xl font-semibold tracking-tight">Price history</h2>
          <div className="rounded-lg border border-border p-4">
            <PriceHistoryChart data={product.priceHistory} />
          </div>
        </div>
        <div className="space-y-3 rounded-lg border border-border p-4">
          <h3 className="text-sm font-semibold">Price stats (90 days)</h3>
          <div className="flex justify-between text-sm"><span className="text-muted-foreground">Lowest</span><span className="font-mono">{formatPrice(Math.min(...product.priceHistory.map((p) => p.price)))}</span></div>
          <div className="flex justify-between text-sm"><span className="text-muted-foreground">Highest</span><span className="font-mono">{formatPrice(Math.max(...product.priceHistory.map((p) => p.price)))}</span></div>
          <div className="flex justify-between text-sm"><span className="text-muted-foreground">Current</span><span className="font-mono">{formatPrice(product.bestPrice)}</span></div>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="mb-4 text-xl font-semibold tracking-tight">You might also like</h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

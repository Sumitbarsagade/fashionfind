"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Scale } from "lucide-react";
import type { ProductCardView } from "@/types";
import { formatPrice, percentOff } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { PricePulse } from "@/components/product/price-pulse";
import { useWishlistStore } from "@/store/use-wishlist-store";
import { useCompareStore } from "@/store/use-compare-store";
import { cn } from "@/lib/utils";

export function ProductCard({ product, priority = false }: { product: ProductCardView; priority?: boolean }) {
  const { isSaved, toggle } = useWishlistStore();
  const { productIds, add, remove } = useCompareStore();
  const saved = isSaved(product.id);
  const inCompare = productIds.includes(product.id);
  const discount = product.originalPrice ? percentOff(product.bestPrice, product.originalPrice) : 0;

  return (
    <div className="group relative animate-fade-up">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
          <Image
            src={product.image}
            alt={product.title}
            fill
            priority={priority}
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />

          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.isTrending && <Badge variant="accent">Trending</Badge>}
            {product.isNewArrival && <Badge variant="outline" className="bg-background/80 backdrop-blur">New</Badge>}
            {discount > 0 && <Badge>-{discount}%</Badge>}
          </div>

          <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
            <button
              aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
              onClick={(e) => {
                e.preventDefault();
                toggle(product.id);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-background/90 backdrop-blur transition-colors hover:bg-background"
            >
              <Heart className={cn("h-4 w-4", saved && "fill-danger text-danger")} />
            </button>
            <button
              aria-label={inCompare ? "Remove from comparison" : "Add to comparison"}
              onClick={(e) => {
                e.preventDefault();
                inCompare ? remove(product.id) : add(product.id);
              }}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-background/90 backdrop-blur transition-colors hover:bg-background"
            >
              <Scale className={cn("h-4 w-4", inCompare && "text-accent")} />
            </button>
          </div>
        </div>

        <div className="mt-3 space-y-1.5">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">{product.brand}</p>
          <h3 className="line-clamp-1 text-sm font-medium">{product.title}</h3>
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-sm font-semibold">{formatPrice(product.bestPrice)}</span>
            {product.originalPrice && (
              <span className="font-mono text-xs text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          <PricePulse trend={product.trend} storeCount={product.storeCount} />
        </div>
      </Link>
    </div>
  );
}

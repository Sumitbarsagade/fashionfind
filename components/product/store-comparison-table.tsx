"use client";

import { Star, Truck, ExternalLink, Ban } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { ProductSourceView } from "@/types";

// "Buy Now (Redirect)" — the platform never sells directly. Every CTA
// opens the retailer's own product page in a new tab.
export function StoreComparisonTable({ sources }: { sources: ProductSourceView[] }) {
  const sorted = [...sources].sort((a, b) => a.currentPrice - b.currentPrice);
  const lowest = sorted[0]?.currentPrice;

  return (
    <div className="overflow-hidden rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border bg-surface text-left text-xs uppercase tracking-wide text-muted-foreground">
            <th className="px-4 py-3 font-medium">Store</th>
            <th className="px-4 py-3 font-medium">Price</th>
            <th className="px-4 py-3 font-medium hidden sm:table-cell">Rating</th>
            <th className="px-4 py-3 font-medium hidden md:table-cell">Delivery</th>
            <th className="px-4 py-3 font-medium"></th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((s) => (
            <tr key={s.id} className="border-b border-border last:border-0">
              <td className="px-4 py-3 font-medium">{s.storeName}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2 font-mono">
                  {formatPrice(s.currentPrice)}
                  {s.currentPrice === lowest && <Badge variant="success">Best price</Badge>}
                </div>
                {s.couponCode && (
                  <p className="mt-0.5 text-xs text-accent">Code {s.couponCode} applies</p>
                )}
              </td>
              <td className="hidden px-4 py-3 sm:table-cell">
                {s.rating ? (
                  <span className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-current text-accent" /> {s.rating}
                    <span className="text-muted-foreground">({s.reviewCount})</span>
                  </span>
                ) : (
                  "—"
                )}
              </td>
              <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                {s.inStock ? (
                  <span className="flex items-center gap-1">
                    <Truck className="h-3.5 w-3.5" /> {s.deliveryEtaDays ?? "—"} days
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-danger">
                    <Ban className="h-3.5 w-3.5" /> Out of stock
                  </span>
                )}
              </td>
              <td className="px-4 py-3 text-right">
                <Button size="sm" variant={s.currentPrice === lowest ? "accent" : "outline"} disabled={!s.inStock} asChild>
                  <a href={s.externalUrl} target="_blank" rel="noopener noreferrer sponsored">
                    Buy now <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

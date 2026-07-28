"use client";

import Link from "next/link";
import { useWishlistStore } from "@/store/use-wishlist-store";
import { products } from "@/lib/mock-data";
import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";

export default function WishlistPage() {
  const { productIds } = useWishlistStore();
  const items = products.filter((p) => productIds.includes(p.id));

  if (items.length === 0) {
    return (
      <div className="container flex min-h-[50vh] flex-col items-center justify-center gap-4 py-16 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Your wishlist is empty</h1>
        <p className="max-w-sm text-sm text-muted-foreground">Save pieces you love — we&apos;ll watch their price and let you know when it drops.</p>
        <Link href="/"><Button>Browse products</Button></Link>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight">Wishlist ({items.length})</h1>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

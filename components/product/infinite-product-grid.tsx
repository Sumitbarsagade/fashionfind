"use client";

import { useEffect, useRef } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useInView } from "react-intersection-observer";
import { ProductCard } from "@/components/product/product-card";
import { ProductGridSkeleton } from "@/components/product/product-grid-skeleton";
import type { ProductCardView } from "@/types";

interface Page {
  items: ProductCardView[];
  nextCursor: number | null;
}

// Fetches /api/products?cursor=N — see app/api/products/route.ts.
// IntersectionObserver on the sentinel triggers the next page fetch,
// giving Pinterest-style infinite scroll without a "Load more" click.
export function InfiniteProductGrid({ initialItems }: { initialItems: ProductCardView[] }) {
  const { ref, inView } = useInView({ rootMargin: "400px" });

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } = useInfiniteQuery({
    queryKey: ["products", "infinite"],
    initialPageParam: 0,
    queryFn: async ({ pageParam }): Promise<Page> => {
      const res = await fetch(`/api/products?cursor=${pageParam}`);
      if (!res.ok) throw new Error("Failed to load products");
      return res.json();
    },
    getNextPageParam: (last) => last.nextCursor,
    initialData: {
      pages: [{ items: initialItems, nextCursor: initialItems.length ? 1 : null }],
      pageParams: [0],
    },
  });

  const loadedOnce = useRef(false);
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      loadedOnce.current = true;
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  const items = data?.pages.flatMap((p) => p.items) ?? [];

  return (
    <div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {items.map((product, i) => (
          <ProductCard key={product.id + i} product={product} priority={i < 4} />
        ))}
      </div>
      {(isLoading || isFetchingNextPage) && (
        <div className="mt-8">
          <ProductGridSkeleton count={4} />
        </div>
      )}
      <div ref={ref} className="h-1" />
    </div>
  );
}

"use client";

import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useCompareStore } from "@/store/use-compare-store";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const ROWS: { label: string; key: keyof (typeof products)[number] | "actions" }[] = [
  { label: "Price", key: "bestPrice" },
  { label: "Brand", key: "brand" },
  { label: "Fabric score", key: "fabricScore" },
  { label: "Stores tracked", key: "storeCount" },
];

export default function ComparePage() {
  const { productIds, remove, clear } = useCompareStore();
  const items = products.filter((p) => productIds.includes(p.id));

  if (items.length === 0) {
    return (
      <div className="container flex min-h-[50vh] flex-col items-center justify-center gap-4 py-16 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">Nothing to compare yet</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Tap the scale icon on any product card to add it here — compare up to 4 at once.
        </p>
        <Link href="/"><Button>Browse products</Button></Link>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Compare ({items.length}/4)</h1>
        <Button variant="ghost" size="sm" onClick={clear}>Clear all</Button>
      </div>

      <div className="overflow-x-auto">
        <div className="grid min-w-[600px] gap-4" style={{ gridTemplateColumns: `160px repeat(${items.length}, 1fr)` }}>
          <div />
          {items.map((p) => (
            <div key={p.id} className="relative">
              <button onClick={() => remove(p.id)} className="absolute right-1 top-1 z-10 rounded-full bg-background/90 p-1"><X className="h-3.5 w-3.5" /></button>
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                <Image src={p.image} alt={p.title} fill sizes="200px" className="object-cover" />
              </div>
              <Link href={`/product/${p.slug}`} className="mt-2 block text-sm font-medium hover:underline">{p.title}</Link>
            </div>
          ))}

          {ROWS.map((row) => (
            <Fragment key={row.label}>
              <div className="flex items-center border-t border-border py-3 text-sm text-muted-foreground">{row.label}</div>
              {items.map((p) => (
                <div key={p.id + row.label} className="flex items-center border-t border-border py-3 text-sm font-medium">
                  {row.key === "bestPrice" ? formatPrice(p.bestPrice) : String(p[row.key as keyof typeof p] ?? "—")}
                </div>
              ))}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

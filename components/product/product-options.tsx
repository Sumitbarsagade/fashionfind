"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Heart, Share2 } from "lucide-react";
import { useWishlistStore } from "@/store/use-wishlist-store";

export function ProductOptions({
  productId,
  sizes,
  colors,
}: {
  productId: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
}) {
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState(colors[0]?.name ?? null);
  const { isSaved, toggle } = useWishlistStore();
  const saved = isSaved(productId);

  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-sm font-medium">Color — {color}</p>
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c.name}
              onClick={() => setColor(c.name)}
              aria-label={c.name}
              className={cn(
                "h-8 w-8 rounded-full border-2 transition-transform",
                color === c.name ? "scale-110 border-accent" : "border-border"
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-sm font-medium">Size {size && `— ${size}`}</p>
          <button className="text-xs text-accent hover:underline">AI size guide</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={cn(
                "flex h-10 min-w-10 items-center justify-center rounded-md border px-3 text-sm transition-colors",
                size === s ? "border-primary bg-primary text-primary-foreground dark:bg-secondary dark:text-secondary-foreground" : "border-border hover:bg-surface-hover"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1 gap-2" onClick={() => toggle(productId)}>
          <Heart className={cn("h-4 w-4", saved && "fill-danger text-danger")} />
          {saved ? "Saved" : "Save"}
        </Button>
        <Button variant="outline" size="icon" aria-label="Share">
          <Share2 className="h-4 w-4" />
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        Select a size and color, then choose a store below — checkout happens on the retailer&apos;s site.
      </p>
    </div>
  );
}

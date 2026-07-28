"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function ProductGallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
        <Image src={images[active]} alt={title} fill priority sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
      </div>
      <div className="mt-3 flex gap-2">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={cn(
              "relative h-20 w-16 shrink-0 overflow-hidden rounded-md border-2",
              active === i ? "border-accent" : "border-transparent"
            )}
            aria-label={`View image ${i + 1}`}
          >
            <Image src={img} alt="" fill sizes="64px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

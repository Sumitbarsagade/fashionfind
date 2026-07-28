import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PricePulse } from "@/components/product/price-pulse";

const HERO_IMAGES = [
  { src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&q=80", price: "₹2,499", store: "Trending across 4 stores" },
  { src: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80", price: "₹4,299", store: "Down 18% this week" },
  { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900&q=80", price: "₹1,899", store: "Lowest price in 90 days" },
];

export function Hero() {
  return (
    <section className="container grid gap-10 pb-16 pt-10 md:grid-cols-[1.1fr,1fr] md:gap-6 md:pt-16">
      <div className="flex flex-col justify-center">
        <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
          <span className="price-pulse-dot relative h-1.5 w-1.5 rounded-full bg-success" />
          Tracking 2.4M prices across 6 stores right now
        </span>
        <h1 className="balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          One search.
          <br />
          Every store.
          <br />
          <span className="text-accent">The best price.</span>
        </h1>
        <p className="mt-6 max-w-md text-base text-muted-foreground">
          FashionFind aggregates clothing from Myntra, Ajio, Amazon, Flipkart and more —
          so you compare fabric, fit and price in one place, then buy on the store you trust.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button size="lg" asChild>
            <Link href="/category/trending">
              Start browsing <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/size-recommendation">Get my size, AI-matched</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 md:grid-cols-2">
        {HERO_IMAGES.map((img, i) => (
          <div
            key={img.src}
            className={`relative overflow-hidden rounded-lg animate-fade-up ${i === 0 ? "col-span-3 aspect-[16/10] md:col-span-2 md:aspect-[16/9]" : "aspect-[3/4]"}`}
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <Image src={img.src} alt="" fill sizes="50vw" className="object-cover" priority={i === 0} />
            <div className="absolute bottom-3 left-3">
              <PricePulse trend="down" storeCount={4} className="bg-background/90 backdrop-blur" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

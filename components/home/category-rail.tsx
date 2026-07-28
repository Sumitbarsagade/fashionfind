import Image from "next/image";
import Link from "next/link";
import type { CategoryView } from "@/types";

export function CategoryRail({ categories }: { categories: CategoryView[] }) {
  return (
    <section className="container py-4">
      <div className="mb-5 flex items-baseline justify-between">
        <h2 className="text-xl font-semibold tracking-tight">Shop by category</h2>
      </div>
      <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className="group flex w-28 shrink-0 flex-col items-center gap-3 text-center"
          >
            <div className="relative h-24 w-24 overflow-hidden rounded-full bg-muted">
              <Image src={cat.image} alt={cat.name} fill sizes="96px" className="object-cover transition-transform duration-300 group-hover:scale-110" />
            </div>
            <span className="text-sm font-medium">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

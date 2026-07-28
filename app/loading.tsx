import { ProductGridSkeleton } from "@/components/product/product-grid-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomeLoading() {
  return (
    <div className="container py-10">
      <Skeleton className="mb-4 h-10 w-1/2" />
      <Skeleton className="mb-10 h-4 w-1/3" />
      <ProductGridSkeleton />
    </div>
  );
}

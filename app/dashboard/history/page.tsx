import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { ProductCard } from "@/components/product/product-card";
import { products } from "@/lib/mock-data";

export default function HistoryPage() {
  return (
    <DashboardShell active="/dashboard/history">
      <h1 className="text-2xl font-semibold tracking-tight">Recently viewed</h1>
      <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3">
        {products.slice(0, 6).map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </DashboardShell>
  );
}

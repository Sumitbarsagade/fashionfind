import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { products } from "@/lib/mock-data";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function AlertsPage() {
  const items = products.slice(0, 3);
  return (
    <DashboardShell active="/dashboard/alerts">
      <h1 className="text-2xl font-semibold tracking-tight">Price alerts</h1>
      <p className="mt-1 text-sm text-muted-foreground">Get notified the moment a saved item drops below your target price.</p>

      <div className="mt-6 space-y-3">
        {items.map((p) => (
          <Card key={p.id} className="flex items-center justify-between gap-4 p-4">
            <div>
              <p className="text-sm font-medium">{p.title}</p>
              <p className="text-xs text-muted-foreground">Current: {formatPrice(p.bestPrice)} · Alert below {formatPrice(Math.round(p.bestPrice * 0.9))}</p>
            </div>
            <Button variant="outline" size="sm">Edit</Button>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}

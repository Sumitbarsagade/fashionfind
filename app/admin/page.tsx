import { AdminShell } from "@/components/admin/admin-shell";
import { Card } from "@/components/ui/card";
import { Users, ShoppingBag, TrendingUp, AlertTriangle } from "lucide-react";

const STATS = [
  { label: "Total products indexed", value: "184,204", icon: ShoppingBag, delta: "+2.1% today" },
  { label: "Active users", value: "38,921", icon: Users, delta: "+412 this week" },
  { label: "Price checks (24h)", value: "1.2M", icon: TrendingUp, delta: "6 sources" },
  { label: "Crawler failures (24h)", value: "14", icon: AlertTriangle, delta: "0.02% error rate" },
];

export default function AdminOverviewPage() {
  return (
    <AdminShell active="/admin">
      <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <Card key={s.label} className="p-4">
            <s.icon className="h-4 w-4 text-accent" />
            <p className="mt-3 text-2xl font-semibold font-mono">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-xs text-success">{s.delta}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-6 p-6">
        <h2 className="text-sm font-semibold">System status</h2>
        <p className="mt-1 text-sm text-muted-foreground">All 6 retailer crawlers healthy. Last full catalog sync completed 34 minutes ago.</p>
      </Card>
    </AdminShell>
  );
}

import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Heart, TrendingDown, Bell, Eye } from "lucide-react";

const STATS = [
  { label: "Wishlist items", value: "12", icon: Heart },
  { label: "Active price alerts", value: "5", icon: TrendingDown },
  { label: "Unread notifications", value: "3", icon: Bell },
  { label: "Viewed this week", value: "27", icon: Eye },
];

export default function DashboardPage() {
  return (
    <DashboardShell active="/dashboard">
      <h1 className="text-2xl font-semibold tracking-tight">Welcome back</h1>
      <p className="mt-1 text-sm text-muted-foreground">Here&apos;s what&apos;s happening with the pieces you&apos;re tracking.</p>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {STATS.map((s) => (
          <Card key={s.label} className="p-4">
            <s.icon className="h-4 w-4 text-accent" />
            <p className="mt-3 text-2xl font-semibold font-mono">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6 p-6">
        <h2 className="text-sm font-semibold">Recent price drops on your wishlist</h2>
        <p className="mt-1 text-sm text-muted-foreground">Nothing new yet — check back after your next visit, or browse trending pieces now.</p>
      </Card>
    </DashboardShell>
  );
}

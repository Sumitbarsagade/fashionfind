import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const NOTIFS = [
  { type: "PRICE_DROP", title: "Price dropped 18%", message: "Silk Wrap Dress is now ₹3,599 on Myntra.", time: "2h ago" },
  { type: "BACK_IN_STOCK", title: "Back in stock", message: "Leather Chelsea Boots, size 9, is available again.", time: "1d ago" },
  { type: "COUPON", title: "New coupon", message: "FASHION10 now applies to your wishlist items.", time: "3d ago" },
];

export default function NotificationsPage() {
  return (
    <DashboardShell active="/dashboard/notifications">
      <h1 className="text-2xl font-semibold tracking-tight">Notifications</h1>
      <div className="mt-6 space-y-3">
        {NOTIFS.map((n, i) => (
          <Card key={i} className="flex items-start justify-between gap-4 p-4">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium">{n.title}</p>
                <Badge variant="outline">{n.type.replace("_", " ").toLowerCase()}</Badge>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{n.message}</p>
            </div>
            <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
          </Card>
        ))}
      </div>
    </DashboardShell>
  );
}

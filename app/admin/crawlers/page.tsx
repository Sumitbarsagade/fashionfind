import { AdminShell } from "@/components/admin/admin-shell";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SOURCES = [
  { name: "Myntra", status: "healthy", lastRun: "12 min ago", products: "58,201" },
  { name: "Ajio", status: "healthy", lastRun: "18 min ago", products: "41,904" },
  { name: "Amazon Fashion", status: "healthy", lastRun: "9 min ago", products: "67,113" },
  { name: "Flipkart Fashion", status: "degraded", lastRun: "51 min ago", products: "12,880" },
  { name: "Tata CLiQ", status: "healthy", lastRun: "22 min ago", products: "9,442" },
  { name: "Nykaa Fashion", status: "healthy", lastRun: "15 min ago", products: "6,220" },
];

export default function CrawlersPage() {
  return (
    <AdminShell active="/admin/crawlers">
      <h1 className="text-2xl font-semibold tracking-tight">Price crawlers</h1>
      <p className="mt-1 text-sm text-muted-foreground">BullMQ workers polling official APIs and affiliate feeds per docs/CRAWLER.md.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SOURCES.map((s) => (
          <Card key={s.name} className="p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium">{s.name}</p>
              <Badge variant={s.status === "healthy" ? "success" : "outline"}>{s.status}</Badge>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">Last run {s.lastRun}</p>
            <p className="text-xs text-muted-foreground">{s.products} products tracked</p>
          </Card>
        ))}
      </div>
    </AdminShell>
  );
}

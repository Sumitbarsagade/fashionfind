import { TrendingDown, TrendingUp, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

// The platform's recurring signature motif: a small live-status chip
// that reads at a glance as "we're watching this price for you".
export function PricePulse({
  trend = "flat",
  storeCount,
  className,
}: {
  trend?: "down" | "up" | "flat";
  storeCount: number;
  className?: string;
}) {
  const Icon = trend === "down" ? TrendingDown : trend === "up" ? TrendingUp : Minus;
  const label = trend === "down" ? "Falling" : trend === "up" ? "Rising" : "Steady";
  const tone = trend === "down" ? "text-success" : trend === "up" ? "text-danger" : "text-muted-foreground";

  return (
    <div className={cn("price-pulse", className)}>
      <span className="price-pulse-dot" />
      <Icon className={cn("h-3 w-3", tone)} strokeWidth={2.5} />
      <span className={tone}>{label}</span>
      <span className="text-muted-foreground">· {storeCount} stores</span>
    </div>
  );
}

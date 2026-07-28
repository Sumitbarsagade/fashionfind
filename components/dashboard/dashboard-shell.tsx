import Link from "next/link";
import { LayoutGrid, Ruler, Bell, TrendingDown, History, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutGrid },
  { href: "/dashboard/measurements", label: "My measurements", icon: Ruler },
  { href: "/dashboard/alerts", label: "Price alerts", icon: TrendingDown },
  { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/dashboard/history", label: "Browsing history", icon: History },
];

export function DashboardShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="container grid gap-8 py-10 md:grid-cols-[220px,1fr]">
      <aside className="md:sticky md:top-24 md:h-fit">
        <nav className="flex gap-1 overflow-x-auto md:flex-col">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                active === item.href ? "bg-surface font-medium" : "text-muted-foreground hover:bg-surface-hover"
              )}
            >
              <item.icon className="h-4 w-4" /> {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div>{children}</div>
    </div>
  );
}

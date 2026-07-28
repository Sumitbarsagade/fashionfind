import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Users, Tags, Bot, BarChart3, Flag, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: ShoppingBag },
  { href: "/admin/crawlers", label: "Price crawlers", icon: Bot },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/categories", label: "Brands & categories", icon: Tags },
  { href: "/admin/moderation", label: "Moderation", icon: Flag },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export function AdminShell({ active, children }: { active: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-[80vh] md:grid-cols-[240px,1fr]">
      <aside className="border-r border-border bg-surface/50 p-4">
        <p className="mb-4 px-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Admin</p>
        <nav className="flex flex-col gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                active === item.href ? "bg-surface font-medium" : "text-muted-foreground hover:bg-surface-hover"
              )}
            >
              <item.icon className="h-4 w-4" /> {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="p-6">{children}</div>
    </div>
  );
}

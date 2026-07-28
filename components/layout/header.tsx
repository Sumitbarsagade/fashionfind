"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Heart, Scale, Bell, User, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { useWishlistStore } from "@/store/use-wishlist-store";
import { useCompareStore } from "@/store/use-compare-store";

const NAV_LINKS = [
  { href: "/category/shirts", label: "Shirts" },
  { href: "/category/t-shirts", label: "T-Shirts" },
  { href: "/category/jeans", label: "Jeans" },
  { href: "/category/dresses", label: "Dresses" },
  { href: "/category/footwear", label: "Footwear" },
  { href: "/deals", label: "Deals" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const compareCount = useCompareStore((s) => s.productIds.length);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="container flex h-16 items-center gap-4">
        <button
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link href="/" className="text-lg font-semibold tracking-tight">
          FashionFind
        </Link>

        <nav className="hidden gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden flex-1 max-w-md items-center gap-2 rounded-full border border-border px-4 py-2 md:flex">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            placeholder="Search brands, styles, fabrics..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <Button variant="ghost" size="icon" className="md:hidden" aria-label="Search">
            <Search className="h-4 w-4" />
          </Button>
          <Link href="/compare" className="relative">
            <Button variant="ghost" size="icon" aria-label="Compare">
              <Scale className="h-4 w-4" />
            </Button>
            {compareCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-accent-foreground">
                {compareCount}
              </span>
            )}
          </Link>
          <Link href="/wishlist" className="relative">
            <Button variant="ghost" size="icon" aria-label="Wishlist">
              <Heart className="h-4 w-4" />
            </Button>
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[10px] font-medium text-accent-foreground">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link href="/dashboard/notifications">
            <Button variant="ghost" size="icon" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
          </Link>
          <ThemeToggle />
          <Link href="/login">
            <Button variant="outline" size="sm" className="ml-1 hidden gap-1.5 sm:flex">
              <User className="h-3.5 w-3.5" />
              Sign in
            </Button>
          </Link>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-4 py-3 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-2 text-sm text-muted-foreground hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

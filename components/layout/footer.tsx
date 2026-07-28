import Link from "next/link";

const COLUMNS = [
  { title: "Shop", links: ["New Arrivals", "Trending", "Best Deals", "Luxury Brands", "Budget Picks"] },
  { title: "Tools", links: ["Price Tracker", "Size Guide", "Outfit Builder", "Compare Products"] },
  { title: "Company", links: ["About", "How Aggregation Works", "Careers", "Contact"] },
  { title: "Legal", links: ["Terms", "Privacy", "Retailer Partnerships"] },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="container grid grid-cols-2 gap-8 py-16 md:grid-cols-5">
        <div className="col-span-2 md:col-span-1">
          <p className="text-lg font-semibold tracking-tight">FashionFind</p>
          <p className="mt-3 text-sm text-muted-foreground">
            We compare prices across every major store. You always check out on the retailer&apos;s own site.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-medium">{col.title}</p>
            <ul className="mt-3 space-y-2">
              {col.links.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container flex flex-col items-center justify-between gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} FashionFind. Prices and stock shown are last-checked snapshots.</p>
        <p>Not affiliated with the retailers listed. Product links are provided as-is.</p>
      </div>
    </footer>
  );
}

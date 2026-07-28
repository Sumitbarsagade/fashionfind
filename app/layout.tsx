import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://fashionfind.app"),
  title: { default: "FashionFind — Compare fashion prices across every store", template: "%s · FashionFind" },
  description:
    "AI-powered fashion discovery. Compare price, fabric and fit across Myntra, Ajio, Amazon Fashion, Flipkart and more, then buy on the store you trust.",
  openGraph: {
    type: "website",
    siteName: "FashionFind",
    title: "FashionFind — Compare fashion prices across every store",
    description: "Aggregate clothing from every major store. Best price, best fabric, one search.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <QueryProvider>
            <Header />
            <main className="min-h-[70vh]">{children}</main>
            <Footer />
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

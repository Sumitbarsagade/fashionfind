import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">404</h1>
      <p className="text-sm text-muted-foreground">We couldn&apos;t find that page — it may have moved or sold out everywhere.</p>
      <Link href="/"><Button>Back to home</Button></Link>
    </div>
  );
}

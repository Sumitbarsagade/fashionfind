import { NextRequest, NextResponse } from "next/server";
import { products } from "@/lib/mock-data";

// Cursor-paginated product feed backing the infinite scroll grid.
// In production this queries Product/ProductSource via Prisma with
// the active SearchFilters; here it cycles the demo catalog.
const PAGE_SIZE = 8;

export async function GET(req: NextRequest) {
  const cursor = Number(req.nextUrl.searchParams.get("cursor") ?? "0");

  await new Promise((r) => setTimeout(r, 400)); // simulate network latency for skeletons

  const start = (cursor * PAGE_SIZE) % products.length;
  const items = Array.from({ length: PAGE_SIZE }, (_, i) => products[(start + i) % products.length]);

  const nextCursor = cursor < 6 ? cursor + 1 : null; // cap demo pages

  return NextResponse.json({ items, nextCursor });
}

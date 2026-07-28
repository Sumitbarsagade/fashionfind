import { Worker } from "bullmq";
import { prisma } from "@/lib/prisma";
import { redis } from "@/lib/redis";

// Scheduled job (see docs/CRAWLER.md pipeline): re-checks each
// ProductSource, writes a PriceHistory row, and fires PriceAlert
// notifications when a tracked product crosses a user's target.
export const priceCheckWorker = new Worker(
  "price-check",
  async (job) => {
    const { productSourceId } = job.data as { productSourceId: string };

    const source = await prisma.productSource.findUnique({ where: { id: productSourceId } });
    if (!source) return;

    // fetchLatestPrice() would call the retailer's product API / feed here
    const latestPrice = source.currentPrice; // placeholder — wire up real fetch

    await prisma.$transaction([
      prisma.priceHistory.create({ data: { productSourceId, price: latestPrice } }),
      prisma.productSource.update({
        where: { id: productSourceId },
        data: {
          previousPrice: source.currentPrice,
          currentPrice: latestPrice,
          lowestPrice: Math.min(source.lowestPrice ?? latestPrice, latestPrice),
          highestPrice: Math.max(source.highestPrice ?? latestPrice, latestPrice),
          lastCheckedAt: new Date(),
        },
      }),
    ]);

    if (latestPrice < source.currentPrice) {
      const alerts = await prisma.priceAlert.findMany({
        where: { productId: source.productId, active: true, targetPrice: { gte: latestPrice } },
      });
      for (const alert of alerts) {
        await prisma.notification.create({
          data: {
            userId: alert.userId,
            type: "PRICE_DROP",
            title: "Price dropped",
            message: `A product on your watchlist just dropped to ₹${latestPrice}.`,
          },
        });
      }
    }
  },
  { connection: redis }
);

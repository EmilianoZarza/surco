import { NextResponse } from "next/server";
import {
  getCachedValue,
  getMarketSnapshot,
  MARKET_CACHE_TTL_MS,
} from "@/lib/market";

export const dynamic = "force-dynamic";

export async function GET() {
  const snapshot = await getCachedValue(
    "market:snapshot",
    MARKET_CACHE_TTL_MS,
    () => getMarketSnapshot()
  );

  return NextResponse.json(snapshot, {
    headers: {
      "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600",
    },
  });
}

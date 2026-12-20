import { NextRequest, NextResponse } from "next/server";
import { getZoneById } from "@/lib/agro-math";
import {
  fetchZoneWeather,
  getCachedValue,
  WEATHER_CACHE_TTL_MS,
} from "@/lib/market";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const zoneParam = request.nextUrl.searchParams.get("zone");
  const zone = getZoneById(zoneParam);

  const forecast = await getCachedValue(
    `weather:${zone.id}`,
    WEATHER_CACHE_TTL_MS,
    () => fetchZoneWeather(zone.id)
  );

  return NextResponse.json(forecast, {
    headers: {
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=900",
    },
  });
}

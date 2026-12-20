import { z } from "zod";
import {
  evaluateSprayWindow,
  getZoneById,
  roundTo,
  type AgroZone,
  type SprayWindowResult,
} from "@/lib/agro-math";

export const DEFAULT_FETCH_TIMEOUT_MS = 5000;
export const MARKET_CACHE_TTL_MS = 5 * 60 * 1000;
export const WEATHER_CACHE_TTL_MS = 10 * 60 * 1000;

export const dolarApiItemSchema = z.object({
  moneda: z.string().optional(),
  casa: z.string(),
  nombre: z.string(),
  compra: z.number().finite(),
  venta: z.number().finite(),
  fechaActualizacion: z.string().optional(),
});

export const dolarApiResponseSchema = z.array(dolarApiItemSchema);

export interface DollarQuote {
  id: "oficial" | "mep" | "blue" | "mayorista";
  name: string;
  buy: number;
  sell: number;
  spreadPct: number;
  updatedAt: string;
}

export interface GrainReferencePrice {
  id: "soja" | "maiz" | "trigo" | "girasol";
  grain: string;
  port: string;
  priceUsdTn: number;
  variationPct: number;
  contract: string;
  note: string;
}

export interface MarketSnapshot {
  dollars: DollarQuote[];
  grains: GrainReferencePrice[];
  source: "dolarapi" | "fallback";
  isFallback: boolean;
  fetchedAt: string;
  disclaimer: string;
}

export const FALLBACK_DOLLAR_QUOTES: readonly DollarQuote[] = [
  {
    id: "oficial",
    name: "Oficial",
    buy: 1120,
    sell: 1160,
    spreadPct: 3.57,
    updatedAt: "2026-12-20T18:00:00.000Z",
  },
  {
    id: "mep",
    name: "MEP",
    buy: 1185,
    sell: 1192,
    spreadPct: 0.59,
    updatedAt: "2026-12-20T18:00:00.000Z",
  },
  {
    id: "blue",
    name: "Blue",
    buy: 1210,
    sell: 1230,
    spreadPct: 1.65,
    updatedAt: "2026-12-20T18:00:00.000Z",
  },
  {
    id: "mayorista",
    name: "Mayorista",
    buy: 1138,
    sell: 1141,
    spreadPct: 0.26,
    updatedAt: "2026-12-20T18:00:00.000Z",
  },
] as const;

export const REFERENCE_GRAIN_PRICES: readonly GrainReferencePrice[] = [
  {
    id: "soja",
    grain: "Soja",
    port: "Rosario",
    priceUsdTn: 292.5,
    variationPct: 0.85,
    contract: "Disponible",
    note: "Referencia pizarra Fase 1",
  },
  {
    id: "maiz",
    grain: "Maíz",
    port: "Rosario",
    priceUsdTn: 184.0,
    variationPct: -0.42,
    contract: "Disponible",
    note: "Referencia pizarra Fase 1",
  },
  {
    id: "trigo",
    grain: "Trigo",
    port: "Rosario",
    priceUsdTn: 205.5,
    variationPct: 1.15,
    contract: "Disponible",
    note: "Referencia pizarra Fase 1",
  },
  {
    id: "girasol",
    grain: "Girasol",
    port: "Bahía Blanca",
    priceUsdTn: 368.0,
    variationPct: 0.55,
    contract: "Disponible",
    note: "Referencia pizarra Fase 1",
  },
] as const;

export interface FetchClientOptions {
  fetchFn?: typeof fetch;
  timeoutMs?: number;
  now?: () => Date;
}

const CASA_TO_ID: Record<string, DollarQuote["id"]> = {
  oficial: "oficial",
  bolsa: "mep",
  mep: "mep",
  blue: "blue",
  mayorista: "mayorista",
};

const ID_ORDER: readonly DollarQuote["id"][] = [
  "oficial",
  "mep",
  "blue",
  "mayorista",
];

const ID_LABELS: Record<DollarQuote["id"], string> = {
  oficial: "Oficial",
  mep: "MEP",
  blue: "Blue",
  mayorista: "Mayorista",
};

export async function fetchWithTimeout(
  url: string,
  options: { fetchFn?: typeof fetch; timeoutMs?: number; init?: RequestInit } = {}
): Promise<Response> {
  const fetchImpl = options.fetchFn ?? fetch;
  const timeoutMs = options.timeoutMs ?? DEFAULT_FETCH_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    return await fetchImpl(url, {
      ...options.init,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timer);
  }
}

export function mapDolarApiPayload(rawPayload: unknown, fallbackTimestamp: string): DollarQuote[] {
  const parsed = dolarApiResponseSchema.parse(rawPayload);
  const byId = new Map<DollarQuote["id"], DollarQuote>();

  for (const item of parsed) {
    const id = CASA_TO_ID[item.casa.toLowerCase()];
    if (!id || byId.has(id)) continue;

    const spreadPct =
      item.compra > 0 ? roundTo(((item.venta - item.compra) / item.compra) * 100, 2) : 0;

    byId.set(id, {
      id,
      name: ID_LABELS[id],
      buy: roundTo(item.compra, 2),
      sell: roundTo(item.venta, 2),
      spreadPct,
      updatedAt: item.fechaActualizacion ?? fallbackTimestamp,
    });
  }

  return ID_ORDER.map((id) => byId.get(id)).filter((q): q is DollarQuote => Boolean(q));
}

export async function fetchDollarRates(
  options: FetchClientOptions = {}
): Promise<{ dollars: DollarQuote[]; source: "dolarapi" | "fallback"; isFallback: boolean; fetchedAt: string }> {
  const nowIso = (options.now ?? (() => new Date()))().toISOString();

  try {
    const response = await fetchWithTimeout("https://dolarapi.com/v1/dolares", {
      fetchFn: options.fetchFn,
      timeoutMs: options.timeoutMs,
      init: {
        headers: {
          Accept: "application/json",
        },
        next: { revalidate: 300 },
      },
    });

    if (!response.ok) {
      throw new Error(`DolarApi respondió HTTP ${response.status}`);
    }

    const payload: unknown = await response.json();
    const dollars = mapDolarApiPayload(payload, nowIso);

    if (dollars.length === 0) {
      throw new Error("DolarApi no devolvió cotizaciones válidas");
    }

    return {
      dollars,
      source: "dolarapi",
      isFallback: false,
      fetchedAt: nowIso,
    };
  } catch {
    return {
      dollars: FALLBACK_DOLLAR_QUOTES.map((q) => ({ ...q })),
      source: "fallback",
      isFallback: true,
      fetchedAt: nowIso,
    };
  }
}

export async function getMarketSnapshot(
  options: FetchClientOptions = {}
): Promise<MarketSnapshot> {
  const rates = await fetchDollarRates(options);

  return {
    dollars: rates.dollars,
    grains: REFERENCE_GRAIN_PRICES.map((g) => ({ ...g })),
    source: rates.source,
    isFallback: rates.isFallback,
    fetchedAt: rates.fetchedAt,
    disclaimer: rates.isFallback
      ? "Mostrando valores de referencia locales por falta de respuesta de DolarApi. Los granos son valores orientativos de Fase 1."
      : "Cotizaciones de dólar en vivo vía DolarApi (cacheado). Precios de granos orientativos en Fase 1.",
  };
}

export function getFallbackMarketSnapshot(now: Date = new Date()): MarketSnapshot {
  return {
    dollars: FALLBACK_DOLLAR_QUOTES.map((q) => ({ ...q })),
    grains: REFERENCE_GRAIN_PRICES.map((g) => ({ ...g })),
    source: "fallback",
    isFallback: true,
    fetchedAt: now.toISOString(),
    disclaimer:
      "Mostrando valores de referencia locales mientras se consulta DolarApi. Los granos son valores orientativos de Fase 1.",
  };
}

const openMeteoResponseSchema = z.object({
  hourly: z.object({
    time: z.array(z.string()),
    temperature_2m: z.array(z.number().finite()),
    relative_humidity_2m: z.array(z.number().finite()),
    wind_speed_10m: z.array(z.number().finite()),
    precipitation: z.array(z.number().finite()),
  }),
});

export interface HourlyWeatherPoint {
  time: string;
  label: string;
  temperatureC: number;
  humidityPct: number;
  windKmh: number;
  rainMm: number;
  rainNext3hMm: number;
  evaluation: SprayWindowResult;
}

export interface WeatherForecast {
  zone: AgroZone;
  current: HourlyWeatherPoint;
  hourly: HourlyWeatherPoint[];
  source: "open-meteo" | "fallback";
  isFallback: boolean;
  fetchedAt: string;
}

function formatHourLabel(isoTime: string): string {
  const match = /T(\d{2}:\d{2})/.exec(isoTime);
  return match?.[1] ?? isoTime.slice(11, 16) ?? isoTime;
}

function buildFallbackHourly(zone: AgroZone, now: Date): HourlyWeatherPoint[] {
  const baseTempByZone: Record<AgroZone["id"], number> = {
    pergamino: 23,
    rosario: 24,
    cordoba: 25,
    balcarce: 19,
    "santa-fe": 26,
  };
  const baseWindByZone: Record<AgroZone["id"], number> = {
    pergamino: 11,
    rosario: 12,
    cordoba: 16,
    balcarce: 18,
    "santa-fe": 10,
  };
  const baseHumidityByZone: Record<AgroZone["id"], number> = {
    pergamino: 58,
    rosario: 62,
    cordoba: 48,
    balcarce: 66,
    "santa-fe": 64,
  };

  const baseTemp = baseTempByZone[zone.id];
  const baseWind = baseWindByZone[zone.id];
  const baseHumidity = baseHumidityByZone[zone.id];

  const points: HourlyWeatherPoint[] = [];
  for (let i = 0; i < 12; i += 1) {
    const dt = new Date(now.getTime() + i * 3600 * 1000);
    const iso = dt.toISOString().slice(0, 16);
    const hour = dt.getUTCHours();
    const wave = Math.sin((i / 11) * Math.PI);
    const temperatureC = roundTo(baseTemp + wave * 4 - (i > 7 ? 2 : 0), 1);
    const windKmh = roundTo(Math.max(4, baseWind + (i % 4) * 1.5 - (i > 8 ? 3 : 0)), 1);
    const humidityPct = roundTo(Math.min(92, Math.max(35, baseHumidity - wave * 8 + i)), 0);
    const rainMm = i === 9 && zone.id === "balcarce" ? 0.6 : 0;
    const rainNext3hMm = i >= 7 && zone.id === "balcarce" ? 0.6 : 0;

    points.push({
      time: iso,
      label: `${String(hour).padStart(2, "0")}:00`,
      temperatureC,
      humidityPct,
      windKmh,
      rainMm,
      rainNext3hMm,
      evaluation: evaluateSprayWindow({
        windKmh,
        rainNext3hMm,
        temperatureC,
        humidityPct,
      }),
    });
  }

  return points;
}

export async function fetchZoneWeather(
  zoneId: string | null | undefined,
  options: FetchClientOptions = {}
): Promise<WeatherForecast> {
  const zone = getZoneById(zoneId);
  const now = (options.now ?? (() => new Date()))();
  const fetchedAt = now.toISOString();

  try {
    const params = new URLSearchParams({
      latitude: String(zone.latitude),
      longitude: String(zone.longitude),
      hourly: "temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation",
      forecast_days: "2",
      timezone: "America/Argentina/Buenos_Aires",
    });

    const response = await fetchWithTimeout(
      `https://api.open-meteo.com/v1/forecast?${params.toString()}`,
      {
        fetchFn: options.fetchFn,
        timeoutMs: options.timeoutMs,
        init: {
          headers: { Accept: "application/json" },
          next: { revalidate: 600 },
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Open-Meteo respondió HTTP ${response.status}`);
    }

    const raw: unknown = await response.json();
    const parsed = openMeteoResponseSchema.parse(raw);
    const { time, temperature_2m, relative_humidity_2m, wind_speed_10m, precipitation } =
      parsed.hourly;

    const length = Math.min(
      time.length,
      temperature_2m.length,
      relative_humidity_2m.length,
      wind_speed_10m.length,
      precipitation.length
    );

    if (length < 4) {
      throw new Error("Pronóstico horario insuficiente");
    }

    const sliceCount = Math.min(12, length);
    const startIndex = findNearestHourIndex(time, now);

    const hourly: HourlyWeatherPoint[] = [];
    for (let offset = 0; offset < sliceCount; offset += 1) {
      const idx = Math.min(startIndex + offset, length - 1);
      const t = time[idx]!;
      const temperatureC = temperature_2m[idx]!;
      const humidityPct = relative_humidity_2m[idx]!;
      const windKmh = wind_speed_10m[idx]!;
      const rainMm = precipitation[idx]!;

      let rainNext3hMm = 0;
      for (let j = 0; j < 3; j += 1) {
        const rainIdx = idx + j;
        if (rainIdx < length) {
          rainNext3hMm += precipitation[rainIdx] ?? 0;
        }
      }
      rainNext3hMm = roundTo(rainNext3hMm, 2);

      hourly.push({
        time: t,
        label: formatHourLabel(t),
        temperatureC: roundTo(temperatureC, 1),
        humidityPct: roundTo(humidityPct, 0),
        windKmh: roundTo(windKmh, 1),
        rainMm: roundTo(rainMm, 1),
        rainNext3hMm,
        evaluation: evaluateSprayWindow({
          windKmh,
          rainNext3hMm,
          temperatureC,
          humidityPct,
        }),
      });
    }

    return {
      zone,
      current: hourly[0]!,
      hourly,
      source: "open-meteo",
      isFallback: false,
      fetchedAt,
    };
  } catch {
    return getFallbackWeatherForecast(zone.id, now);
  }
}

export function getFallbackWeatherForecast(
  zoneId: string | null | undefined,
  now: Date = new Date()
): WeatherForecast {
  const zone = getZoneById(zoneId);
  const fallbackHourly = buildFallbackHourly(zone, now);
  return {
    zone,
    current: fallbackHourly[0]!,
    hourly: fallbackHourly,
    source: "fallback",
    isFallback: true,
    fetchedAt: now.toISOString(),
  };
}

function findNearestHourIndex(isoTimes: string[], now: Date): number {
  const targetPrefix = now.toISOString().slice(0, 13);
  const exact = isoTimes.findIndex((t) => t.startsWith(targetPrefix));
  if (exact >= 0) return exact;
  return 0;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry<unknown>>();

export async function getCachedValue<T>(
  key: string,
  ttlMs: number,
  loader: () => Promise<T>,
  nowMs: () => number = Date.now
): Promise<T> {
  const existing = memoryCache.get(key) as CacheEntry<T> | undefined;
  const now = nowMs();

  if (existing && existing.expiresAt > now) {
    return existing.value;
  }

  const value = await loader();
  memoryCache.set(key, {
    value,
    expiresAt: now + ttlMs,
  });

  return value;
}

export function clearMemoryCache(): void {
  memoryCache.clear();
}

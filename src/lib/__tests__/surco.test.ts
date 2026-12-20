import { describe, expect, it, vi } from "vitest";
import {
  ARGENTINA_AGRO_ZONES,
  calculateDoseAndContainers,
  evaluateSprayWindow,
  getZoneById,
} from "@/lib/agro-math";
import {
  clearMemoryCache,
  fetchDollarRates,
  fetchZoneWeather,
  getCachedValue,
  getMarketSnapshot,
  mapDolarApiPayload,
  REFERENCE_GRAIN_PRICES,
} from "@/lib/market";

describe("evaluateSprayWindow", () => {
  it("returns optimal when all conditions are safely within thresholds", () => {
    const result = evaluateSprayWindow({
      windKmh: 8,
      rainNext3hMm: 0,
      temperatureC: 21,
      humidityPct: 65,
    });

    expect(result.sprayWindowOk).toBe(true);
    expect(result.status).toBe("optimal");
    expect(result.reasons).toHaveLength(0);
    expect(result.checks.every((c) => c.ok)).toBe(true);
  });

  it("returns caution when valid but close to threshold limits", () => {
    const result = evaluateSprayWindow({
      windKmh: 13.5,
      rainNext3hMm: 0,
      temperatureC: 26,
      humidityPct: 48,
    });

    expect(result.sprayWindowOk).toBe(true);
    expect(result.status).toBe("caution");
    expect(result.reasons).toHaveLength(0);
  });

  it("blocks spraying when wind is 15 km/h or higher", () => {
    const atLimit = evaluateSprayWindow({
      windKmh: 15,
      rainNext3hMm: 0,
      temperatureC: 20,
      humidityPct: 60,
    });

    expect(atLimit.sprayWindowOk).toBe(false);
    expect(atLimit.status).toBe("blocked");
    expect(atLimit.reasons.some((r) => r.includes("Viento alto"))).toBe(true);
  });

  it("blocks spraying when rain is expected in the next 3 hours", () => {
    const result = evaluateSprayWindow({
      windKmh: 7,
      rainNext3hMm: 0.2,
      temperatureC: 20,
      humidityPct: 70,
    });

    expect(result.sprayWindowOk).toBe(false);
    expect(result.status).toBe("blocked");
    expect(result.reasons.some((r) => r.includes("Lluvia prevista"))).toBe(true);
  });

  it("blocks spraying when temperature is 28 °C or higher", () => {
    const result = evaluateSprayWindow({
      windKmh: 6,
      rainNext3hMm: 0,
      temperatureC: 28,
      humidityPct: 60,
    });

    expect(result.sprayWindowOk).toBe(false);
    expect(result.status).toBe("blocked");
    expect(result.reasons.some((r) => r.includes("Temperatura elevada"))).toBe(
      true
    );
  });

  it("blocks spraying when relative humidity is 45 % or lower", () => {
    const result = evaluateSprayWindow({
      windKmh: 6,
      rainNext3hMm: 0,
      temperatureC: 22,
      humidityPct: 45,
    });

    expect(result.sprayWindowOk).toBe(false);
    expect(result.status).toBe("blocked");
    expect(result.reasons.some((r) => r.includes("Humedad baja"))).toBe(true);
  });

  it("reports multiple failure reasons simultaneously", () => {
    const result = evaluateSprayWindow({
      windKmh: 22,
      rainNext3hMm: 1.5,
      temperatureC: 31,
      humidityPct: 35,
    });

    expect(result.sprayWindowOk).toBe(false);
    expect(result.reasons).toHaveLength(4);
  });

  it("throws on invalid out-of-range humidity", () => {
    expect(() =>
      evaluateSprayWindow({
        windKmh: 8,
        rainNext3hMm: 0,
        temperatureC: 22,
        humidityPct: 120,
      })
    ).toThrow();
  });
});

describe("calculateDoseAndContainers", () => {
  it("rounds up to closed containers and calculates leftover and USD/ha accurately", () => {
    const result = calculateDoseAndContainers({
      hectares: 120,
      dosePerHa: 2.2,
      containerSize: 20,
      pricePerContainerUsd: 84,
      unit: "L",
    });

    // 120 * 2.2 = 264 L -> ceil(264 / 20) = 14 containers -> 280 L purchased -> 16 L leftover
    expect(result.totalDoseRequired).toBe(264);
    expect(result.containersNeeded).toBe(14);
    expect(result.totalPurchased).toBe(280);
    expect(result.leftover).toBe(16);
    expect(result.totalCostUsd).toBe(1176);
    expect(result.costPerHaUsd).toBe(9.8);
    expect(result.leftoverValueUsd).toBe(67.2);
    expect(result.utilizationPct).toBe(94.3);
  });

  it("does not add an extra container when total dose is an exact multiple", () => {
    const result = calculateDoseAndContainers({
      hectares: 100,
      dosePerHa: 0.2,
      containerSize: 20,
      pricePerContainerUsd: 150,
      unit: "L",
    });

    expect(result.totalDoseRequired).toBe(20);
    expect(result.containersNeeded).toBe(1);
    expect(result.leftover).toBe(0);
    expect(result.totalCostUsd).toBe(150);
    expect(result.costPerHaUsd).toBe(1.5);
    expect(result.utilizationPct).toBe(100);
  });

  it("handles fractional excess by rounding up cleanly", () => {
    const result = calculateDoseAndContainers({
      hectares: 100.1,
      dosePerHa: 0.2,
      containerSize: 20,
      pricePerContainerUsd: 100,
      unit: "L",
    });

    expect(result.containersNeeded).toBe(2);
    expect(result.totalPurchased).toBe(40);
    expect(result.leftover).toBeCloseTo(19.98, 2);
  });

  it("supports solid unit (kg) and calculates cost per hectare", () => {
    const result = calculateDoseAndContainers({
      hectares: 64,
      dosePerHa: 0.18,
      containerSize: 1,
      pricePerContainerUsd: 52,
      unit: "kg",
    });

    // 64 * 0.18 = 11.52 kg -> 12 bags -> USD 624 -> USD 9.75/ha
    expect(result.unit).toBe("kg");
    expect(result.containersNeeded).toBe(12);
    expect(result.totalCostUsd).toBe(624);
    expect(result.costPerHaUsd).toBe(9.75);
    expect(result.leftover).toBe(0.48);
  });

  it("allows zero price per container for planning volume only", () => {
    const result = calculateDoseAndContainers({
      hectares: 50,
      dosePerHa: 1.5,
      containerSize: 20,
      pricePerContainerUsd: 0,
      unit: "L",
    });

    expect(result.containersNeeded).toBe(4);
    expect(result.totalCostUsd).toBe(0);
    expect(result.costPerHaUsd).toBe(0);
  });

  it("rejects non-positive hectares, dose, or container size", () => {
    expect(() =>
      calculateDoseAndContainers({
        hectares: 0,
        dosePerHa: 1,
        containerSize: 20,
        pricePerContainerUsd: 100,
      })
    ).toThrow();

    expect(() =>
      calculateDoseAndContainers({
        hectares: 10,
        dosePerHa: -1,
        containerSize: 20,
        pricePerContainerUsd: 100,
      })
    ).toThrow();
  });
});

describe("market client (mocked, zero real network calls)", () => {
  it("maps DolarApi payload ordering oficial, mep, blue, mayorista and computes spread", () => {
    const payload = [
      {
        casa: "blue",
        nombre: "Blue",
        compra: 1200,
        venta: 1230,
        fechaActualizacion: "2026-12-20T15:00:00.000Z",
      },
      {
        casa: "bolsa",
        nombre: "Bolsa",
        compra: 1180,
        venta: 1191.8,
        fechaActualizacion: "2026-12-20T15:00:00.000Z",
      },
      {
        casa: "oficial",
        nombre: "Oficial",
        compra: 1100,
        venta: 1144,
        fechaActualizacion: "2026-12-20T15:00:00.000Z",
      },
      {
        casa: "mayorista",
        nombre: "Mayorista",
        compra: 1120,
        venta: 1125.6,
        fechaActualizacion: "2026-12-20T15:00:00.000Z",
      },
      {
        casa: "cripto",
        nombre: "Cripto",
        compra: 1210,
        venta: 1220,
      },
    ];

    const quotes = mapDolarApiPayload(payload, "2026-12-20T16:00:00.000Z");
    expect(quotes.map((q) => q.id)).toEqual([
      "oficial",
      "mep",
      "blue",
      "mayorista",
    ]);
    expect(quotes[0]?.spreadPct).toBe(4);
    expect(quotes[1]?.name).toBe("MEP");
    expect(quotes[2]?.spreadPct).toBe(2.5);
  });

  it("fetches dollar rates cleanly with mocked fetchFn", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify([
          { casa: "oficial", nombre: "Oficial", compra: 1110, venta: 1150 },
          { casa: "bolsa", nombre: "Bolsa", compra: 1175, venta: 1185 },
          { casa: "blue", nombre: "Blue", compra: 1205, venta: 1225 },
          { casa: "mayorista", nombre: "Mayorista", compra: 1130, venta: 1133 },
        ]),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    const snapshot = await getMarketSnapshot({
      fetchFn: mockFetch,
      now: () => new Date("2026-12-20T19:00:00.000Z"),
    });

    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(snapshot.source).toBe("dolarapi");
    expect(snapshot.isFallback).toBe(false);
    expect(snapshot.dollars).toHaveLength(4);
    expect(snapshot.grains).toHaveLength(REFERENCE_GRAIN_PRICES.length);
  });

  it("falls back safely when DolarApi responds with HTTP 500", async () => {
    const mockFetch = vi
      .fn<typeof fetch>()
      .mockResolvedValue(new Response("error", { status: 500 }));

    const result = await fetchDollarRates({ fetchFn: mockFetch });

    expect(result.source).toBe("fallback");
    expect(result.isFallback).toBe(true);
    expect(result.dollars).toHaveLength(4);
  });

  it("falls back safely when fetch throws a network or abort error", async () => {
    const mockFetch = vi
      .fn<typeof fetch>()
      .mockRejectedValue(new DOMException("Aborted", "AbortError"));

    const result = await fetchDollarRates({ fetchFn: mockFetch, timeoutMs: 50 });

    expect(result.source).toBe("fallback");
    expect(result.isFallback).toBe(true);
    expect(result.dollars.map((d) => d.id)).toEqual([
      "oficial",
      "mep",
      "blue",
      "mayorista",
    ]);
  });

  it("falls back safely when Open-Meteo fails", async () => {
    const mockFetch = vi
      .fn<typeof fetch>()
      .mockRejectedValue(new Error("offline"));

    const weather = await fetchZoneWeather("rosario", {
      fetchFn: mockFetch,
      now: () => new Date("2026-12-20T12:00:00.000Z"),
    });

    expect(weather.source).toBe("fallback");
    expect(weather.isFallback).toBe(true);
    expect(weather.zone.id).toBe("rosario");
    expect(weather.hourly).toHaveLength(12);
  });

  it("evaluates rainNext3hMm across the upcoming 3 hours from mocked Open-Meteo response", async () => {
    const mockFetch = vi.fn<typeof fetch>().mockResolvedValue(
      new Response(
        JSON.stringify({
          hourly: {
            time: [
              "2026-12-20T12:00",
              "2026-12-20T13:00",
              "2026-12-20T14:00",
              "2026-12-20T15:00",
              "2026-12-20T16:00",
            ],
            temperature_2m: [21, 22, 23, 24, 24],
            relative_humidity_2m: [62, 60, 58, 56, 55],
            wind_speed_10m: [9, 10, 11, 12, 10],
            precipitation: [0, 0, 0.8, 0, 0],
          },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      )
    );

    const weather = await fetchZoneWeather("pergamino", {
      fetchFn: mockFetch,
      now: () => new Date("2026-12-20T12:00:00.000Z"),
    });

    expect(weather.source).toBe("open-meteo");
    expect(weather.isFallback).toBe(false);
    expect(weather.current.rainNext3hMm).toBe(0.8);
    expect(weather.current.evaluation.sprayWindowOk).toBe(false);
    expect(weather.hourly[3]?.rainNext3hMm).toBe(0);
    expect(weather.hourly[3]?.evaluation.sprayWindowOk).toBe(true);
  });

  it("caches values in memory until TTL expires", async () => {
    clearMemoryCache();
    let currentTime = 1000;
    const loader = vi.fn().mockResolvedValueOnce("first").mockResolvedValueOnce("second");

    const v1 = await getCachedValue("k", 5000, loader, () => currentTime);
    currentTime = 4000;
    const v2 = await getCachedValue("k", 5000, loader, () => currentTime);
    currentTime = 7000;
    const v3 = await getCachedValue("k", 5000, loader, () => currentTime);

    expect(v1).toBe("first");
    expect(v2).toBe("first");
    expect(v3).toBe("second");
    expect(loader).toHaveBeenCalledTimes(2);
  });

  it("resolves known agro zones and defaults unknown ids to Pergamino", () => {
    expect(ARGENTINA_AGRO_ZONES.map((z) => z.id)).toEqual([
      "pergamino",
      "rosario",
      "cordoba",
      "balcarce",
      "santa-fe",
    ]);
    expect(getZoneById("balcarce").name).toBe("Balcarce");
    expect(getZoneById("inexistente").id).toBe("pergamino");
  });
});

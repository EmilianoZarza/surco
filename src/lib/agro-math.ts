import { z } from "zod";

export const SPRAY_RULES = {
  maxWindKmh: 15,
  maxRainNext3hMm: 0,
  maxTempC: 28,
  minHumidityPct: 45,
} as const;

export const sprayConditionsSchema = z.object({
  windKmh: z.number().finite().min(0).max(200),
  rainNext3hMm: z.number().finite().min(0).max(500),
  temperatureC: z.number().finite().min(-20).max(60),
  humidityPct: z.number().finite().min(0).max(100),
});

export type SprayConditions = z.infer<typeof sprayConditionsSchema>;

export interface SprayCheckItem {
  id: "wind" | "rain" | "temperature" | "humidity";
  label: string;
  valueLabel: string;
  ruleLabel: string;
  ok: boolean;
  severity: "optimal" | "caution" | "blocked";
}

export interface SprayWindowResult {
  sprayWindowOk: boolean;
  status: "optimal" | "caution" | "blocked";
  checks: SprayCheckItem[];
  reasons: string[];
  summary: string;
}

/**
 * Evaluates whether field weather conditions meet a safe spraying window.
 * Criteria:
 * - wind < 15 km/h
 * - no rain in the next 3 hours (rainNext3hMm === 0)
 * - temperature < 28 °C
 * - relative humidity > 45 %
 */
export function evaluateSprayWindow(input: SprayConditions): SprayWindowResult {
  const parsed = sprayConditionsSchema.parse(input);

  const windOk = parsed.windKmh < SPRAY_RULES.maxWindKmh;
  const rainOk = parsed.rainNext3hMm <= SPRAY_RULES.maxRainNext3hMm;
  const tempOk = parsed.temperatureC < SPRAY_RULES.maxTempC;
  const humidityOk = parsed.humidityPct > SPRAY_RULES.minHumidityPct;

  const checks: SprayCheckItem[] = [
    {
      id: "wind",
      label: "Viento",
      valueLabel: `${formatNumber(roundTo(parsed.windKmh, 1), 1)} km/h`,
      ruleLabel: `< ${SPRAY_RULES.maxWindKmh} km/h`,
      ok: windOk,
      severity: windOk
        ? parsed.windKmh >= 12
          ? "caution"
          : "optimal"
        : "blocked",
    },
    {
      id: "rain",
      label: "Lluvia próximas 3 h",
      valueLabel: `${formatNumber(roundTo(parsed.rainNext3hMm, 1), 1)} mm`,
      ruleLabel: "0 mm",
      ok: rainOk,
      severity: rainOk ? "optimal" : "blocked",
    },
    {
      id: "temperature",
      label: "Temperatura",
      valueLabel: `${formatNumber(roundTo(parsed.temperatureC, 1), 1)} °C`,
      ruleLabel: `< ${SPRAY_RULES.maxTempC} °C`,
      ok: tempOk,
      severity: tempOk
        ? parsed.temperatureC >= 25
          ? "caution"
          : "optimal"
        : "blocked",
    },
    {
      id: "humidity",
      label: "Humedad relativa",
      valueLabel: `${formatNumber(roundTo(parsed.humidityPct, 0), 0)} %`,
      ruleLabel: `> ${SPRAY_RULES.minHumidityPct} %`,
      ok: humidityOk,
      severity: humidityOk
        ? parsed.humidityPct <= 52
          ? "caution"
          : "optimal"
        : "blocked",
    },
  ];

  const reasons: string[] = [];
  if (!windOk) {
    reasons.push(
      `Viento alto (${formatNumber(roundTo(parsed.windKmh, 1), 1)} km/h): riesgo de deriva.`
    );
  }
  if (!rainOk) {
    reasons.push(
      `Lluvia prevista (${formatNumber(roundTo(parsed.rainNext3hMm, 1), 1)} mm en 3 h): riesgo de lavado.`
    );
  }
  if (!tempOk) {
    reasons.push(
      `Temperatura elevada (${formatNumber(roundTo(parsed.temperatureC, 1), 1)} °C): mayor evaporación.`
    );
  }
  if (!humidityOk) {
    reasons.push(
      `Humedad baja (${formatNumber(roundTo(parsed.humidityPct, 0), 0)} %): gotas expuestas a evaporación.`
    );
  }

  const sprayWindowOk = windOk && rainOk && tempOk && humidityOk;

  let status: SprayWindowResult["status"] = "optimal";
  if (!sprayWindowOk) {
    status = "blocked";
  } else if (checks.some((c) => c.severity === "caution")) {
    status = "caution";
  }

  const summary = !sprayWindowOk
    ? "No aplicar: se detectan condiciones fuera de ventana segura."
    : status === "caution"
      ? "Ventana habilitada con precaución: seguí monitoreando ráfagas y humedad."
      : "Ventana óptima para pulverizar.";

  return {
    sprayWindowOk,
    status,
    checks,
    reasons,
    summary,
  };
}

export const doseUnitSchema = z.enum(["L", "kg"]);
export type DoseUnit = z.infer<typeof doseUnitSchema>;

export const doseInputSchema = z.object({
  hectares: z.number().finite().positive("La superficie debe ser mayor a 0 ha."),
  dosePerHa: z.number().finite().positive("La dosis por hectárea debe ser mayor a 0."),
  containerSize: z.number().finite().positive("El tamaño del envase debe ser mayor a 0."),
  pricePerContainerUsd: z
    .number()
    .finite()
    .min(0, "El precio por envase no puede ser negativo."),
  unit: doseUnitSchema.default("L"),
});

export type DoseCalculationInput = z.input<typeof doseInputSchema>;

export interface DoseCalculationResult {
  hectares: number;
  dosePerHa: number;
  containerSize: number;
  pricePerContainerUsd: number;
  unit: DoseUnit;
  totalDoseRequired: number;
  containersNeeded: number;
  totalPurchased: number;
  leftover: number;
  totalCostUsd: number;
  costPerHaUsd: number;
  appliedCostUsd: number;
  leftoverValueUsd: number;
  utilizationPct: number;
}

const FLOAT_EPSILON = 1e-9;

/**
 * Calculates required agrochemical volume, closed containers (always rounded up),
 * leftover stock, total cost in USD, and USD/ha.
 */
export function calculateDoseAndContainers(
  input: DoseCalculationInput
): DoseCalculationResult {
  const parsed = doseInputSchema.parse(input);

  const totalDoseRequiredRaw = parsed.hectares * parsed.dosePerHa;
  const containersNeeded = Math.max(
    1,
    Math.ceil((totalDoseRequiredRaw - FLOAT_EPSILON) / parsed.containerSize)
  );
  const totalPurchasedRaw = containersNeeded * parsed.containerSize;
  const leftoverRaw = Math.max(0, totalPurchasedRaw - totalDoseRequiredRaw);

  const totalCostRaw = containersNeeded * parsed.pricePerContainerUsd;
  const costPerHaRaw = totalCostRaw / parsed.hectares;
  const appliedCostRaw =
    (totalDoseRequiredRaw / parsed.containerSize) * parsed.pricePerContainerUsd;
  const leftoverValueRaw = Math.max(0, totalCostRaw - appliedCostRaw);
  const utilizationRaw = (totalDoseRequiredRaw / totalPurchasedRaw) * 100;

  return {
    hectares: parsed.hectares,
    dosePerHa: parsed.dosePerHa,
    containerSize: parsed.containerSize,
    pricePerContainerUsd: parsed.pricePerContainerUsd,
    unit: parsed.unit,
    totalDoseRequired: roundTo(totalDoseRequiredRaw, 4),
    containersNeeded,
    totalPurchased: roundTo(totalPurchasedRaw, 4),
    leftover: roundTo(leftoverRaw, 4),
    totalCostUsd: roundTo(totalCostRaw, 2),
    costPerHaUsd: roundTo(costPerHaRaw, 2),
    appliedCostUsd: roundTo(appliedCostRaw, 2),
    leftoverValueUsd: roundTo(leftoverValueRaw, 2),
    utilizationPct: roundTo(utilizationRaw, 1),
  };
}

export interface AgroZone {
  id: "pergamino" | "rosario" | "cordoba" | "balcarce" | "santa-fe";
  name: string;
  province: string;
  region: string;
  latitude: number;
  longitude: number;
}

export const ARGENTINA_AGRO_ZONES: readonly AgroZone[] = [
  {
    id: "pergamino",
    name: "Pergamino",
    province: "Buenos Aires",
    region: "Zona Núcleo",
    latitude: -33.89,
    longitude: -60.5736,
  },
  {
    id: "rosario",
    name: "Rosario",
    province: "Santa Fe",
    region: "Polo Agroexportador",
    latitude: -32.9442,
    longitude: -60.6505,
  },
  {
    id: "cordoba",
    name: "Córdoba",
    province: "Córdoba",
    region: "Centro",
    latitude: -31.4201,
    longitude: -64.1888,
  },
  {
    id: "balcarce",
    name: "Balcarce",
    province: "Buenos Aires",
    region: "Sudeste Bonaerense",
    latitude: -37.8467,
    longitude: -58.2556,
  },
  {
    id: "santa-fe",
    name: "Santa Fe",
    province: "Santa Fe",
    region: "Litoral",
    latitude: -31.6333,
    longitude: -60.7,
  },
] as const;

export function getZoneById(zoneId: string | null | undefined): AgroZone {
  const normalized = zoneId?.trim().toLowerCase();
  const match = ARGENTINA_AGRO_ZONES.find((zone) => zone.id === normalized);
  return match ?? ARGENTINA_AGRO_ZONES[0]!;
}

export function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function formatArs(value: number, decimals = 2): string {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function formatUsd(value: number, decimals = 2): string {
  return `USD ${new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)}`;
}

export function formatNumber(value: number, maxDecimals = 2): string {
  return new Intl.NumberFormat("es-AR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

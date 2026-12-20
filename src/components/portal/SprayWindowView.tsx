"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  CloudRain,
  Droplets,
  MapPin,
  RefreshCw,
  Thermometer,
  Wind,
  XCircle,
} from "lucide-react";
import { ARGENTINA_AGRO_ZONES, formatNumber, type AgroZone } from "@/lib/agro-math";
import type { WeatherForecast } from "@/lib/market";

interface SprayWindowViewProps {
  initialForecast: WeatherForecast;
}

const CHECK_ICON_MAP = {
  wind: Wind,
  rain: CloudRain,
  temperature: Thermometer,
  humidity: Droplets,
} as const;

export function SprayWindowView({ initialForecast }: SprayWindowViewProps) {
  const [selectedZone, setSelectedZone] = useState<AgroZone["id"]>(
    initialForecast.zone.id
  );
  const [forecast, setForecast] = useState<WeatherForecast>(initialForecast);
  const [loading, setLoading] = useState(false);

  async function loadZone(zoneId: AgroZone["id"]) {
    setSelectedZone(zoneId);
    setLoading(true);
    try {
      const res = await fetch(`/api/weather?zone=${encodeURIComponent(zoneId)}`);
      if (res.ok) {
        const json = (await res.json()) as WeatherForecast;
        setForecast(json);
      }
    } catch {
      // Keep last valid forecast
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadZone("pergamino");
  }, []);

  const currentEval = forecast.current.evaluation;

  const bannerStyle =
    currentEval.status === "optimal"
      ? {
          bg: "bg-[#15803D]/10 border-[#15803D]/30",
          text: "text-[#15803D]",
          badge: "VENTANA ÓPTIMA",
          Icon: CheckCircle2,
        }
      : currentEval.status === "caution"
        ? {
            bg: "bg-[#D97706]/10 border-[#D97706]/30",
            text: "text-[#D97706]",
            badge: "CON PRECAUCIÓN",
            Icon: AlertTriangle,
          }
        : {
            bg: "bg-[#DC2626]/10 border-[#DC2626]/30",
            text: "text-[#DC2626]",
            badge: "NO APLICAR",
            Icon: XCircle,
          };

  const BannerIcon = bannerStyle.Icon;

  return (
    <div className="space-y-8">
      {/* Zone selector */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {ARGENTINA_AGRO_ZONES.map((zone) => {
            const active = selectedZone === zone.id;
            return (
              <button
                key={zone.id}
                type="button"
                onClick={() => void loadZone(zone.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-[#14532D] bg-[#14532D] text-white"
                    : "border-[#E2E5DF] bg-white text-[#111814] hover:border-[#14532D]"
                }`}
              >
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                {zone.name}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => void loadZone(selectedZone)}
          disabled={loading}
          className="surco-btn-secondary inline-flex items-center gap-1.5 px-3.5 py-2 text-sm disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            strokeWidth={1.75}
          />
          Actualizar
        </button>
      </div>

      {/* Main status banner */}
      <div
        className={`rounded-xl border p-6 transition-opacity ${
          loading ? "opacity-60" : "opacity-100"
        } ${bannerStyle.bg}`}
      >
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-start gap-3">
            <BannerIcon
              className={`mt-0.5 h-7 w-7 shrink-0 ${bannerStyle.text}`}
              strokeWidth={1.75}
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-md bg-white/80 px-2 py-0.5 text-xs font-bold tracking-wide ${bannerStyle.text}`}
                >
                  {bannerStyle.badge}
                </span>
                <span className="text-sm font-semibold text-[#111814]">
                  {forecast.zone.name}, {forecast.zone.province}
                </span>
                <span className="text-xs text-[#4B5563]">
                  ({forecast.zone.region})
                </span>
              </div>
              <p className="mt-1.5 text-base font-medium text-[#111814]">
                {currentEval.summary}
              </p>
              {currentEval.reasons.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm text-[#4B5563]">
                  {currentEval.reasons.map((reason) => (
                    <li key={reason}>• {reason}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="shrink-0 rounded-lg border border-[#E2E5DF] bg-white px-4 py-3 text-right">
            <p className="text-[11px] font-medium uppercase tracking-wide text-[#4B5563]">
              Indicador técnico
            </p>
            <p className={`tabular-data text-sm font-bold ${bannerStyle.text}`}>
              sprayWindowOk: {String(currentEval.sprayWindowOk)}
            </p>
            <p className="mt-0.5 text-[11px] text-[#4B5563]">
              {forecast.isFallback ? "Estimación local" : "Open-Meteo en vivo"}
            </p>
          </div>
        </div>
      </div>

      {/* Four agronomic rule checks */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {currentEval.checks.map((check) => {
          const Icon = CHECK_ICON_MAP[check.id];
          const color =
            check.severity === "optimal"
              ? "text-[#15803D]"
              : check.severity === "caution"
                ? "text-[#D97706]"
                : "text-[#DC2626]";

          return (
            <div key={check.id} className="surco-card p-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F7F6F1] text-[#111814]">
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className={`text-xs font-semibold ${color}`}>
                  {check.ok ? "OK" : "Fuera de rango"}
                </span>
              </div>
              <p className="mt-4 text-xs font-medium text-[#4B5563]">
                {check.label}
              </p>
              <p className="tabular-data mt-1 text-2xl font-bold text-[#111814]">
                {check.valueLabel}
              </p>
              <p className="mt-1 text-xs text-[#4B5563]">
                Regla: <span className="tabular-data font-medium">{check.ruleLabel}</span>
              </p>
            </div>
          );
        })}
      </div>

      {/* Hourly table */}
      <section>
        <h2 className="text-xl font-bold text-[#111814]">
          Próximas 12 horas en {forecast.zone.name}
        </h2>
        <div className="surco-card mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#E2E5DF] bg-[#F7F6F1] text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                <tr>
                  <th className="px-4 py-3">Hora</th>
                  <th className="px-4 py-3 text-right">Viento</th>
                  <th className="px-4 py-3 text-right">Temp.</th>
                  <th className="px-4 py-3 text-right">Humedad</th>
                  <th className="px-4 py-3 text-right">Lluvia 3h</th>
                  <th className="px-4 py-3 text-right">Ventana</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5DF]">
                {forecast.hourly.map((point) => {
                  const ev = point.evaluation;
                  const chip =
                    ev.status === "optimal"
                      ? "bg-[#15803D]/10 text-[#15803D]"
                      : ev.status === "caution"
                        ? "bg-[#D97706]/10 text-[#D97706]"
                        : "bg-[#DC2626]/10 text-[#DC2626]";

                  return (
                    <tr key={point.time} className="hover:bg-[#F7F6F1]/50">
                      <td className="tabular-data px-4 py-3 font-semibold text-[#111814]">
                        {point.label}
                      </td>
                      <td className="tabular-data px-4 py-3 text-right text-[#111814]">
                        {formatNumber(point.windKmh, 1)} km/h
                      </td>
                      <td className="tabular-data px-4 py-3 text-right text-[#111814]">
                        {formatNumber(point.temperatureC, 1)} °C
                      </td>
                      <td className="tabular-data px-4 py-3 text-right text-[#111814]">
                        {formatNumber(point.humidityPct, 0)} %
                      </td>
                      <td className="tabular-data px-4 py-3 text-right text-[#111814]">
                        {formatNumber(point.rainNext3hMm, 1)} mm
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${chip}`}
                        >
                          {ev.sprayWindowOk
                            ? ev.status === "caution"
                              ? "Precaución"
                              : "Óptima"
                            : "No aplicar"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}

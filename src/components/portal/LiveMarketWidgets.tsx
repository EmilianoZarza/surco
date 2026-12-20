"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  TrendingUp,
  Wind,
} from "lucide-react";
import { formatArs, formatNumber } from "@/lib/agro-math";
import type { MarketSnapshot, WeatherForecast } from "@/lib/market";

interface LiveWidgetsProps {
  initialMarket: MarketSnapshot;
  initialWeather: WeatherForecast;
}

export function LiveMarketWidgets({
  initialMarket,
  initialWeather,
}: LiveWidgetsProps) {
  const [market, setMarket] = useState<MarketSnapshot>(initialMarket);
  const [weather, setWeather] = useState<WeatherForecast>(initialWeather);

  useEffect(() => {
    let cancelled = false;

    async function refreshLive() {
      try {
        const [marketRes, weatherRes] = await Promise.all([
          fetch("/api/market"),
          fetch("/api/weather?zone=pergamino"),
        ]);
        if (!cancelled && marketRes.ok) {
          const data = (await marketRes.json()) as MarketSnapshot;
          setMarket(data);
        }
        if (!cancelled && weatherRes.ok) {
          const data = (await weatherRes.json()) as WeatherForecast;
          setWeather(data);
        }
      } catch {
        // Keep initial snapshot cleanly on transient network error
      }
    }

    void refreshLive();
    return () => {
      cancelled = true;
    };
  }, []);

  const oficial = market.dollars.find((d) => d.id === "oficial");
  const mep = market.dollars.find((d) => d.id === "mep");
  const blue = market.dollars.find((d) => d.id === "blue");
  const soja = market.grains.find((g) => g.id === "soja");
  const spray = weather.current.evaluation;

  const statusMeta =
    spray.status === "optimal"
      ? {
          label: "Óptima para aplicar",
          cls: "bg-[#15803D]/10 text-[#15803D] border-[#15803D]/25",
          icon: CheckCircle2,
        }
      : spray.status === "caution"
        ? {
            label: "Habilitada con precaución",
            cls: "bg-[#D97706]/10 text-[#D97706] border-[#D97706]/25",
            icon: AlertTriangle,
          }
        : {
            label: "No aplicar ahora",
            cls: "bg-[#DC2626]/10 text-[#DC2626] border-[#DC2626]/25",
            icon: XCircle,
          };

  const StatusIcon = statusMeta.icon;

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {/* Live Dollar Widget */}
      <div className="surco-card p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0F766E]/10 text-[#0F766E]">
              <TrendingUp className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#111814]">
                Dólar Agro hoy
              </h2>
              <p className="text-xs text-[#4B5563]">
                {market.isFallback ? "Referencia local" : "En vivo · DolarApi"}
              </p>
            </div>
          </div>
          <Link
            href="/mercado"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
          >
            Ver mercado
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3">
          {[oficial, mep, blue].map((item) =>
            item ? (
              <div
                key={item.id}
                className="rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/60 p-3"
              >
                <p className="text-[11px] font-medium uppercase tracking-wide text-[#4B5563]">
                  {item.name}
                </p>
                <p className="tabular-data mt-1 text-base font-semibold text-[#111814] sm:text-lg">
                  {formatArs(item.sell, 0)}
                </p>
                <p className="tabular-data mt-0.5 text-[11px] text-[#4B5563]">
                  Compra {formatArs(item.buy, 0)}
                </p>
              </div>
            ) : null
          )}
        </div>

        {soja && (
          <div className="mt-3 flex items-center justify-between border-t border-[#E2E5DF] pt-3 text-xs text-[#4B5563]">
            <span>Referencia Soja ({soja.port})</span>
            <span className="tabular-data font-semibold text-[#111814]">
              USD {formatNumber(soja.priceUsdTn, 1)} / tn
            </span>
          </div>
        )}
      </div>

      {/* Live Spray Window Widget */}
      <div className="surco-card p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#14532D]/10 text-[#14532D]">
              <Wind className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[#111814]">
                Ventana de pulverización · {weather.zone.name}
              </h2>
              <p className="text-xs text-[#4B5563]">
                {weather.isFallback ? "Estimación local" : "En vivo · Open-Meteo"}
              </p>
            </div>
          </div>
          <Link
            href="/pulverizacion"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#14532D] hover:underline"
          >
            Cambiar zona
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <div
          className={`mt-4 flex items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-semibold ${statusMeta.cls}`}
        >
          <StatusIcon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
          <span>{statusMeta.label}</span>
          <span className="tabular-data ml-auto text-xs font-medium opacity-85">
            sprayWindowOk: {spray.sprayWindowOk ? "true" : "false"}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-4 gap-2 text-center">
          <div className="rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/60 p-2">
            <p className="text-[11px] text-[#4B5563]">Viento</p>
            <p className="tabular-data text-sm font-semibold text-[#111814]">
              {formatNumber(weather.current.windKmh, 1)}
            </p>
            <p className="text-[10px] text-[#4B5563]">km/h</p>
          </div>
          <div className="rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/60 p-2">
            <p className="text-[11px] text-[#4B5563]">Temp.</p>
            <p className="tabular-data text-sm font-semibold text-[#111814]">
              {formatNumber(weather.current.temperatureC, 1)}
            </p>
            <p className="text-[10px] text-[#4B5563]">°C</p>
          </div>
          <div className="rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/60 p-2">
            <p className="text-[11px] text-[#4B5563]">Humedad</p>
            <p className="tabular-data text-sm font-semibold text-[#111814]">
              {formatNumber(weather.current.humidityPct, 0)}
            </p>
            <p className="text-[10px] text-[#4B5563]">%</p>
          </div>
          <div className="rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/60 p-2">
            <p className="text-[11px] text-[#4B5563]">Lluvia 3h</p>
            <p className="tabular-data text-sm font-semibold text-[#111814]">
              {formatNumber(weather.current.rainNext3hMm, 1)}
            </p>
            <p className="text-[10px] text-[#4B5563]">mm</p>
          </div>
        </div>
      </div>
    </div>
  );
}

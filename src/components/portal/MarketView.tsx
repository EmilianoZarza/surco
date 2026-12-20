"use client";

import { useEffect, useState } from "react";
import { RefreshCw, TrendingDown, TrendingUp, Info } from "lucide-react";
import { formatArs, formatNumber } from "@/lib/agro-math";
import type { MarketSnapshot } from "@/lib/market";

interface MarketViewProps {
  initialData: MarketSnapshot;
}

export function MarketView({ initialData }: MarketViewProps) {
  const [data, setData] = useState<MarketSnapshot>(initialData);
  const [loading, setLoading] = useState(false);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch("/api/market", { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as MarketSnapshot;
        setData(json);
      }
    } catch {
      // Keep previous snapshot cleanly
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F766E]/10 px-3 py-1 text-xs font-semibold text-[#0F766E]">
            {data.isFallback ? "Modo referencia local" : "Fuente: DolarApi (cacheado)"}
          </span>
          <p className="mt-2 text-xs text-[#4B5563]">
            Última consulta:{" "}
            <span className="tabular-data font-medium text-[#111814]">
              {new Date(data.fetchedAt).toLocaleString("es-AR", {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={() => void refresh()}
          disabled={loading}
          className="surco-btn-secondary inline-flex items-center gap-2 px-4 py-2 text-sm disabled:opacity-60"
        >
          <RefreshCw
            className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
            strokeWidth={1.75}
          />
          {loading ? "Actualizando..." : "Actualizar cotizaciones"}
        </button>
      </div>

      {/* Dollar Cards */}
      <section>
        <h2 className="text-xl font-bold text-[#111814]">Tipos de cambio</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {data.dollars.map((quote) => (
            <div key={quote.id} className="surco-card p-5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#111814]">
                  Dólar {quote.name}
                </span>
                <span className="tabular-data rounded-md bg-[#F7F6F1] px-2 py-0.5 text-[11px] font-medium text-[#4B5563]">
                  Brecha {formatNumber(quote.spreadPct, 2)} %
                </span>
              </div>

              <div className="mt-4">
                <p className="text-xs text-[#4B5563]">Venta</p>
                <p className="tabular-data text-3xl font-bold text-[#111814]">
                  {formatArs(quote.sell, 2)}
                </p>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[#E2E5DF] pt-3 text-xs">
                <span className="text-[#4B5563]">Compra</span>
                <span className="tabular-data font-semibold text-[#111814]">
                  {formatArs(quote.buy, 2)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reference Grains Table */}
      <section>
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-xl font-bold text-[#111814]">
              Precios de referencia de granos
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              Valores orientativos en USD por tonelada (Fase 1 · integración pizarra
              en vivo prevista en Fase 2).
            </p>
          </div>
        </div>

        <div className="surco-card mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-[#E2E5DF] bg-[#F7F6F1] text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                <tr>
                  <th className="px-5 py-3">Grano</th>
                  <th className="px-5 py-3">Puerto</th>
                  <th className="px-5 py-3">Posición</th>
                  <th className="px-5 py-3 text-right">Precio (USD/tn)</th>
                  <th className="px-5 py-3 text-right">Var. diaria</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5DF]">
                {data.grains.map((row) => {
                  const positive = row.variationPct >= 0;
                  return (
                    <tr key={row.id} className="hover:bg-[#F7F6F1]/50">
                      <td className="px-5 py-3.5 font-semibold text-[#111814]">
                        {row.grain}
                      </td>
                      <td className="px-5 py-3.5 text-[#4B5563]">{row.port}</td>
                      <td className="px-5 py-3.5 text-[#4B5563]">{row.contract}</td>
                      <td className="tabular-data px-5 py-3.5 text-right font-semibold text-[#111814]">
                        USD {formatNumber(row.priceUsdTn, 2)}
                      </td>
                      <td className="tabular-data px-5 py-3.5 text-right font-semibold">
                        <span
                          className={`inline-flex items-center justify-end gap-1 ${
                            positive ? "text-[#15803D]" : "text-[#DC2626]"
                          }`}
                        >
                          {positive ? (
                            <TrendingUp className="h-3.5 w-3.5" strokeWidth={1.75} />
                          ) : (
                            <TrendingDown className="h-3.5 w-3.5" strokeWidth={1.75} />
                          )}
                          {positive ? "+" : ""}
                          {formatNumber(row.variationPct, 2)} %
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

      <div className="flex items-start gap-2.5 rounded-xl border border-[#E2E5DF] bg-white p-4 text-xs leading-relaxed text-[#4B5563]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" strokeWidth={1.75} />
        <p>{data.disclaimer}</p>
      </div>
    </div>
  );
}

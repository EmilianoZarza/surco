import type { Metadata } from "next";
import { MarketView } from "@/components/portal/MarketView";
import { getFallbackMarketSnapshot } from "@/lib/market";

export const metadata: Metadata = {
  title: "Mercado — Dólar agro y granos",
  description:
    "Cotizaciones de dólar oficial, MEP, blue y mayorista más precios de referencia de soja, maíz, trigo y girasol.",
};

export default function MercadoPage() {
  const initialData = getFallbackMarketSnapshot();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
          Surco Portal · Mercado
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#111814] sm:text-4xl">
          Dólar agro y referencia de granos
        </h1>
        <p className="mt-2 text-base text-[#4B5563]">
          Seguí la brecha cambiaria antes de fijar granos o cerrar compras de
          insumos.
        </p>
      </div>

      <div className="mt-8">
        <MarketView initialData={initialData} />
      </div>
    </div>
  );
}

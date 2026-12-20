import type { Metadata } from "next";
import { SprayWindowView } from "@/components/portal/SprayWindowView";
import { getFallbackWeatherForecast } from "@/lib/market";

export const metadata: Metadata = {
  title: "Ventana de pulverización",
  description:
    "Pronóstico por zona productiva argentina con cálculo automático de sprayWindowOk (viento, lluvia 3 h, temperatura y humedad).",
};

export default function PulverizacionPage() {
  const initialForecast = getFallbackWeatherForecast("pergamino");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
          Surco Portal · Clima y aplicación
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#111814] sm:text-4xl">
          Ventana de pulverización por zona
        </h1>
        <p className="mt-2 text-base text-[#4B5563]">
          Chequeá las próximas 12 horas antes de mandar el mosquito al lote.
          Reglas: viento &lt; 15 km/h, sin lluvia en 3 h, temp &lt; 28 °C y
          humedad &gt; 45 %.
        </p>
      </div>

      <div className="mt-8">
        <SprayWindowView initialForecast={initialForecast} />
      </div>
    </div>
  );
}

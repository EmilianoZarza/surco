import type { Metadata } from "next";
import { DoseCalculatorView } from "@/components/portal/DoseCalculatorView";

export const metadata: Metadata = {
  title: "Calculadora de dosis y envases cerrados",
  description:
    "Calculá la cantidad exacta de envases cerrados redondeando siempre hacia arriba, el sobrante y el costo USD por hectárea.",
};

export default function CalculadoraPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
          Surco Portal · Herramienta técnica
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#111814] sm:text-4xl">
          Calculadora de dosis y envases cerrados
        </h1>
        <p className="mt-2 text-base text-[#4B5563]">
          Evitá comprar de menos o subestimar el costo real por hectárea.
          Ingresá superficie, dosis y presentación para ver envases a pedir y
          sobrante.
        </p>
      </div>

      <div className="mt-8">
        <DoseCalculatorView />
      </div>
    </div>
  );
}

"use client";

import { useMemo, useState } from "react";
import { Calculator, PackageCheck, RotateCcw } from "lucide-react";
import {
  calculateDoseAndContainers,
  formatNumber,
  formatUsd,
  type DoseUnit,
} from "@/lib/agro-math";

const PRESETS = [
  {
    name: "Barbecho (Glifosato)",
    hectares: "120",
    dosePerHa: "2.2",
    containerSize: "20",
    pricePerContainerUsd: "84",
    unit: "L" as DoseUnit,
  },
  {
    name: "Fungicida foliar",
    hectares: "85",
    dosePerHa: "0.45",
    containerSize: "5",
    pricePerContainerUsd: "138",
    unit: "L" as DoseUnit,
  },
  {
    name: "Herbicida sólido (WDG)",
    hectares: "64",
    dosePerHa: "0.18",
    containerSize: "1",
    pricePerContainerUsd: "52",
    unit: "kg" as DoseUnit,
  },
];

export function DoseCalculatorView() {
  const [hectares, setHectares] = useState("120");
  const [dosePerHa, setDosePerHa] = useState("2.2");
  const [containerSize, setContainerSize] = useState("20");
  const [pricePerContainerUsd, setPricePerContainerUsd] = useState("84");
  const [unit, setUnit] = useState<DoseUnit>("L");

  const calculation = useMemo(() => {
    const ha = Number(hectares);
    const dose = Number(dosePerHa);
    const size = Number(containerSize);
    const price = Number(pricePerContainerUsd);

    if (
      !Number.isFinite(ha) ||
      !Number.isFinite(dose) ||
      !Number.isFinite(size) ||
      !Number.isFinite(price) ||
      ha <= 0 ||
      dose <= 0 ||
      size <= 0 ||
      price < 0
    ) {
      return { error: "Ingresá valores positivos válidos para calcular." as const };
    }

    return {
      result: calculateDoseAndContainers({
        hectares: ha,
        dosePerHa: dose,
        containerSize: size,
        pricePerContainerUsd: price,
        unit,
      }),
    };
  }, [hectares, dosePerHa, containerSize, pricePerContainerUsd, unit]);

  function applyPreset(preset: (typeof PRESETS)[number]) {
    setHectares(preset.hectares);
    setDosePerHa(preset.dosePerHa);
    setContainerSize(preset.containerSize);
    setPricePerContainerUsd(preset.pricePerContainerUsd);
    setUnit(preset.unit);
  }

  function reset() {
    applyPreset(PRESETS[0]!);
  }

  return (
    <div className="space-y-6">
      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
          Ejemplos rápidos:
        </span>
        {PRESETS.map((preset) => (
          <button
            key={preset.name}
            type="button"
            onClick={() => applyPreset(preset)}
            className="rounded-lg border border-[#E2E5DF] bg-white px-3 py-1.5 text-xs font-medium text-[#111814] transition-colors hover:border-[#14532D] hover:text-[#14532D]"
          >
            {preset.name}
          </button>
        ))}
        <button
          type="button"
          onClick={reset}
          className="ml-auto inline-flex items-center gap-1 text-xs font-medium text-[#4B5563] hover:text-[#111814]"
        >
          <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
          Reiniciar
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Form */}
        <div className="surco-card p-6 lg:col-span-5">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#14532D]/10 text-[#14532D]">
              <Calculator className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <h2 className="text-base font-bold text-[#111814]">
              Datos de aplicación
            </h2>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="hectares"
                className="block text-sm font-medium text-[#111814]"
              >
                Superficie a aplicar (ha)
              </label>
              <input
                id="hectares"
                type="number"
                min="0.1"
                step="any"
                value={hectares}
                onChange={(e) => setHectares(e.target.value)}
                className="tabular-data mt-1.5 w-full rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm text-[#111814] focus:border-[#14532D] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="col-span-2">
                <label
                  htmlFor="dosePerHa"
                  className="block text-sm font-medium text-[#111814]"
                >
                  Dosis por ha ({unit}/ha)
                </label>
                <input
                  id="dosePerHa"
                  type="number"
                  min="0.01"
                  step="any"
                  value={dosePerHa}
                  onChange={(e) => setDosePerHa(e.target.value)}
                  className="tabular-data mt-1.5 w-full rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm text-[#111814] focus:border-[#14532D] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="unit"
                  className="block text-sm font-medium text-[#111814]"
                >
                  Unidad
                </label>
                <select
                  id="unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as DoseUnit)}
                  className="mt-1.5 w-full rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/50 px-3 py-2.5 text-sm text-[#111814] focus:border-[#14532D] focus:bg-white focus:outline-none"
                >
                  <option value="L">Litros (L)</option>
                  <option value="kg">Kilos (kg)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="containerSize"
                  className="block text-sm font-medium text-[#111814]"
                >
                  Envase ({unit})
                </label>
                <input
                  id="containerSize"
                  type="number"
                  min="0.1"
                  step="any"
                  value={containerSize}
                  onChange={(e) => setContainerSize(e.target.value)}
                  className="tabular-data mt-1.5 w-full rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm text-[#111814] focus:border-[#14532D] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="pricePerContainerUsd"
                  className="block text-sm font-medium text-[#111814]"
                >
                  Precio / envase (USD)
                </label>
                <input
                  id="pricePerContainerUsd"
                  type="number"
                  min="0"
                  step="any"
                  value={pricePerContainerUsd}
                  onChange={(e) => setPricePerContainerUsd(e.target.value)}
                  className="tabular-data mt-1.5 w-full rounded-lg border border-[#E2E5DF] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm text-[#111814] focus:border-[#14532D] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <p className="mt-5 rounded-lg bg-[#F7F6F1] p-3 text-xs leading-relaxed text-[#4B5563]">
            Regla Surco: siempre redondeamos hacia arriba a{" "}
            <strong className="text-[#111814]">envases cerrados</strong> para
            evitar quedarte corto al momento de cargar la pulverizadora.
          </p>
        </div>

        {/* Results */}
        <div className="surco-card p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#16A34A]/15 text-[#15803D]">
              <PackageCheck className="h-4 w-4" strokeWidth={1.75} />
            </span>
            <h2 className="text-base font-bold text-[#111814]">
              Resultado de compra
            </h2>
          </div>

          {"error" in calculation ? (
            <div className="mt-6 rounded-lg border border-[#DC2626]/25 bg-[#DC2626]/5 p-4 text-sm text-[#DC2626]">
              {calculation.error}
            </div>
          ) : (
            <div className="mt-5 space-y-6">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-[#14532D]/20 bg-[#14532D] p-4 text-white">
                  <p className="text-xs font-medium text-emerald-50">
                    Envases cerrados
                  </p>
                  <p className="tabular-data mt-1 text-3xl font-bold">
                    {calculation.result.containersNeeded}
                  </p>
                  <p className="mt-1 text-xs text-emerald-100">
                    × {formatNumber(calculation.result.containerSize, 2)}{" "}
                    {calculation.result.unit}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2E5DF] bg-[#F7F6F1]/70 p-4">
                  <p className="text-xs font-medium text-[#4B5563]">
                    Costo total compra
                  </p>
                  <p className="tabular-data mt-1 whitespace-nowrap text-xl font-bold text-[#111814] xl:text-2xl">
                    {formatUsd(calculation.result.totalCostUsd, 2)}
                  </p>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    {calculation.result.containersNeeded} env. × USD{" "}
                    {formatNumber(calculation.result.pricePerContainerUsd, 2)}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E2E5DF] bg-[#F7F6F1]/70 p-4">
                  <p className="text-xs font-medium text-[#4B5563]">
                    Costo real por ha
                  </p>
                  <p className="tabular-data mt-1 whitespace-nowrap text-xl font-bold text-[#15803D] xl:text-2xl">
                    {formatUsd(calculation.result.costPerHaUsd, 2)}
                  </p>
                  <p className="mt-1 text-xs text-[#4B5563]">por hectárea</p>
                </div>
              </div>

              {/* Utilization bar */}
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#111814]">
                    Aprovechamiento de la compra
                  </span>
                  <span className="tabular-data font-semibold text-[#15803D]">
                    {formatNumber(calculation.result.utilizationPct, 1)} %
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#E2E5DF]">
                  <div
                    className="h-full rounded-full bg-[#16A34A] transition-all duration-300"
                    style={{
                      width: `${Math.min(100, calculation.result.utilizationPct)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Detailed breakdown */}
              <div className="divide-y divide-[#E2E5DF] rounded-xl border border-[#E2E5DF]">
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-[#4B5563]">Dosis exacta requerida</span>
                  <span className="tabular-data font-semibold text-[#111814]">
                    {formatNumber(calculation.result.totalDoseRequired, 2)}{" "}
                    {calculation.result.unit}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-[#4B5563]">
                    Volumen total comprado ({calculation.result.containersNeeded}{" "}
                    envases)
                  </span>
                  <span className="tabular-data font-semibold text-[#111814]">
                    {formatNumber(calculation.result.totalPurchased, 2)}{" "}
                    {calculation.result.unit}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-[#4B5563]">Sobrante en depósito</span>
                  <span className="tabular-data font-semibold text-[#D97706]">
                    {formatNumber(calculation.result.leftover, 2)}{" "}
                    {calculation.result.unit}
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3 text-sm">
                  <span className="text-[#4B5563]">
                    Valor del sobrante estimado
                  </span>
                  <span className="tabular-data font-semibold text-[#4B5563]">
                    {formatUsd(calculation.result.leftoverValueUsd, 2)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

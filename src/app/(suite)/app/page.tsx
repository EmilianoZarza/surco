import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  FileScan,
  Layers,
  MessageSquareText,
  Scale,
} from "lucide-react";
import { SUITE_MODULES, SURCO_MCP_REPO_URL } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Resumen — Surco Suite",
  description: "Panel ejecutivo unificado de Surco Suite (modo demo Fase 1).",
};

const MODULE_ICONS = {
  scan: FileScan,
  quote: Scale,
  stock: Layers,
  dex: MessageSquareText,
} as const;

export default function SuiteOverviewPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex rounded-full bg-[#16A34A]/15 px-2.5 py-0.5 text-xs font-semibold text-[#15803D]">
            Surco Suite · Modo demo
          </span>
          <h1 className="mt-2 text-2xl font-bold text-[#111814] sm:text-3xl">
            Resumen ejecutivo
          </h1>
          <p className="mt-1 text-sm text-[#4B5563]">
            Vista unificada de tu operación agropecuaria. Datos de ejemplo
            mientras conectamos la base de datos multiempresa en Fase 2.
          </p>
        </div>

        <Link
          href="/precios"
          className="surco-btn-primary shrink-0 whitespace-nowrap px-4 py-2 text-sm"
        >
          Activar plan B2B
        </Link>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surco-card p-5">
          <p className="text-xs font-medium text-[#4B5563]">Remitos leídos</p>
          <p className="tabular-data mt-1 text-2xl font-bold text-[#111814]">148</p>
          <p className="mt-1 text-xs text-[#15803D]">+18 % vs mes anterior</p>
        </div>
        <div className="surco-card p-5">
          <p className="text-xs font-medium text-[#4B5563]">Ahorro en compras</p>
          <p className="tabular-data mt-1 text-2xl font-bold text-[#111814]">6,8 %</p>
          <p className="mt-1 text-xs text-[#4B5563]">42 cotizaciones</p>
        </div>
        <div className="surco-card p-5">
          <p className="text-xs font-medium text-[#4B5563]">Stock valorizado</p>
          <p className="tabular-data mt-1 text-2xl font-bold text-[#111814]">
            USD 184k
          </p>
          <p className="mt-1 text-xs text-[#D97706]">7 alertas de mínimo</p>
        </div>
        <div className="surco-card p-5">
          <p className="text-xs font-medium text-[#4B5563]">Ventas B2B demo</p>
          <p className="tabular-data mt-1 text-2xl font-bold text-[#111814]">31 %</p>
          <p className="mt-1 text-xs text-[#0F766E]">64 presupuestos WhatsApp</p>
        </div>
      </div>

      {/* Modules grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {SUITE_MODULES.map((mod) => {
          const Icon = MODULE_ICONS[mod.id];
          return (
            <div key={mod.id} className="surco-card flex flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#14532D] text-white">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span className="rounded-md bg-[#F7F6F1] px-2 py-0.5 text-[11px] font-medium text-[#4B5563]">
                  {mod.accentLabel}
                </span>
              </div>

              <h2 className="mt-4 text-lg font-bold text-[#111814]">{mod.name}</h2>
              <p className="mt-1 flex-1 text-sm text-[#4B5563]">{mod.tagline}</p>

              <div className="mt-4 flex items-center justify-between border-t border-[#E2E5DF] pt-3">
                <Link
                  href={mod.slug}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#14532D] hover:underline"
                >
                  Abrir módulo
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
                <a
                  href={mod.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#4B5563] hover:text-[#111814]"
                >
                  Repo
                  <ExternalLink className="h-3 w-3" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-[#E2E5DF] bg-white p-5 text-sm text-[#4B5563]">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="font-semibold text-[#111814]">
              Motor abierto de datos y agentes: Surco Data / MCP
            </p>
            <p className="mt-0.5 text-xs">
              Lógica compartida de mercado, clima y dosis disponible en{" "}
              <a
                href={SURCO_MCP_REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#14532D] underline"
              >
                EmilianoZarza/agro-mcp
              </a>
              .
            </p>
          </div>
          <Link
            href="/mercado"
            className="surco-btn-secondary shrink-0 px-4 py-2 text-xs"
          >
            Ir al Portal público
          </Link>
        </div>
      </div>
    </div>
  );
}

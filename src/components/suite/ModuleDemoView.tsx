import Link from "next/link";
import { CheckCircle2, ExternalLink, Info } from "lucide-react";
import type { SuiteModuleInfo } from "@/lib/plans";

export interface DemoTableRow {
  col1: string;
  col2: string;
  col3: string;
  status: string;
  statusTone: "ok" | "warn" | "info";
}

interface ModuleDemoViewProps {
  moduleInfo: SuiteModuleInfo;
  tableTitle: string;
  tableColumns: [string, string, string, string];
  rows: DemoTableRow[];
}

const BADGE_MAP = {
  ok: "bg-[#15803D]/10 text-[#15803D]",
  warn: "bg-[#D97706]/10 text-[#D97706]",
  info: "bg-[#0F766E]/10 text-[#0F766E]",
} as const;

export function ModuleDemoView({
  moduleInfo,
  tableTitle,
  tableColumns,
  rows,
}: ModuleDemoViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#14532D]/10 px-2.5 py-0.5 text-xs font-semibold text-[#14532D]">
              {moduleInfo.accentLabel}
            </span>
            <span className="rounded-full bg-[#D97706]/10 px-2.5 py-0.5 text-xs font-semibold text-[#D97706]">
              Estado demo · Fase 1
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-[#111814] sm:text-3xl">
            {moduleInfo.name}
          </h1>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#4B5563]">
            {moduleInfo.description}
          </p>
        </div>

        <a
          href={moduleInfo.repoUrl}
          target="_blank"
          rel="noreferrer"
          className="surco-btn-secondary inline-flex shrink-0 items-center gap-2 px-4 py-2 text-sm"
        >
          Ver repo ({moduleInfo.repoName})
          <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
        </a>
      </div>

      {/* Metrics */}
      <div className="grid gap-4 sm:grid-cols-3">
        {moduleInfo.metrics.map((metric) => (
          <div key={metric.label} className="surco-card p-5">
            <p className="text-xs font-medium text-[#4B5563]">{metric.label}</p>
            <p className="tabular-data mt-1 text-2xl font-bold text-[#111814]">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Demo table */}
      <div className="surco-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[#E2E5DF] px-5 py-3.5">
          <h2 className="text-sm font-bold text-[#111814]">{tableTitle}</h2>
          <span className="text-xs text-[#4B5563]">Datos de ejemplo</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[#E2E5DF] bg-[#F7F6F1] text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
              <tr>
                <th className="px-5 py-3">{tableColumns[0]}</th>
                <th className="px-5 py-3">{tableColumns[1]}</th>
                <th className="px-5 py-3 text-right">{tableColumns[2]}</th>
                <th className="px-5 py-3 text-right">{tableColumns[3]}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E5DF]">
              {rows.map((row) => (
                <tr key={row.col1} className="hover:bg-[#F7F6F1]/50">
                  <td className="px-5 py-3 font-medium text-[#111814]">
                    {row.col1}
                  </td>
                  <td className="px-5 py-3 text-[#4B5563]">{row.col2}</td>
                  <td className="tabular-data px-5 py-3 text-right font-semibold text-[#111814]">
                    {row.col3}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${BADGE_MAP[row.statusTone]}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Highlights & Phase 2 note */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="surco-card p-5">
          <h3 className="text-sm font-bold text-[#111814]">
            Qué incluye este módulo
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
            {moduleInfo.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                  strokeWidth={1.75}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="surco-card flex flex-col justify-between p-5">
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#111814]">
              <Info className="h-4 w-4 text-[#0F766E]" strokeWidth={1.75} />
              Próxima etapa
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              {moduleInfo.phaseNote}. Mientras tanto podés recorrer el flujo
              unificado de navegación o inspeccionar el repositorio base en
              GitHub.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/precios"
              className="surco-btn-primary px-4 py-2 text-xs"
            >
              Ver planes B2B
            </Link>
            <Link
              href="/app"
              className="surco-btn-secondary px-4 py-2 text-xs"
            >
              Volver a Resumen
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

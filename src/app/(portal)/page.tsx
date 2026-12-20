import Link from "next/link";
import {
  ArrowRight,
  Calculator,
  CheckCircle2,
  FileScan,
  Layers,
  MessageSquareText,
  Scale,
  TrendingUp,
  Wind,
} from "lucide-react";
import { LiveMarketWidgets } from "@/components/portal/LiveMarketWidgets";
import {
  getFallbackMarketSnapshot,
  getFallbackWeatherForecast,
} from "@/lib/market";
import { SUITE_MODULES, SURCO_MCP_REPO_URL } from "@/lib/plans";

const MODULE_ICONS = {
  scan: FileScan,
  quote: Scale,
  stock: Layers,
  dex: MessageSquareText,
} as const;

export default function LandingPage() {
  const initialMarket = getFallbackMarketSnapshot();
  const initialWeather = getFallbackWeatherForecast("pergamino");

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-12 sm:px-6 sm:pt-16">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#14532D]/20 bg-[#14532D]/5 px-3 py-1 text-xs font-semibold text-[#14532D]">
            <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
            Surco Portal + Surco Suite · v0.1.0
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight text-[#111814] sm:text-5xl">
            El sistema operativo del campo argentino.
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-[#4B5563]">
            Datos claros para decidir antes de salir al lote — dólar agro,
            granos, ventana de pulverización y dosis exacta — y una suite B2B
            para pasar del remito en foto al stock y la cuenta corriente sin
            tipear.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/app"
              className="surco-btn-primary inline-flex items-center gap-2 px-5 py-3 text-sm"
            >
              Explorar Surco Suite
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
            <Link
              href="/calculadora"
              className="surco-btn-secondary inline-flex items-center gap-2 px-5 py-3 text-sm"
            >
              <Calculator className="h-4 w-4 text-[#14532D]" strokeWidth={1.75} />
              Calcular dosis y envases
            </Link>
          </div>
        </div>

        {/* Live Widgets */}
        <div className="mt-10">
          <LiveMarketWidgets
            initialMarket={initialMarket}
            initialWeather={initialWeather}
          />
        </div>
      </section>

      {/* Portal utilities strip */}
      <section className="border-y border-[#E2E5DF] bg-[#FFFFFF]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
                Capa pública gratuita
              </p>
              <h2 className="mt-1 text-2xl font-bold text-[#111814] sm:text-3xl">
                Herramientas diarias sin login
              </h2>
            </div>
            <Link
              href="/precios"
              className="text-sm font-semibold text-[#14532D] hover:underline"
            >
              Ver comparación de planes →
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Link
              href="/mercado"
              className="surco-card group p-5 transition-colors hover:border-[#14532D]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F766E]/10 text-[#0F766E]">
                <TrendingUp className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#111814] group-hover:text-[#14532D]">
                Dólar y granos
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                Seguí oficial, MEP, blue y mayorista con brecha y referencias de
                soja, maíz, trigo y girasol.
              </p>
            </Link>

            <Link
              href="/pulverizacion"
              className="surco-card group p-5 transition-colors hover:border-[#14532D]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#16A34A]/15 text-[#15803D]">
                <Wind className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#111814] group-hover:text-[#14532D]">
                Ventana de pulverización
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                Elegí tu zona productiva y revisá viento, lluvia 3 h,
                temperatura y humedad hora por hora.
              </p>
            </Link>

            <Link
              href="/calculadora"
              className="surco-card group p-5 transition-colors hover:border-[#14532D]"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#14532D]/10 text-[#14532D]">
                <Calculator className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#111814] group-hover:text-[#14532D]">
                Calculadora de dosis
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4B5563]">
                Redondeo siempre hacia arriba a envases cerrados, sobrante
                exacto y costo total en USD/ha.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Suite B2B section */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
            Surco Suite · B2B
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[#111814] sm:text-3xl">
            Cuatro módulos integrados bajo una misma marca
          </h2>
          <p className="mt-2 text-base text-[#4B5563]">
            Diseñado desde la experiencia real en compras, administración y
            ventas agropecuarias. Todo listo para unificarse sobre una base de
            datos multiempresa en Fase 2.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {SUITE_MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.id];
            return (
              <div key={mod.id} className="surco-card flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#14532D] text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span className="rounded-full bg-[#F7F6F1] px-2.5 py-1 text-xs font-medium text-[#4B5563]">
                    {mod.accentLabel}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-[#111814]">
                  {mod.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#14532D]">
                  {mod.tagline}
                </p>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
                  {mod.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E5DF] pt-4">
                  <Link
                    href={mod.slug}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#14532D] hover:underline"
                  >
                    Abrir demo en Suite
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </Link>
                  <a
                    href={mod.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-medium text-[#4B5563] hover:text-[#111814]"
                  >
                    {mod.repoName} ↗
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA band */}
        <div className="mt-12 rounded-2xl bg-[#14532D] p-8 text-white sm:p-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="text-2xl font-bold sm:text-3xl">
                ¿Manejás una agronomía o administración rural?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-emerald-100 sm:text-base">
                Recorré el cascarón interactivo de Surco Suite o revisá los
                planes para sumar automatización de remitos, compras y stock.
              </p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-emerald-100">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#86EFAC]" strokeWidth={1.75} />
                  Portal 100 % gratuito
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#86EFAC]" strokeWidth={1.75} />
                  Sin API keys en build
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#86EFAC]" strokeWidth={1.75} />
                  Motor abierto:{" "}
                  <a
                    href={SURCO_MCP_REPO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="underline hover:text-white"
                  >
                    agro-mcp
                  </a>
                </span>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/app"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#14532D] hover:bg-[#F7F6F1]"
              >
                Ir a /app
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                href="/precios"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Ver precios
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import {
  PLAN_COMPARISON_ROWS,
  PRICING_PLANS,
  WHATSAPP_DEMO_URL,
} from "@/lib/plans";

export const metadata: Metadata = {
  title: "Planes y precios",
  description:
    "Planes Gratis, Pro y Empresa (Agronomía) de Surco Portal y Surco Suite.",
};

export default function PreciosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
          Surco Portal · Planes
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#111814] sm:text-4xl">
          Empezá gratis y escalá cuando lo necesites
        </h1>
        <p className="mt-2 text-base text-[#4B5563]">
          El portal diario es gratuito para todo el campo. Pagás solo cuando
          sumás automatización operativa para tu administración o agronomía.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {PRICING_PLANS.map((plan) => {
          const isExternal = plan.ctaHref.startsWith("http");
          return (
            <div
              key={plan.id}
              className={`surco-card flex flex-col p-6 ${
                plan.highlighted
                  ? "border-2 border-[#14532D] ring-1 ring-[#14532D]/10"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-[#111814]">{plan.name}</h2>
                {plan.badge && (
                  <span className="rounded-full bg-[#16A34A]/15 px-2.5 py-0.5 text-xs font-semibold text-[#15803D]">
                    {plan.badge}
                  </span>
                )}
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                {plan.subtitle}
              </p>

              <div className="mt-5 border-b border-[#E2E5DF] pb-5">
                <p className="tabular-data text-4xl font-bold text-[#111814]">
                  {plan.priceMonthly}
                </p>
                <p className="mt-1 text-xs text-[#4B5563]">{plan.priceNote}</p>
              </div>

              <ul className="mt-5 flex-1 space-y-2.5 text-sm text-[#111814]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                      strokeWidth={2}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                {isExternal ? (
                  <a
                    href={plan.ctaHref}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm ${
                      plan.highlighted
                        ? "surco-btn-primary"
                        : "surco-btn-secondary"
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                    {plan.ctaLabel}
                  </a>
                ) : (
                  <Link
                    href={plan.ctaHref}
                    className="surco-btn-secondary inline-flex w-full items-center justify-center px-4 py-2.5 text-sm"
                  >
                    {plan.ctaLabel}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Comparison Matrix */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-[#111814]">
          Comparativa detallada
        </h2>
        <div className="surco-card mt-4 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#E2E5DF] bg-[#F7F6F1] text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                <tr>
                  <th className="px-5 py-3.5">Capacidad</th>
                  <th className="px-5 py-3.5">Gratis</th>
                  <th className="px-5 py-3.5 text-[#14532D]">Pro</th>
                  <th className="px-5 py-3.5">Empresa</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E5DF]">
                {PLAN_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F7F6F1]/50">
                    <td className="px-5 py-3.5 font-medium text-[#111814]">
                      {row.feature}
                    </td>
                    <td className="px-5 py-3.5 text-[#4B5563]">{row.gratis}</td>
                    <td className="px-5 py-3.5 font-semibold text-[#14532D]">
                      {row.pro}
                    </td>
                    <td className="px-5 py-3.5 text-[#111814]">{row.empresa}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#E2E5DF] bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-bold text-[#111814]">
            ¿Querés ver una demo con tus propios remitos o lista de precios?
          </h3>
          <p className="mt-1 text-sm text-[#4B5563]">
            Coordinamos una llamada breve de 20 minutos sin compromiso.
          </p>
        </div>
        <a
          href={WHATSAPP_DEMO_URL}
          target="_blank"
          rel="noreferrer"
          className="surco-btn-primary inline-flex shrink-0 items-center gap-2 px-5 py-2.5 text-sm"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
          Escribir por WhatsApp
        </a>
      </div>
    </div>
  );
}

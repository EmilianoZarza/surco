"use client";

import { useState } from "react";
import { Calendar, Clock, Newspaper } from "lucide-react";
import {
  INITIAL_AGRO_NEWS,
  NEWS_CATEGORIES,
  type NewsCategory,
} from "@/lib/news";

export function NewsFeedView() {
  const [selected, setSelected] = useState<"Todas" | NewsCategory>("Todas");

  const filtered =
    selected === "Todas"
      ? INITIAL_AGRO_NEWS
      : INITIAL_AGRO_NEWS.filter((item) => item.category === selected);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {(["Todas", ...NEWS_CATEGORIES] as const).map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-[#14532D] bg-[#14532D] text-white"
                  : "border-[#E2E5DF] bg-white text-[#4B5563] hover:border-[#14532D] hover:text-[#111814]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((item) => (
          <article key={item.id} className="surco-card flex flex-col p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-md bg-[#14532D]/10 px-2.5 py-0.5 text-xs font-semibold text-[#14532D]">
                {item.category}
              </span>
              {item.highlight && (
                <span className="tabular-data text-[11px] font-medium text-[#0F766E]">
                  {item.highlight}
                </span>
              )}
            </div>

            <h2 className="mt-3 text-lg font-bold leading-snug text-[#111814]">
              {item.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#4B5563]">
              {item.summary}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#E2E5DF] pt-3 text-xs text-[#4B5563]">
              <span className="inline-flex items-center gap-1 font-medium text-[#111814]">
                <Newspaper className="h-3.5 w-3.5 text-[#14532D]" strokeWidth={1.75} />
                {item.source}
              </span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.75} />
                {item.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                {item.readTimeMin} min
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="rounded-xl border border-dashed border-[#E2E5DF] bg-white p-5 text-sm text-[#4B5563]">
        <strong className="text-[#111814]">Próxima etapa (Fase 3):</strong>{" "}
        conexión automática a feeds RSS del sector agropecuario con resumen
        diario asistido por IA y alertas por mail o WhatsApp.
      </div>
    </div>
  );
}

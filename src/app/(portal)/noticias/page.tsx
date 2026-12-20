import type { Metadata } from "next";
import { NewsFeedView } from "@/components/portal/NewsFeedView";

export const metadata: Metadata = {
  title: "Noticias del agro",
  description:
    "Feed inicial de novedades del campo argentino filtrable por categoría, listo para integración RSS/IA en Fase 3.",
};

export default function NoticiasPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#14532D]">
          Surco Portal · Actualidad
        </p>
        <h1 className="mt-1 text-3xl font-bold text-[#111814] sm:text-4xl">
          Noticias curadas del agro
        </h1>
        <p className="mt-2 text-base text-[#4B5563]">
          Resúmenes cortos y sin ruido sobre mercado, clima, sanidad y gestión
          agropecuaria.
        </p>
      </div>

      <div className="mt-8">
        <NewsFeedView />
      </div>
    </div>
  );
}

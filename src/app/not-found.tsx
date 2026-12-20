import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { SurcoLogo } from "@/components/brand/SurcoLogo";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F6F1] px-4 text-center">
      <SurcoLogo size="lg" href="/" />
      <div className="surco-card mt-8 max-w-md p-8">
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#14532D]/10 text-[#14532D]">
          <Compass className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <p className="tabular-data mt-4 text-xs font-bold uppercase tracking-widest text-[#14532D]">
          Error 404
        </p>
        <h1 className="mt-1 text-2xl font-bold text-[#111814]">
          No encontramos esa página
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
          La ruta que buscaste no existe o se movió. Volvé al portal principal
          para consultar mercado, clima o la calculadora de dosis.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="surco-btn-primary inline-flex items-center gap-2 px-4 py-2.5 text-sm"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            Volver al inicio
          </Link>
          <Link
            href="/calculadora"
            className="surco-btn-secondary inline-flex items-center px-4 py-2.5 text-sm"
          >
            Ir a calculadora
          </Link>
        </div>
      </div>
    </div>
  );
}

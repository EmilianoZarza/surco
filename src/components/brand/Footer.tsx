import Link from "next/link";
import { SurcoLogo } from "@/components/brand/SurcoLogo";
import { SUITE_MODULES, SURCO_MCP_REPO_URL } from "@/lib/plans";

export function Footer() {
  return (
    <footer className="border-t border-[#E2E5DF] bg-[#FFFFFF]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <SurcoLogo size="md" showSubtitle href="/" />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#4B5563]">
              Datos claros para decidir antes de salir al lote y automatización
              operativa para agronomías, productores y equipos de compras.
            </p>
            <p className="mt-4 text-xs text-[#4B5563]">
              Generado con Surco · Hecho en Argentina para el campo real.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#111814]">Surco Portal</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
              <li>
                <Link href="/mercado" className="hover:text-[#14532D]">
                  Mercado y dólar agro
                </Link>
              </li>
              <li>
                <Link href="/pulverizacion" className="hover:text-[#14532D]">
                  Ventana de pulverización
                </Link>
              </li>
              <li>
                <Link href="/calculadora" className="hover:text-[#14532D]">
                  Calculadora de dosis
                </Link>
              </li>
              <li>
                <Link href="/noticias" className="hover:text-[#14532D]">
                  Noticias curadas
                </Link>
              </li>
              <li>
                <Link href="/precios" className="hover:text-[#14532D]">
                  Planes y precios
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#111814]">Surco Suite</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
              <li>
                <Link href="/app" className="hover:text-[#14532D]">
                  Resumen ejecutivo
                </Link>
              </li>
              {SUITE_MODULES.map((mod) => (
                <li key={mod.id}>
                  <Link href={mod.slug} className="hover:text-[#14532D]">
                    {mod.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={SURCO_MCP_REPO_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#14532D]"
                >
                  Surco Data / MCP
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E2E5DF] pt-6 text-xs text-[#4B5563] sm:flex-row sm:items-center">
          <p>© 2026 Surco · Emiliano Zarza · Licencia MIT</p>
          <p>Fase 1 (MVP v0.1.0) · Datos de mercado y clima con fallback seguro</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { SurcoLogo } from "@/components/brand/SurcoLogo";

const NAV_LINKS = [
  { href: "/mercado", label: "Mercado" },
  { href: "/pulverizacion", label: "Pulverización" },
  { href: "/calculadora", label: "Calculadora" },
  { href: "/noticias", label: "Noticias" },
  { href: "/precios", label: "Precios" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E5DF] bg-[#F7F6F1]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <SurcoLogo size="md" href="/" />

        <nav className="hidden items-center gap-1 md:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#14532D]/10 text-[#14532D]"
                    : "text-[#4B5563] hover:bg-white hover:text-[#111814]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <Link
            href="/app"
            className="surco-btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-sm"
          >
            Entrar a Suite
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E5DF] bg-white text-[#111814] md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
        >
          {open ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#E2E5DF] bg-[#FFFFFF] px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Navegación móvil">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active
                      ? "bg-[#14532D]/10 text-[#14532D]"
                      : "text-[#4B5563] hover:bg-[#F7F6F1] hover:text-[#111814]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/app"
              onClick={() => setOpen(false)}
              className="surco-btn-primary mt-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm"
            >
              Entrar a Suite
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

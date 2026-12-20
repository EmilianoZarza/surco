"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ArrowLeft,
  ExternalLink,
  FileScan,
  LayoutDashboard,
  Layers,
  Menu,
  MessageSquareText,
  Scale,
  X,
} from "lucide-react";
import { SurcoLogo } from "@/components/brand/SurcoLogo";
import { SURCO_MCP_REPO_URL } from "@/lib/plans";

const SUITE_NAV = [
  { href: "/app", label: "Resumen", icon: LayoutDashboard },
  { href: "/app/scan", label: "Surco Scan", icon: FileScan },
  { href: "/app/quote", label: "Surco Quote", icon: Scale },
  { href: "/app/stock", label: "Surco Stock", icon: Layers },
  { href: "/app/dex", label: "Surco Dex", icon: MessageSquareText },
] as const;

export function SuiteSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[#E2E5DF] px-5 py-4">
        <SurcoLogo size="sm" href="/app" />
        <span className="rounded-md bg-[#16A34A]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#15803D]">
          Demo
        </span>
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="Navegación Surco Suite">
        {SUITE_NAV.map((item) => {
          const active =
            item.href === "/app"
              ? pathname === "/app"
              : pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                active
                  ? "bg-[#14532D] text-white"
                  : "text-[#4B5563] hover:bg-[#F7F6F1] hover:text-[#111814]"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <div className="my-3 border-t border-[#E2E5DF]" />

        <a
          href={SURCO_MCP_REPO_URL}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-[#4B5563] hover:bg-[#F7F6F1] hover:text-[#111814]"
        >
          <span>Surco Data / MCP</span>
          <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
        </a>
      </nav>

      <div className="border-t border-[#E2E5DF] p-4">
        <div className="rounded-lg bg-[#F7F6F1] p-3 text-xs text-[#4B5563]">
          <p className="font-semibold text-[#111814]">Modo demostración</p>
          <p className="mt-1 leading-relaxed">
            Datos de ejemplo. En Fase 2 se integra Postgres multiempresa y login.
          </p>
        </div>
        <Link
          href="/"
          className="mt-3 inline-flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#14532D] hover:bg-[#F7F6F1]"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          Volver a Surco Portal
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[#E2E5DF] bg-white lg:block">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile header */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E2E5DF] bg-white px-4 lg:hidden">
        <SurcoLogo size="sm" href="/app" />
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E5DF] text-[#111814]"
          aria-label="Abrir navegación de Suite"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#111814]/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 h-full w-72 bg-white shadow-xl">
            {navContent}
          </aside>
        </div>
      )}
    </>
  );
}

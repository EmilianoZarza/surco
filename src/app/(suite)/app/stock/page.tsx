import type { Metadata } from "next";
import { ModuleDemoView } from "@/components/suite/ModuleDemoView";
import { SUITE_MODULES } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Surco Stock — Suite",
};

export default function SurcoStockPage() {
  const mod = SUITE_MODULES.find((m) => m.id === "stock")!;

  return (
    <ModuleDemoView
      moduleInfo={mod}
      tableTitle="Saldos destacados por depósito (demo)"
      tableColumns={["Producto / SKU", "Depósito", "Saldo actual", "Estado"]}
      rows={[
        {
          col1: "Glifosato 66% (bidón 20 L)",
          col2: "Central Pergamino",
          col3: "42 env.",
          status: "Stock OK",
          statusTone: "ok",
        },
        {
          col1: "Atrazina 90% WDG (bolsa 10 kg)",
          col2: "Sucursal Junín",
          col3: "6 env.",
          status: "Bajo mínimo",
          statusTone: "warn",
        },
        {
          col1: "Urea granulada (bolsón 1 tn)",
          col2: "Galpón Ruta 8",
          col3: "28 tn",
          status: "Stock OK",
          statusTone: "ok",
        },
        {
          col1: "Cuenta corriente · Est. El Ombú",
          col2: "Saldo USD / ARS",
          col3: "USD 4.210,00",
          status: "Al día",
          statusTone: "info",
        },
      ]}
    />
  );
}

import type { Metadata } from "next";
import { ModuleDemoView } from "@/components/suite/ModuleDemoView";
import { SUITE_MODULES } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Surco Quote — Suite",
};

export default function SurcoQuotePage() {
  const mod = SUITE_MODULES.find((m) => m.id === "quote")!;

  return (
    <ModuleDemoView
      moduleInfo={mod}
      tableTitle="Comparativas recientes de compras (demo)"
      tableColumns={["Insumo / Lote", "Mejor proveedor", "Costo USD/ha", "Estado"]}
      rows={[
        {
          col1: "Glifosato 66% · 120 ha",
          col2: "Proveedor B (contado)",
          col3: "USD 9,24/ha",
          status: "Ahorro 7,2%",
          statusTone: "ok",
        },
        {
          col1: "Fungicida triple · 85 ha",
          col2: "Proveedor A (canje soja)",
          col3: "USD 12,98/ha",
          status: "Recomendada",
          statusTone: "ok",
        },
        {
          col1: "Urea granulada · 200 ha",
          col2: "Proveedor C (30 días)",
          col3: "USD 68,50/ha",
          status: "Revisar flete",
          statusTone: "warn",
        },
        {
          col1: "Coadyuvante metilado",
          col2: "Proveedor B (lista)",
          col3: "USD 3,15/ha",
          status: "Aprobada",
          statusTone: "info",
        },
      ]}
    />
  );
}

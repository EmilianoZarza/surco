import type { Metadata } from "next";
import { ModuleDemoView } from "@/components/suite/ModuleDemoView";
import { SUITE_MODULES } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Surco Scan — Suite",
};

export default function SurcoScanPage() {
  const mod = SUITE_MODULES.find((m) => m.id === "scan")!;

  return (
    <ModuleDemoView
      moduleInfo={mod}
      tableTitle="Últimos comprobantes procesados (demo)"
      tableColumns={["Comprobante", "Proveedor", "Importe", "Estado"]}
      rows={[
        {
          col1: "Remito R-0004-001284",
          col2: "Agronomía del Norte S.A.",
          col3: "USD 12.480,00",
          status: "Validado",
          statusTone: "ok",
        },
        {
          col1: "Factura A-0012-000912",
          col2: "Semillas Pampa Húmeda",
          col3: "USD 8.920,50",
          status: "Validado",
          statusTone: "ok",
        },
        {
          col1: "Carta de Porte #88412",
          col2: "Acopio Los Toldos SRL",
          col3: "31,4 tn",
          status: "Revisar peso",
          statusTone: "warn",
        },
        {
          col1: "Remito R-0002-004519",
          col2: "Fitosanitarios Litoral",
          col3: "USD 3.140,00",
          status: "Exportado",
          statusTone: "info",
        },
      ]}
    />
  );
}

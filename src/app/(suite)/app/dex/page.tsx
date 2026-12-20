import type { Metadata } from "next";
import { ModuleDemoView } from "@/components/suite/ModuleDemoView";
import { SUITE_MODULES } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Surco Dex — Suite",
};

export default function SurcoDexPage() {
  const mod = SUITE_MODULES.find((m) => m.id === "dex")!;

  return (
    <ModuleDemoView
      moduleInfo={mod}
      tableTitle="Actividad comercial reciente (demo)"
      tableColumns={["Cliente / Consulta", "Canal", "Monto cotizado", "Estado"]}
      rows={[
        {
          col1: "Don Mateo Agro S.A.",
          col2: "WhatsApp · Copiloto",
          col3: "USD 14.320,00",
          status: "Cerrada",
          statusTone: "ok",
        },
        {
          col1: "Establecimiento La Loma",
          col2: "Catálogo B2B",
          col3: "USD 6.890,00",
          status: "Enviada",
          statusTone: "info",
        },
        {
          col1: "Contratista Gómez Hnos.",
          col2: "WhatsApp · Copiloto",
          col3: "USD 2.450,00",
          status: "Seguimiento",
          statusTone: "warn",
        },
        {
          col1: "Cooperativa San Martín",
          col2: "Catálogo B2B",
          col3: "USD 21.100,00",
          status: "Cerrada",
          statusTone: "ok",
        },
      ]}
    />
  );
}

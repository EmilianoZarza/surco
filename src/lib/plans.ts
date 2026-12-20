export type PlanId = "gratis" | "pro" | "empresa";

export interface PricingPlan {
  id: PlanId;
  name: string;
  badge?: string;
  subtitle: string;
  priceMonthly: string;
  priceNote: string;
  highlighted?: boolean;
  ctaLabel: string;
  ctaHref: string;
  features: string[];
}

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5491100000000";

export const WHATSAPP_DEMO_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola%20Emiliano%2C%20quiero%20conocer%20Surco%20Suite%20para%20mi%20campo%20o%20agronom%C3%ADa.`;

export const PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: "gratis",
    name: "Gratis",
    subtitle: "Para productores, contratistas y asesores que necesitan datos diarios claros.",
    priceMonthly: "$0",
    priceNote: "para siempre · sin tarjeta",
    ctaLabel: "Usar el Portal gratis",
    ctaHref: "/mercado",
    features: [
      "Dólar oficial, MEP, blue y mayorista en vivo",
      "Precios de referencia de soja, maíz, trigo y girasol",
      "Ventana de pulverización (sprayWindowOk) por zona",
      "Calculadora de dosis por ha y envases cerrados",
      "Feed de noticias del agro con filtros por categoría",
      "Recorrido demo de Surco Scan, Quote, Stock y Dex",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Más elegido",
    subtitle: "Para productores y administradores rurales que automatizan compras y controles.",
    priceMonthly: "USD 29",
    priceNote: "por mes · cobro ARS (Mercado Pago) o USD (Stripe)",
    highlighted: true,
    ctaLabel: "Pedir acceso Pro",
    ctaHref: WHATSAPP_DEMO_URL,
    features: [
      "Todo lo incluido en el plan Gratis",
      "Alertas automáticas de clima y tipo de cambio",
      "Historial de comparativas en Surco Quote",
      "Cupo mensual de lectura de remitos en Surco Scan",
      "Exportación limpia a Excel / CSV con trazabilidad",
      "Soporte prioritario por WhatsApp",
    ],
  },
  {
    id: "empresa",
    name: "Empresa (Agronomía)",
    subtitle: "Para agronomías, acopios y equipos comerciales con operación multiusuario.",
    priceMonthly: "A medida",
    priceNote: "abono B2B · setup opcional marca blanca",
    ctaLabel: "Agendar demo por WhatsApp",
    ctaHref: WHATSAPP_DEMO_URL,
    features: [
      "Multiempresa y roles (owner, admin, sales)",
      "Surco Stock completo: libro mayor inmutable + cta. cte.",
      "Surco Dex: catálogo mayorista B2B + copiloto WhatsApp",
      "Surco Scan sin límite operativo y validación CUIT",
      "API / servidor MCP (Surco Data) para agentes internos",
      "Onboarding asistido y soporte dedicado",
    ],
  },
] as const;

export interface PlanComparisonRow {
  feature: string;
  gratis: string;
  pro: string;
  empresa: string;
}

export const PLAN_COMPARISON_ROWS: readonly PlanComparisonRow[] = [
  {
    feature: "Portal público (dólar, granos, clima, noticias)",
    gratis: "Completo",
    pro: "Completo + alertas",
    empresa: "Completo + alertas",
  },
  {
    feature: "Calculadora de dosis y envases cerrados",
    gratis: "Ilimitada",
    pro: "Ilimitada + historial",
    empresa: "Ilimitada + por lote",
  },
  {
    feature: "Surco Scan (remitos y facturas con IA)",
    gratis: "Demo guiada",
    pro: "Cupo mensual",
    empresa: "Alto volumen + roles",
  },
  {
    feature: "Surco Quote (comparador financiero)",
    gratis: "Demo guiada",
    pro: "Comparativas ilimitadas",
    empresa: "Equipo + historial",
  },
  {
    feature: "Surco Stock (ledger inmutable USD/ARS)",
    gratis: "Vista previa",
    pro: "Opcional",
    empresa: "Incluido completo",
  },
  {
    feature: "Surco Dex (catálogo + copiloto WhatsApp)",
    gratis: "Vista previa",
    pro: "—",
    empresa: "Marca propia",
  },
  {
    feature: "Usuarios y permisos por rol",
    gratis: "1 usuario",
    pro: "Hasta 3 usuarios",
    empresa: "Multiempresa",
  },
] as const;

export interface SuiteModuleInfo {
  id: "scan" | "quote" | "stock" | "dex";
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  repoName: string;
  repoUrl: string;
  phaseNote: string;
  accentLabel: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
}

export const SUITE_MODULES: readonly SuiteModuleInfo[] = [
  {
    id: "scan",
    slug: "/app/scan",
    name: "Surco Scan",
    shortName: "Scan",
    tagline: "De la foto del remito a Excel limpio en segundos.",
    description:
      "Lectura inteligente de remitos, facturas y cartas de porte con validación automática de CUIT, items y cantidades.",
    repoName: "agroscan-ai + doc-extract",
    repoUrl: "https://github.com/EmilianoZarza/agroscan-ai",
    phaseNote: "Integración de base de datos y OCR en Fase 2",
    accentLabel: "Comprobantes",
    metrics: [
      { label: "Remitos procesados (demo)", value: "148" },
      { label: "Tiempo ahorrado / mes", value: "26 h" },
      { label: "Tasa de lectura limpia", value: "97,4 %" },
    ],
    highlights: [
      "Extracción estructurada de encabezado, CUIT, fecha y renglones.",
      "Detección de diferencias entre remito físico y factura.",
      "Exportación lista para planilla o ingreso directo a Surco Stock.",
    ],
  },
  {
    id: "quote",
    slug: "/app/quote",
    name: "Surco Quote",
    shortName: "Quote",
    tagline: "Compará presupuestos de proveedores en base USD real.",
    description:
      "Normaliza presentaciones distintas, plazos de pago, fletes y tipo de cambio para mostrar el costo real por hectárea.",
    repoName: "agroquote-ai",
    repoUrl: "https://github.com/EmilianoZarza/agroquote-ai",
    phaseNote: "Persistencia de comparativas en Fase 2",
    accentLabel: "Compras",
    metrics: [
      { label: "Cotizaciones comparadas", value: "42" },
      { label: "Ahorro medio detectado", value: "6,8 %" },
      { label: "Proveedores activos", value: "11" },
    ],
    highlights: [
      "Homologación automática de precios por litro, kilo o bolsa.",
      "Alertas de costos ocultos en financiación o tipo de cambio.",
      "Ranking claro de mejor opción listo para aprobar en gerencia.",
    ],
  },
  {
    id: "stock",
    slug: "/app/stock",
    name: "Surco Stock",
    shortName: "Stock",
    tagline: "Stock inmutable y cuenta corriente USD/ARS sin planillas sueltas.",
    description:
      "Libro mayor auditable de insumos por depósito, movimientos trazables y control de saldos con clientes y proveedores.",
    repoName: "AgroStock",
    repoUrl: "https://github.com/EmilianoZarza/AgroStock",
    phaseNote: "Port de stock_ledger + audit_logs en Fase 2",
    accentLabel: "Inventario",
    metrics: [
      { label: "SKUs en seguimiento", value: "312" },
      { label: "Alertas stock mínimo", value: "7" },
      { label: "Valorización estimada", value: "USD 184k" },
    ],
    highlights: [
      "Movimientos append-only: nada se borra, todo queda auditado.",
      "Control por depósito, campaña, lote y responsable.",
      "Cuenta corriente bimonetaria (USD / ARS) lista para cierre mensual.",
    ],
  },
  {
    id: "dex",
    slug: "/app/dex",
    name: "Surco Dex",
    shortName: "Dex",
    tagline: "Catálogo mayorista B2B y copiloto comercial por WhatsApp.",
    description:
      "Mostrá disponibilidad real, armá cotizaciones rápidas en segundos y cerrá ventas con seguimiento por cliente.",
    repoName: "agrodex-b2b",
    repoUrl: "https://github.com/EmilianoZarza/agrodex-b2b",
    phaseNote: "Conexión de catálogo y WhatsApp en Fase 2",
    accentLabel: "Comercial",
    metrics: [
      { label: "Presupuestos enviados", value: "64" },
      { label: "Tiempo de respuesta", value: "< 2 min" },
      { label: "Conversión demo", value: "31 %" },
    ],
    highlights: [
      "Catálogo B2B con precios actualizados por lista y volumen.",
      "Mensajes de presupuesto listos para enviar por WhatsApp.",
      "Pie de marca 'Generado con Surco' en cada envío comercial.",
    ],
  },
] as const;

export const SURCO_MCP_REPO_URL = "https://github.com/EmilianoZarza/agro-mcp";

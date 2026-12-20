export type NewsCategory =
  | "Mercado"
  | "Clima"
  | "Sanidad"
  | "Tecnología"
  | "Política Agro";

export const NEWS_CATEGORIES: readonly NewsCategory[] = [
  "Mercado",
  "Clima",
  "Sanidad",
  "Tecnología",
  "Política Agro",
] as const;

export interface AgroNewsItem {
  id: string;
  title: string;
  summary: string;
  category: NewsCategory;
  source: string;
  publishedAt: string;
  readTimeMin: number;
  highlight?: string;
}

export const INITIAL_AGRO_NEWS: readonly AgroNewsItem[] = [
  {
    id: "soja-rosario-firmeza",
    title: "La soja disponible sostuvo firmeza en Rosario con buen ritmo de fijaciones",
    summary:
      "La demanda de la industria aceitera acompañó la jornada y volvió a poner foco en la brecha entre el dólar oficial, mayorista y MEP para calzar pagos de insumos.",
    category: "Mercado",
    source: "Resumen Surco · Pizarra",
    publishedAt: "2026-12-20",
    readTimeMin: 3,
    highlight: "Dólar / Granos",
  },
  {
    id: "ventana-aplicacion-nucleo",
    title: "Aumento gradual del viento en zona núcleo: recomiendan planificar pulverizaciones al amanecer",
    summary:
      "Las condiciones matinales en Pergamino y sur de Santa Fe muestran humedad relativa favorable y ráfagas por debajo de 15 km/h antes del mediodía.",
    category: "Clima",
    source: "Alerta Agrometeorológica",
    publishedAt: "2026-12-20",
    readTimeMin: 2,
    highlight: "Ventana de aplicación",
  },
  {
    id: "monitoreo-chicharrita-maiz",
    title: "Claves de monitoreo temprano en maíz tardío para optimizar cada pasada",
    summary:
      "Asesores remarcan revisar trampas y umbrales antes de definir aplicaciones. Calcular envases cerrados evita sobrantes costosos en el galpón.",
    category: "Sanidad",
    source: "Guía Técnica",
    publishedAt: "2026-12-19",
    readTimeMin: 4,
  },
  {
    id: "digitalizacion-remitos-agronomias",
    title: "Por qué las agronomías medianas están dejando la carga manual de remitos",
    summary:
      "Entre diferencias de unidad, tipo de cambio y falta de trazabilidad, la carga manual consume en promedio seis horas semanales por sucursal.",
    category: "Tecnología",
    source: "Observatorio Surco",
    publishedAt: "2026-12-18",
    readTimeMin: 3,
  },
  {
    id: "logistica-cosecha-fina-sudeste",
    title: "Avance firme de cosecha fina en el sudeste bonaerense con atención puesta en fletes",
    summary:
      "Productores de Balcarce y alrededores siguen de cerca la humedad del grano y la disponibilidad de camiones para cerrar entregas sin demoras.",
    category: "Mercado",
    source: "Resumen Surco · Regionales",
    publishedAt: "2026-12-17",
    readTimeMin: 3,
  },
  {
    id: "normativa-envases-vacios",
    title: "Recordatorio de trazabilidad y gestión responsable de envases fitosanitarios",
    summary:
      "Llevar un registro exacto de compra, aplicación y devolución simplifica auditorías y ordena la administración de cada campaña.",
    category: "Política Agro",
    source: "Actualidad Normativa",
    publishedAt: "2026-12-16",
    readTimeMin: 2,
  },
] as const;

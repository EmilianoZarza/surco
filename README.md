<p align="left">
  <img src="public/surco-mark.svg" width="56" height="56" alt="Surco" />
</p>

# Surco

[![License: MIT](https://img.shields.io/badge/License-MIT-14532D.svg)](LICENSE)

**El sistema operativo del campo argentino.**  
Plataforma AgTech unificada en dos capas: **portal público gratuito** (datos de mercado, clima, ventana de pulverización, noticias y calculadoras) + **suite operativa B2B paga** (remitos con IA, comparador de compras, stock inmutable, cuenta corriente y ventas por WhatsApp).

> ✅ **Estado:** Fase 1 (`v0.1.0`) completada y verificada en CI — Portal público + cascarón navegable de Suite B2B.

---

## Arquitectura en dos capas

### 1. Surco Portal *(público y gratuito)*
Capa de adquisición, SEO y utilidad diaria para productores, agrónomos y contratistas:
- Dólar agro en vivo (oficial, MEP, blue, mayorista)
- Precios de referencia de granos (soja, maíz, trigo, girasol)
- Clima y **ventana de pulverización** por lote / ciudad (`sprayWindowOk`)
- Calculadora rápida de dosis y envases cerrados
- Noticias curadas y resumidas del sector

### 2. Surco Suite *(privada B2B / suscripción)*
Panel unificado con login, multiempresa y roles para agronomías y administraciones rurales:

| Módulo | Función | Repo / Motor base |
|---|---|---|
| **Surco Scan** | Lectura inteligente de remitos, facturas y cartas de porte | [`agroscan-ai`](https://github.com/EmilianoZarza/agroscan-ai) + [`doc-extract`](https://github.com/EmilianoZarza/doc-extract) |
| **Surco Quote** | Comparador financiero de cotizaciones de proveedores | [`agroquote-ai`](https://github.com/EmilianoZarza/agroquote-ai) |
| **Surco Stock** | Libro mayor inmutable de stock y cuenta corriente USD/ARS | [`AgroStock`](https://github.com/EmilianoZarza/AgroStock) |
| **Surco Dex** | Catálogo mayorista B2B + copiloto comercial por WhatsApp | [`agrodex-b2b`](https://github.com/EmilianoZarza/agrodex-b2b) |
| **Surco Data / MCP** | Datos estructurados en vivo y herramientas para agentes IA | [`agro-mcp`](https://github.com/EmilianoZarza/agro-mcp) |

---

## Documentación

- [Manual de Marca v1.0](docs/BRAND.md) — identidad, paleta (`#14532D`, `#16A34A`, `#F7F6F1`), tipografía, logo y voz.
- [Arquitectura técnica](docs/ARCHITECTURE.md) — rutas, capas, plan de monetización (freemium + B2B) y roadmap por fases.

## Stack planificado

- **Next.js (App Router)** + TypeScript (strict) + Tailwind CSS
- **PostgreSQL (Neon)** + **Drizzle ORM** + `zod`
- **Gemini API** (`@google/genai`) + **Open-Meteo** + **DolarApi**
- **Vitest** + **Playwright** + **Vercel** + GitHub Actions
- **Mercado Pago** (suscripciones ARS) / **Stripe** (USD) en fase de monetización

## Desarrollo local

```bash
npm ci
npm run dev      # http://localhost:3000
npm run typecheck
npm test         # Vitest (22 tests sin llamadas reales a red)
npm run build
```

No se requieren API keys ni secretos para compilar o correr los tests: `/api/market` y `/api/weather` usan DolarApi y Open-Meteo con caché TTL, timeout y fallback seguro.

## Deploy en Vercel

El proyecto funciona con **zero-config** en Vercel (Next.js 15 App Router):

1. Importá `EmilianoZarza/surco` desde [vercel.com/new](https://vercel.com/new) y dejá el preset **Next.js**.
2. *(Opcional)* Cargá las variables de [.env.example](.env.example):
   - `NEXT_PUBLIC_SITE_URL` — tu URL pública (ej. `https://surco.ar` o el dominio `.vercel.app` asignado).
   - `NEXT_PUBLIC_WHATSAPP_NUMBER` — número comercial solo con dígitos (ej. `54911XXXXXXXX`).
3. Hacé clic en **Deploy**. Cada push a `main` actualiza producción y cada PR genera su propia preview URL.

## Roadmap

- [x] **Fase 1 — MVP Portal + Hub:** Landing, marca Surco, datos en vivo (dólar + ventana de pulverización), calculadora de dosis y navegación unificada a los módulos.
- [ ] **Fase 2 — Suite integrada:** Auth multiempresa, roles y unificación de `Scan`, `Quote`, `Stock` y `Dex` bajo un mismo dashboard.
- [ ] **Fase 3 — Noticias + Alertas + Monetización:** Curaduría diaria con IA, alertas por mail/WhatsApp, planes Free / Pro / Empresa y cobro recurrente.

## Licencia

MIT © 2026 Emiliano Zarza

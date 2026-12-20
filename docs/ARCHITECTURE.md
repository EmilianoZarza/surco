# Arquitectura Técnica — Surco

## Objetivo

Unificar las herramientas AgTech existentes en **una sola marca y aplicación web** con dos capas:

1. **Capa pública (`/`, `/mercado`, `/pulverizacion`, `/calculadora`, `/noticias`, `/precios`)** — rápida, indexable (SEO), sin login.
2. **Capa privada (`/app/*`)** — panel B2B multiempresa con autenticación, roles (`owner` | `admin` | `sales`) y persistencia en Postgres.

---

## Estructura de rutas sugerida (Next.js App Router)

```text
src/
├── app/
│   ├── (portal)/
│   │   ├── page.tsx                  # Landing Surco + widgets en vivo
│   │   ├── mercado/page.tsx          # Dólar agro + granos
│   │   ├── pulverizacion/page.tsx    # Clima + sprayWindowOk por zona
│   │   ├── calculadora/page.tsx      # Dosis por ha + envase cerrado
│   │   ├── noticias/page.tsx         # Noticias curadas del agro
│   │   └── precios/page.tsx          # Planes Free / Pro / Empresa
│   ├── (suite)/
│   │   └── app/
│   │       ├── page.tsx              # Dashboard ejecutivo
│   │       ├── scan/page.tsx         # Surco Scan (remitos con IA)
│   │       ├── quote/page.tsx        # Surco Quote (comparador)
│   │       ├── stock/page.tsx        # Surco Stock (ledger + cta cte)
│   │       └── dex/page.tsx          # Surco Dex (catálogo + copiloto B2B)
│   └── api/
│       ├── market/route.ts           # Proxy cacheado DolarApi / granos
│       ├── weather/route.ts          # Proxy cacheado Open-Meteo
│       └── health/route.ts
├── components/
│   ├── brand/                        # SurcoLogo, Navbar, Footer
│   ├── portal/                       # Widgets de mercado, clima y calculadora
│   └── suite/                        # Sidebar SaaS, tablas, badges de estado
├── lib/
│   ├── agro-math.ts                  # Dosis, envases cerrados, sprayWindowOk
│   ├── market.ts                     # Clientes HTTP con timeout + cache TTL
│   └── plans.ts                      # Definición de planes Free / Pro / Empresa
└── db/                               # Fase 2: Drizzle + Neon Postgres
```

---

## Integración con los repos existentes

Para evitar reescribir lógica ya probada:

- **`agro-mcp`** → compartir la lógica pura de mercado, clima (`sprayWindowOk`), SENASA y cálculo de dosis.
- **`doc-extract`** → consumirlo como paquete para la extracción documental en **Surco Scan**.
- **`AgroStock`** → portar su esquema `stock_ledger` + `audit_logs` + permisos por rol a `src/db/`.
- **`agroscan-ai` / `agroquote-ai` / `agrodex-b2b`** → sus flujos se integran como vistas dentro de `/app/*` manteniendo el diseño unificado de Surco.

---

## Modelo de monetización

| Plan | Precio sugerido | Incluye |
|---|---|---|
| **Gratis** | \$0 / mes | Portal completo (dólar, granos, clima, calculadora, noticias) + demo limitada de Scan y Quote |
| **Pro (Productor / Admin)** | Suscripción mensual (Mercado Pago / Stripe) | Alertas de clima/mercado, historial de comparativas y cupo mensual de escaneos IA |
| **Empresa (Agronomía)** | Abono B2B + setup opcional marca blanca | Multiusuario con roles, `Surco Stock` completo, `Surco Dex` con catálogo propio y soporte |

> **Regla de arquitectura:** `src/lib/` debe mantenerse testeable sin base de datos ni secretos reales, y el build de CI debe pasar siempre sin API keys.

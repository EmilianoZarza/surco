# Propuesta de Naming & Manual de Marca v1.0

Identidad para la plataforma AgTech unificada de **Emiliano Zarza**: **capa pública gratuita** (portal de noticias, dólar, granos, clima/ventana de pulverización y calculadoras) + **capa privada B2B paga** (Scan, Quote, Stock, Dex y CRM operativo).

---

## 1. Recomendación de nombres

### ⭐ Recomendación principal: **Surco** (`surco.ar` / `surcoapp.com`)
- **Por qué funciona:** es corto (5 letras), argentino, fácil de pronunciar en español e inglés y evoca **trabajo en campo, precisión, orden y dirección** — la misma idea que transmite una suite operativa.
- **Cómo escala con tus módulos:**
  - `Surco Portal` (capa pública)
  - `Surco Scan` (ex `AgroScan AI`)
  - `Surco Quote` (ex `AgroQuote AI`)
  - `Surco Stock` (ex `AgroStock`)
  - `Surco Dex` (ex `AgroDex B2B`)
  - `Surco MCP` (ex `agro-mcp`)
- **Ventaja clave:** escapa del cliché de repetir *"Agro-"* en absolutamente todo. Se siente como una startup moderna (estilo *Linear*, *Notion* o *Ripio*).

### Otras 4 opciones sólidas

| Nombre | Significado / Sensación | Ideal si querés… |
|---|---|---|
| **Tranquera** | El punto de entrada al campo; cercanía, confianza y gestión diaria. | Sonar 100 % local, cercano a productores y agronomías de pueblo. |
| **Campana** / **Campaña** | Cada ciclo productivo (soja, maíz, trigo) y la idea de planificación. | Enfocarlo en resultados de campaña, márgenes y control financiero. |
| **CampoOS** | *"Sistema operativo del campo"*. Directo, tecnológico y fácil de entender. | Posicionamiento muy SaaS / tech, excelente para LinkedIn y reclutadores. |
| **RindeOS** | Une **rinde** (la métrica reina del agro) + **OS** (software). | Enfatizar eficiencia, ahorro y margen bruto en cada decisión. |

> [!TIP]
> **Antes de cerrar:** verificá disponibilidad de dominio (`.com.ar` / `.ar` / `.com`), handle en Instagram/LinkedIn y registro marcario en el INPI (Argentina).

---

## 2. Manual de Marca v1.0 *(aplicado a **Surco**, adaptable a cualquiera de los nombres)*

### 2.1 Esencia de marca
- **Propósito:** devolverle horas y margen al campo argentino reemplazando planillas sueltas y carga manual por automatización clara y verificable.
- **Tagline principal:** *El sistema operativo del campo.*
- **Taglines secundarios:**
  - Portal público: *Datos claros para decidir antes de salir al lote.*
  - Suite B2B: *De la foto del remito al stock y la cuenta corriente, sin tipear.*
- **Diferencial:** hecho desde la experiencia real en **compras, presupuestos y administración agropecuaria**, no por gente que solo programó una pantalla.

### 2.2 Arquitectura de marca (monolítica)
Una sola marca madre (`SURCO`) con productos modulares claramente diferenciados:

```text
SURCO  (Plataforma unificada)
├── SURCO Portal   → Capa pública gratis (noticias, dólar, granos, clima, dosis)
├── SURCO Scan     → Lectura inteligente de remitos, facturas y cartas de porte
├── SURCO Quote    → Comparador financiero de cotizaciones de proveedores
├── SURCO Stock    → Ledger inmutable de stock y cuenta corriente USD/ARS
├── SURCO Dex      → Catálogo mayorista B2B + copiloto comercial por WhatsApp
└── SURCO Data/MCP → API y servidor MCP open source (el motor técnico)
```

---

### 2.3 Paleta de colores

A diferencia de tu portfolio personal (oscuro + violeta), el agro B2B necesita **confianza, claridad diurna y legibilidad** en oficina, celular y camioneta al sol.

#### Colores primarios
| Nombre | Hex | Uso principal |
|---|---|---|
| **Verde Surco** | `#14532D` | Color institucional, encabezados, botones principales, isotipo |
| **Verde Lote** | `#16A34A` | Estados activos, éxito, ventana de pulverización favorable, acentos |
| **Crema Campo** | `#F7F6F1` | Fondo principal (cálido, menos fatigoso que el blanco puro) |

#### Colores neutros
| Nombre | Hex | Uso principal |
|---|---|---|
| **Grafito Suelo** | `#111814` | Texto principal y modo oscuro opcional |
| **Pizarra** | `#4B5563` | Texto secundario, descripciones y etiquetas |
| **Línea Suave** | `#E2E5DF` | Bordes de tarjetas, divisores y tablas |
| **Blanco Puro** | `#FFFFFF` | Superficie de tarjetas, modales y formularios |

#### Colores semánticos (datos y alertas)
| Estado | Hex | Ejemplo de uso |
|---|---|---|
| **Óptimo / Positivo** | `#15803D` | `sprayWindowOk`, ahorro detectado, stock OK |
| **Atención / Cosecha** | `#D97706` | Stock cercano al mínimo, alerta de costo oculto |
| **Crítico / Bloqueo** | `#DC2626` | Viento alto para pulverizar, stock en cero, CUIT inválido |
| **Mercado / Info** | `#0F766E` | Cotización dólar, precios de granos, links técnicos |

> **Regla de oro:** 60 % fondos neutros (`#F7F6F1` / `#FFFFFF`), 30 % texto y estructura (`#111814` / `#E2E5DF`), 10 % verde marca y estados (`#14532D` / `#16A34A`).

---

### 2.4 Tipografía

| Rol | Fuente | Pesos | Uso |
|---|---|---|---|
| **Títulos / Marca** | **Plus Jakarta Sans** o **Space Grotesk** | 600, 700 | Logos, titulares, métricas grandes |
| **Cuerpo / UI** | **Inter** | 400, 500, 600 | Formularios, menús, tablas, artículos |
| **Datos / Números** | **JetBrains Mono** *(con `tabular-nums`)* | 400, 500, 600 | Precios USD/ARS, CUIT, remitos, dosis, porcentajes |

**Escala base:** `H1` 40–48 px · `H2` 28–32 px · `H3` 20 px · `Body` 15–16 px · `Caption/Meta` 12–13 px.

---

### 2.5 Concepto de logo (isotipo + logotipo)

- **Isotipo:** un cuadrado redondeado (`radius: 22%`) en **Verde Surco (`#14532D`)** con **3 líneas paralelas en perspectiva** (surcos de siembra que a la vez sugieren barras de datos / crecimiento) en **Verde Lote (`#16A34A`)** y **Blanco (`#FFFFFF`)**.
- **Logotipo:** `surco` en minúsculas o `SURCO` en versales con tracking leve (`+0.04em`), peso 700.
- **Versiones mínimas:**
  1. Principal (color sobre fondo claro `#F7F6F1` / `#FFFFFF`).
  2. Invertida (blanco sobre fondo `#14532D` o `#111814`).
  3. Monocroma (negro `#111814` para remitos PDF e impresiones).
- **Resguardo y tamaño mínimo:** dejar un margen libre igual al alto de la letra `s` alrededor del isotipo; no usar por debajo de `24 px` de ancho.

---

### 2.6 Estilo visual y UI

- **Bordes y elevación:** esquinas redondeadas moderadas (`rounded-xl` / `12px` en tarjetas, `rounded-lg` / `8px` en botones e inputs), bordes finos de `1px` en `#E2E5DF` en vez de sombras pesadas.
- **Tablas y números:** siempre alineados a la derecha con `font-variant-numeric: tabular-nums` para que los importes en USD y ARS no "bailen".
- **Fotografía e imágenes:** campo argentino real, limpio, luz natural (mañana/atardecer), maquinaria, silos, muestras de grano, escritorios reales de agronomía. Evitar stock genérico ultra saturado.
- **Iconografía:** **Lucide Icons**, trazo uniforme de `1.75px`, nunca mezclar librerías de íconos.
- **Modo oscuro:** opcional dentro de la suite B2B (`#0B120E` fondo, `#121C16` tarjetas, `#22C55E` acentos). La capa pública de noticias nace **en modo claro** para lectura cómoda.

---

### 2.7 Voz y tono

- **Personalidad:** **clara, técnica pero sin humo, directa y rioplatense profesional.**
- **Hablamos de vos** (cercano y argentino) en la UI y marketing: *"Cargá el remito"*, *"Compará tus cotizaciones"*, *"Revisá tu ventana de pulverización"*.
- **Qué evitamos:**
  - Jerga vacía tipo *"revolucionamos el ecosistema con sinergia 4.0"*.
  - Promesas exageradas sin sustento.
  - Exceso de tecnicismos de IA en la capa comercial: al cliente le importa ***"ahorrar 6 horas por semana"***, no *"multimodal JSON schema"*.
- **Ejemplo:**
  - ❌ *"Nuestra solución agéntica optimiza tu pipeline de comprobantes."*
  - ✅ *"Sacale una foto al remito y exportalo limpio a Excel en segundos."*

---

### 2.8 Aplicaciones iniciales recomendadas
1. **Favicon & OpenGraph** (`1200×630`) con isotipo + *"Surco — Datos y gestión para el campo"*.
2. **Pie de página / firma** en PDFs y cotizaciones de WhatsApp (*"Generado con Surco"* — marketing gratis en cada envío).
3. **Kit de LinkedIn / Instagram:** portada con los 3 pilares (Datos · Compras · Stock) en `#14532D` y `#F7F6F1`.

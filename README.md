# Begomx — Cargo Orders (Frontend Test)

Interfaz de **órdenes de carga** (Cargo Orders + Cargo Details) construida pixel-perfect a partir de una maqueta, consumiendo una API mock.

## Showcase

![Showcase](./public/showcase.jpg)

---

## Stack

| Capa | Tecnología |
|---|---|
| **Lenguaje** | TypeScript |
| **Framework / UI** | React 19 |
| **Build tool / dev server** | Vite 8 |
| **Routing** | React Router DOM 7 |
| **Estilos** | Tailwind CSS 4 (`@tailwindcss/vite`) |
| **Linting** | ESLint 10 + typescript-eslint |

> Sin librerías de UI ni de fetching extra: el data-fetching es con `fetch` nativo dentro de hooks propios, y los estilos 100% Tailwind v4 (tokens en `@theme`).

### Scripts

```bash
npm install
npm run dev       # servidor de desarrollo (Vite)
npm run build     # tsc -b && vite build
npm run preview   # sirve el build
npm run lint      # eslint
```

---

## Arquitectura de carpetas

Organización por **dominio/feature**, con componentes pequeños y co-localizados a su vista.

```
src/
├── main.tsx                → entry point
├── App.tsx                 → providers + RouterProvider
├── router.tsx              → definición de rutas
├── assets/
│   ├── brand/              → logo
│   ├── fonts/              → Avenir (5 pesos) + Inter
│   ├── icons/              → SVGs (vectorizados, ver más abajo)
│   └── images/
├── components/             → UI compartida (sin lógica de negocio)
│   ├── card/               → CardComponent (efecto glass)
│   ├── layout/             → LayoutComponent (frame de teléfono + toggle)
│   ├── loading/            → LoadingComponent (spinner + logo)
│   ├── searchbar/  tabs/  topbar/
├── hooks/                  → data-fetching
│   ├── getUpcomingOrdersHook.ts
│   └── getOrderDetailHook.ts
├── models/                 → tipos de dominio + mappers (API → UI)
│   ├── orderUpcomingModel.ts
│   └── orderDetailModel.ts
├── views/                  → pantallas (cada una con sus componentes)
│   ├── cargoOrders/
│   │   ├── CargoOrdersView.tsx
│   │   └── components/orderCard/
│   └── cargoDetails/
│       ├── CargoDetailsView.tsx
│       └── components/{detailsCard, trackCard, pickupdataCard}/
├── index.css               → Tailwind + tokens (@theme) + @font-face
└── router.tsx
```

### Routing (React Router 7)

```
/                 → redirige a /orders
/orders           → CargoOrdersView (lista)
/orders/:id       → CargoDetailsView (detalle)
*                 → redirige a /orders
```

---

## ¿Cómo se hace el call a la data?

Flujo en 3 capas: **env → hook (fetch) → model (mapper) → UI**.

**1. Endpoints en variables de entorno** (`.env`, prefijo `VITE_`):

```bash
VITE_API_BASE_URL=https://...mock.pstmn.io
VITE_ORDERS_URL=${VITE_API_BASE_URL}/orders
VITE_ORDERS_UPCOMING_URL=${VITE_API_BASE_URL}/orders/upcoming
```

**2. Hooks de fetching** (`src/hooks/`) — devuelven `{ data, loading, error }`, con flag `active` para ignorar respuestas tras desmontar (compatible con React StrictMode):

```tsx
const { orders, loading, error } = useGetUpcomingOrders();
const { order, loading, error } = useGetOrderDetail(id);
```

**3. Mappers en los modelos** (`src/models/`) — transforman la **forma cruda de la API** (snake_case: `_id`, `order_number`, `start_date`…) a **modelos de dominio limpios** (camelCase: `id`, `orderNumber`, `startDate`…). Así la UI nunca toca nombres feos de la API:

```tsx
const orders = mapUpcomingOrders(await res.json()); // → OrderUpcomingModel[]
const order  = mapOrderDetail(await res.json());    // → OrderDetailModel
```

Las vistas filtran en cliente: **búsqueda por número de orden** y **tabs** (Upcoming / Completed / Past).

---

## Consideraciones de Pixel Perfect

- **Frame fijo de referencia**: el `LayoutComponent` envuelve la app en un "teléfono" (`440 × 782`) para comparar 1:1 con la maqueta. Incluye un **toggle Pixel Perfect / Responsive** (segmented control) para alternar entre el ancho exacto y `w-full`.
- **Valores exactos**: se usan medidas arbitrarias de Tailwind (`text-[15.5px]`, `w-[26.53px]`, `mt-[13.7px]`…) tomadas directo de la maqueta, en vez de redondear a la escala por defecto.
- **Tipografías reales**: `Avenir` (5 pesos: Light→Black) como fuente principal e `Inter` para textos puntuales, cargadas localmente vía `@font-face`.
- **Tokens de color** en `@theme` para los colores recurrentes (`--color-brand: #FFEE00`, `--color-surface`, `--color-blue`) → un solo lugar para ajustar la marca.
- **Responsividad por contenedor**: los grids usan **container queries** de Tailwind v4 (`@container`, `@3xl:`), así reaccionan al ancho del frame y no al del navegador.

---

## Mejoras sobre el diseño original

![Vectorización](./public/vectorizacion.jpg)

- **PNG → vectores (Illustrator)**: varios iconos de la maqueta venían como **PNG incrustados dentro de SVG** (rasterizados, borrosos al escalar y sin poder recolorear). Se **re-vectorizaron en Illustrator** a `<path>` reales, logrando bordes nítidos a cualquier tamaño y SVGs más livianos.
- **Sistema de tokens**: colores de marca centralizados en `@theme` en vez de hex repetidos por todo el código.
- **Componentes reutilizables**: `CardComponent` (glass), `LoadingComponent`, `TopbarComponent` con back navigation client-side (sin salir de la web), etc.
- **Border / background "glass"** reproducidos con CSS (gradientes + `mask`) en lugar de imágenes.
- **UX**: spinner de carga full-screen, búsqueda + filtros por tab, panel colapsable de datos, y navegación entre lista ↔ detalle.

---

## Notas

- El detalle de orden usa un endpoint mock que devuelve un único objeto; el hook acepta `id` opcional para el futuro `/orders/:id` real.
- Proyecto generado con `Vite` (entry point: `src/main.tsx`).

# BRAX — Portafolio (ink engraving / manga editorial)

Portafolio de Brandon “Brax” Muñoz Bugueño — QA Engineer + Full-stack Developer.
Scroll storytelling en 6 escenas, arte 100 % original en SVG procedural (tramado, plumilla) y retrato grabado en líneas.

```
portafolio/
├── frontend/                 React + Vite + TypeScript + Tailwind v4
│   ├── src/
│   │   ├── scenes/           Una escena por sección
│   │   │   ├── HeroPortal.tsx      1 · portal circular (02) → disolución por líneas (03)
│   │   │   ├── AboutSection.tsx    2 · sobre mí, título erosionado + nota
│   │   │   ├── StackCatalog.tsx    3 · lámina de catálogo: herramientas por área
│   │   │   ├── ProjectsPanels.tsx  4 · viñetas manga en scroll horizontal; click → demo o GitHub
│   │   │   ├── QAInspect.tsx       5 · corte con speed lines + lupa sobre código
│   │   │   └── ContactSection.tsx  6 · HABLEMOS erosionado sobre negro + form
│   │   ├── hooks/
│   │   │   ├── useInkSplash.ts     mancha SVG + gotas satélite (sin uso desde que se quitó la intro)
│   │   │   ├── useLineDissolve.ts  canvas en franjas de 2–4px que caen con ruido (scrub, reversible)
│   │   │   └── usePortalReveal.ts  clip-path circle() 18% → 150% con pin + scrub
│   │   ├── components/art/   Ilustraciones SVG (columnas, figuras de la lámina, lupa, proyectos…)
│   │   ├── components/ui/    SvgDefs (filtros/tramados), cursor, grano, header, notas
│   │   ├── data/             Proyectos de respaldo + stack
│   │   └── lib/              gsap, lenis, i18n (ES/EN), api, PRNG con semilla
│   └── e2e/                  Playwright (desktop + móvil)
├── backend/                  FastAPI: GET /projects · POST /contact (+ Pytest)
├── supabase/
│   ├── migrations/…_init.sql Tablas, CHECKs, RLS y privilegios
│   └── seed.sql              Los 7 proyectos
├── tools/engrave.py          Foto → retrato grabado en líneas (frontend/src/assets/brax-engraved.webp)
└── render.yaml               Blueprint del backend en Render
```

## Desarrollo

```bash
# Frontend
cd frontend
cp .env.example .env          # VITE_API_URL vacío = usa datos locales
npm install
npm run dev                   # http://localhost:5173

# Backend
cd backend
uv venv && uv pip install -r requirements-dev.txt   # o python -m venv + pip
cp .env.example .env && export $(grep -v '^#' .env | xargs)
.venv/bin/uvicorn app.main:app --reload             # http://localhost:8000/docs
```

## Tests

```bash
cd backend  && .venv/bin/python -m pytest -q      # 13 tests: validación, 429, honeypot, caché, fallos de Supabase
cd frontend && npm run test:e2e                   # 12 tests (6 × desktop/móvil): email inválido, fallback, links de proyectos, hero, idioma, volver al inicio
```

Los casos que aparecen en la escena QA (TC-01…TC-04) son tests reales de este repo.

## Supabase

1. Crear proyecto → SQL Editor → ejecutar `supabase/migrations/20261203000000_init.sql` y luego `supabase/seed.sql`
   (o `supabase db push` con la CLI).
2. El backend usa sólo la **anon key**: RLS permite leer `projects` e insertar en `messages`, nada más.
   Los mensajes se leen desde el dashboard de Supabase.
3. La columna de orden se llama `sort_order` (`order` es palabra reservada en SQL); la API la expone como `order`.

## Deploy

- **Frontend → GitHub Pages** (https://brax05.github.io): cada push a `main` lo construye y publica
  `.github/workflows/deploy.yml`. Para conectar la API, crear la variable de Actions `VITE_API_URL`
  (Settings → Secrets and variables → Actions → Variables) y volver a correr el workflow.
- Alternativa: Vercel con root `frontend/`, framework Vite y la misma `VITE_API_URL`.
- **Backend → Render**: “New Blueprint” con `render.yaml`, o Railway con
  `uvicorn app.main:app --host 0.0.0.0 --port $PORT` (root `backend/`).
  Variables: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `ALLOWED_ORIGINS=https://brax05.github.io`, `TRUST_PROXY=1`.

## Accesibilidad y rendimiento

- `prefers-reduced-motion`: sin pins ni scrub, sólo fades.
- Link “Saltar al contenido”; foco visible; textos ES/EN.
- Móvil (<768px): scroll vertical simple, proyectos apilados.
- Animaciones sobre transform / opacity / clip-path; GSAP y Framer Motion en chunks separados; fuentes self-hosted.
- Todo lo que GSAP mueve y lleva filtro SVG tiene `will-change: transform` (lista en `index.css`): se rasteriza una vez
  en vez de recalcular el filtro en cada frame (raster durante un scroll completo: 13,8 s → 1,8 s).
- “Volver al inicio” salta con una cortina (`jumpToTop` en `lib/lenis.ts`) en vez de rebobinar todas las escenas pinneadas.
- Para medir, usar el build (`npm run build && npm run preview`): `npm run dev` sirve ~60 módulos sin minificar (~8 MB).

## Pendiente (TODO Brax)

- Proyectos: los 6 con repo público o demo en GitHub (Brax05). Para cambiar la selección, editar
  `frontend/src/data/projects.ts` y `supabase/seed.sql`. Si un proyecto tiene `image_url`, se usa en vez del SVG.
- Revisar el “Visto en” de la lámina del stack (`frontend/src/data/stack.ts`).
- Correr Lighthouse sobre el deploy real (objetivo ≥ 90).

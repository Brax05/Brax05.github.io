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
│   │   │   ├── ExperienceSection.tsx  · experiencia laboral (línea de tiempo)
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
│   └── seed.sql              Los 6 proyectos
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
cd frontend && npm run test:e2e                   # 18 tests (9 × desktop/móvil): validación, envío (simulado), fallback, links, hero, idioma, volver al inicio, índice, vista simple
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
  `.github/workflows/deploy.yml`. El formulario envía a tu email con **Web3Forms** (variable de Actions
  `VITE_WEB3FORMS_KEY`; en local va en `frontend/.env.local`), así funciona sin backend. Para conectar la API, crear la variable de Actions `VITE_API_URL`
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
- Navegación: “Ir directo a” en el Hero, botón **Índice** en el header y “Volver al inicio”. Todos saltan con una
  cortina (`jumpTo` en `lib/lenis.ts`) en vez de recorrer las escenas pinneadas.
- **Vista simple** (`lib/simple.ts`, o `?simple=1` en la URL): sin pins, scrub, Lenis, grano ni cursor custom;
  la mitad de alto de página. Se recuerda en localStorage; `?simple=0` vuelve a la versión animada.
- Para medir, usar el build (`npm run build && npm run preview`): `npm run dev` sirve ~60 módulos sin minificar (~8 MB).

## Pendiente (TODO Brax)

- Proyectos: los 6 con repo público o demo en GitHub (Brax05). Para cambiar la selección, editar
  `frontend/src/data/projects.ts` y `supabase/seed.sql`. Si un proyecto tiene `image_url`, se usa en vez del SVG.
- Revisar el “Visto en” de la lámina del stack (`frontend/src/data/stack.ts`).
- Correr Lighthouse sobre el deploy real (objetivo ≥ 90).

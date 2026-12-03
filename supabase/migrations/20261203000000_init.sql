-- Portafolio Brax — esquema inicial
-- projects: lectura pública · messages: sólo INSERT anónimo (nadie con la anon key puede leerlos)

create table if not exists public.projects (
  id           bigint generated always as identity primary key,
  slug         text not null unique,
  title        text not null,
  description  text not null,
  description_en text,
  stack        text[] not null default '{}',
  image_url    text,
  repo_url     text,
  demo_url     text,
  -- "order" es palabra reservada en SQL; la API la expone como `order`
  sort_order   int not null default 0,
  created_at   timestamptz not null default now()
);

create index if not exists projects_sort_order_idx on public.projects (sort_order);

create table if not exists public.messages (
  id          bigint generated always as identity primary key,
  name        text not null check (char_length(name) between 2 and 80),
  email       text not null check (char_length(email) <= 160 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  message     text not null check (char_length(message) between 10 and 2000),
  created_at  timestamptz not null default now()
);

create index if not exists messages_created_at_idx on public.messages (created_at desc);

-- ── RLS ────────────────────────────────────────────────────────────────
alter table public.projects enable row level security;
alter table public.messages enable row level security;

drop policy if exists "projects_select_public" on public.projects;
create policy "projects_select_public"
  on public.projects for select
  to anon, authenticated
  using (true);

drop policy if exists "messages_insert_anon" on public.messages;
create policy "messages_insert_anon"
  on public.messages for insert
  to anon
  with check (true);  -- la validez la garantizan los CHECK de la tabla
-- Sin políticas SELECT/UPDATE/DELETE en messages: sólo el dashboard / service_role los ve.

-- Privilegios mínimos (defensa en profundidad además de RLS)
revoke all on public.projects from anon, authenticated;
grant select on public.projects to anon, authenticated;

revoke all on public.messages from anon, authenticated;
grant insert (name, email, message) on public.messages to anon;

-- Panel del investigador (v2.9.0): registro de uso de la web y encuesta de utilidad (etapa dos).
-- Solo agrega tablas nuevas: no cambia ni borra nada de lo que ya existe.

-- 1. Uso de la web: páginas vistas, clics en «Ir a la herramienta» y guías abiertas.
--    No guarda datos personales: solo la página, la herramienta o guía, el negocio (si hay sesión) y la fecha.
create table if not exists evento (
  id bigint generated always as identity primary key,
  fecha timestamptz not null default now(),
  usuario uuid default auth.uid() references auth.users(id) on delete cascade,
  negocio_id uuid references negocio(id) on delete cascade,
  tipo text not null check (tipo in ('visita', 'clic_herramienta', 'guia')),
  pagina text not null check (pagina ~ '^[a-z0-9-]{1,30}$'),
  detalle text check (detalle is null or detalle ~ '^[A-Za-z0-9_-]{1,40}$'),
  dispositivo text check (dispositivo in ('celular', 'computador'))
);
create index if not exists evento_fecha on evento (fecha);
create index if not exists evento_negocio on evento (negocio_id);
alter table evento enable row level security;

-- Cualquiera puede anotar una visita, pero solo a su nombre: sin sesión, sin usuario ni negocio;
-- con sesión, únicamente con su propio usuario y su propio negocio.
create policy "anotar mi uso" on evento for insert to anon, authenticated with check (
  (auth.uid() is null and usuario is null and negocio_id is null)
  or (usuario = auth.uid() and (negocio_id is null or negocio_id in (select id from negocio where owner = auth.uid())))
);
-- Solo el investigador lee el registro (panel «Uso de la web»).
create policy "ver uso" on evento for select to authenticated using (es_investigador());

-- 2. Encuesta de utilidad: una por diagnóstico de seguimiento (momento «post»).
create table if not exists encuesta_utilidad (
  diagnostico_id uuid primary key references diagnostico(id) on delete cascade,
  fecha timestamptz not null default now(),
  uso_herramientas boolean not null,
  herramientas text[] not null default '{}',
  otra text check (otra is null or char_length(otra) <= 200),
  utilidad_herramientas text check (utilidad_herramientas in ('muy', 'algo', 'poco', 'nada')),
  utilidad_plataforma text not null check (utilidad_plataforma in ('muy', 'util', 'poco', 'nada')),
  facilidad text not null check (facilidad in ('muy_facil', 'facil', 'dificil', 'muy_dificil')),
  comentario text check (comentario is null or char_length(comentario) <= 1000)
);
alter table encuesta_utilidad enable row level security;

create policy "ver mi encuesta" on encuesta_utilidad for select to authenticated using (
  es_investigador() or diagnostico_id in (select d.id from diagnostico d join negocio n on n.id = d.negocio_id where n.owner = auth.uid())
);
-- El dueño responde una sola vez y solo sobre sus propios seguimientos.
create policy "responder mi encuesta" on encuesta_utilidad for insert to authenticated with check (
  diagnostico_id in (select d.id from diagnostico d join negocio n on n.id = d.negocio_id where n.owner = auth.uid() and d.momento = 'post')
);

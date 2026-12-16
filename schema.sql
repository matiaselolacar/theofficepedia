-- THE OFFICE QUIZ - esquema inicial para Supabase
-- Ejecutar en Supabase > SQL Editor.
create table if not exists public.rooms (
  code text primary key,
  host_token text not null,
  status text not null default 'lobby' check (status in ('lobby','playing','finished')),
  question_index integer not null default 0,
  question_started_at timestamptz,
  difficulty text not null default 'medio' check (difficulty in ('facil','medio','dificil')),
  question_order integer[] not null default array[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19],
  created_at timestamptz not null default now()
);
create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  room_code text not null references public.rooms(code) on delete cascade,
  nickname text not null,
  score integer not null default 0,
  last_answer integer,
  last_question integer,
  joined_at timestamptz not null default now()
);
create index if not exists players_room_code_idx on public.players(room_code);

-- Políticas abiertas para el prototipo inicial: cualquiera con la URL pública puede
-- leer/escribir datos de salas. Antes de usarlo a gran escala conviene endurecer RLS
-- y mover validación/puntuación a funciones seguras del servidor.
alter table public.rooms enable row level security;
alter table public.players enable row level security;
drop policy if exists "public rooms access" on public.rooms;
create policy "public rooms access" on public.rooms for all to anon, authenticated using (true) with check (true);
drop policy if exists "public players access" on public.players;
create policy "public players access" on public.players for all to anon, authenticated using (true) with check (true);

-- Habilitar cambios en tiempo real para ambas tablas.
do $$ begin
  alter publication supabase_realtime add table public.rooms;
exception when duplicate_object then null;
when others then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.players;
exception when duplicate_object then null;
when others then null;
end $$;

-- Migración segura para proyectos ya creados: agregar dificultad y orden aleatorio.
alter table public.rooms add column if not exists difficulty text not null default 'medio';
alter table public.rooms add column if not exists question_order integer[] not null default array[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19];

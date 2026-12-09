-- PPO ESTÚDIOS — controle global da estreia
-- Execute este arquivo no Supabase > SQL Editor (no projeto usado por supabase-config.js).

create table if not exists public.premiere_control (
  id smallint primary key check (id = 1),
  available_at timestamptz not null,
  premiere_at timestamptz not null,
  enabled boolean not null default true,
  paused_at timestamptz null,
  owner_id uuid null references auth.users(id) on delete set null
);

alter table public.premiere_control add column if not exists paused_at timestamptz null;

-- Horários iniciais: 09/12/2026, abre às 13h e estreia às 17h (horário de Brasília).
-- ON CONFLICT DO NOTHING evita que executar o SQL novamente altere seus horários.
insert into public.premiere_control (id, available_at, premiere_at, enabled)
values (1, '2026-12-09 13:00:00-03', '2026-12-09 17:00:00-03', true)
on conflict (id) do nothing;

alter table public.premiere_control enable row level security;

drop policy if exists "Public can read premiere schedule" on public.premiere_control;
create policy "Public can read premiere schedule"
on public.premiere_control for select
to anon, authenticated
using (true);

drop policy if exists "Only premiere owner can update schedule" on public.premiere_control;
create policy "Only premiere owner can update schedule"
on public.premiere_control for update
to authenticated
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

grant select (id, available_at, premiere_at, enabled, paused_at) on public.premiere_control to anon, authenticated;
grant update (available_at, premiere_at, enabled, paused_at) on public.premiere_control to authenticated;

-- Retorna também o horário do banco, para todos os visitantes sincronizarem o contador.
create or replace function public.get_premiere_control()
returns table (
  available_at timestamptz,
  premiere_at timestamptz,
  enabled boolean,
  paused_at timestamptz,
  server_now timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select p.available_at, p.premiere_at, p.enabled, p.paused_at, now()
  from public.premiere_control p
  where p.id = 1;
$$;

grant execute on function public.get_premiere_control() to anon, authenticated;

-- Depois de criar/usar sua conta no site, copie o UUID em
-- Supabase > Authentication > Users e execute (substitua o UUID):
-- update public.premiere_control
-- set owner_id = 'COLE-AQUI-O-UUID-DA-SUA-CONTA'
-- where id = 1;

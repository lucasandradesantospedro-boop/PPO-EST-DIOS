-- PPO ESTÚDIOS — estrutura inicial do banco Supabase
-- Execute no Supabase Dashboard > SQL Editor.
-- Esta tabela guarda apenas os perfis de exibição. A autenticação fica em auth.users.

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 30),
  language text not null default 'pt-BR' check (language in ('pt-BR', 'en', 'es')),
  birth_date date not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists profiles_user_id_idx on public.profiles(user_id);

alter table public.profiles enable row level security;

drop policy if exists "Users can read their own profiles" on public.profiles;
create policy "Users can read their own profiles"
on public.profiles for select
to authenticated
using (auth.uid() = user_id);

drop policy if exists "Users can create their own profiles" on public.profiles;
create policy "Users can create their own profiles"
on public.profiles for insert
to authenticated
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own profiles" on public.profiles;
create policy "Users can update their own profiles"
on public.profiles for update
to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own profiles" on public.profiles;
create policy "Users can delete their own profiles"
on public.profiles for delete
to authenticated
using (auth.uid() = user_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
before update on public.profiles
for each row execute procedure public.set_updated_at();

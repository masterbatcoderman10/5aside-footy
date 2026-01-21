create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users u
    where u.id = auth.uid()
      and u.role in ('admin', 'super_admin')
  );
$$;

create or replace function public.is_super_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users u
    where u.id = auth.uid()
      and u.role = 'super_admin'
  );
$$;

create or replace function public.current_player_id()
returns uuid
language sql
security definer
set search_path = public
as $$
  select u.player_id
  from public.users u
  where u.id = auth.uid();
$$;

alter table public.users enable row level security;
alter table public.players enable row level security;

create policy "users_select_self_or_admin"
  on public.users
  for select
  using (auth.uid() = id or public.is_admin());

create policy "users_insert_self"
  on public.users
  for insert
  with check (auth.uid() = id);

create policy "users_update_self"
  on public.users
  for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "players_select_authenticated"
  on public.players
  for select
  using (auth.role() = 'authenticated');

create policy "players_insert_admin"
  on public.players
  for insert
  with check (public.is_admin());

create policy "players_update_admin"
  on public.players
  for update
  using (public.is_admin())
  with check (public.is_admin());

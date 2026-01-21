alter table public.seasons enable row level security;
alter table public.venues enable row level security;

create policy "seasons_select_authenticated"
  on public.seasons
  for select
  using (auth.role() = 'authenticated');

create policy "seasons_manage_super_admin"
  on public.seasons
  for all
  using (public.is_super_admin())
  with check (public.is_super_admin());

create policy "venues_select_authenticated"
  on public.venues
  for select
  using (auth.role() = 'authenticated');

create policy "venues_manage_super_admin"
  on public.venues
  for all
  using (public.is_super_admin())
  with check (public.is_super_admin());

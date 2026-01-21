alter table public.matches enable row level security;
alter table public.match_attendance enable row level security;

create policy "matches_select_authenticated"
  on public.matches
  for select
  using (auth.role() = 'authenticated');

create policy "matches_manage_admin"
  on public.matches
  for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "attendance_select_authenticated"
  on public.match_attendance
  for select
  using (auth.role() = 'authenticated');

create policy "attendance_manage_admin"
  on public.match_attendance
  for all
  using (public.is_admin())
  with check (public.is_admin());

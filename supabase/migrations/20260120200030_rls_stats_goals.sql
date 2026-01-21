alter table public.match_stats enable row level security;
alter table public.goal_details enable row level security;

create policy "match_stats_select_authenticated"
  on public.match_stats
  for select
  using (auth.role() = 'authenticated');

create policy "match_stats_insert_owner_or_admin"
  on public.match_stats
  for insert
  with check (
    public.is_admin()
    or player_id = public.current_player_id()
  );

create policy "match_stats_update_owner_or_admin"
  on public.match_stats
  for update
  using (
    public.is_admin()
    or player_id = public.current_player_id()
  )
  with check (
    public.is_admin()
    or player_id = public.current_player_id()
  );

create policy "goal_details_select_authenticated"
  on public.goal_details
  for select
  using (auth.role() = 'authenticated');

create policy "goal_details_insert_owner_or_admin"
  on public.goal_details
  for insert
  with check (
    public.is_admin()
    or player_id = public.current_player_id()
  );

create policy "goal_details_update_owner_or_admin"
  on public.goal_details
  for update
  using (
    public.is_admin()
    or player_id = public.current_player_id()
  )
  with check (
    public.is_admin()
    or player_id = public.current_player_id()
  );

create policy "goal_details_delete_owner_or_admin"
  on public.goal_details
  for delete
  using (
    public.is_admin()
    or player_id = public.current_player_id()
  );

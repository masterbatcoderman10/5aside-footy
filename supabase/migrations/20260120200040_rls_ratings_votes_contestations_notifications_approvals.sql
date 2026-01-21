alter table public.player_ratings enable row level security;
alter table public.votes enable row level security;
alter table public.stat_contestations enable row level security;
alter table public.contestation_resolutions enable row level security;
alter table public.notifications enable row level security;
alter table public.match_stat_approvals enable row level security;

create policy "player_ratings_select_owner_or_admin"
  on public.player_ratings
  for select
  using (
    public.is_admin()
    or ratee_id = public.current_player_id()
  );

create policy "player_ratings_insert_rater_or_admin"
  on public.player_ratings
  for insert
  with check (
    public.is_admin()
    or rater_id = public.current_player_id()
  );

create policy "player_ratings_update_admin"
  on public.player_ratings
  for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "player_ratings_delete_admin"
  on public.player_ratings
  for delete
  using (public.is_admin());

create policy "votes_select_admin_only"
  on public.votes
  for select
  using (public.is_admin());

create policy "votes_insert_voter_or_admin"
  on public.votes
  for insert
  with check (
    public.is_admin()
    or voter_id = public.current_player_id()
  );

create policy "votes_update_admin"
  on public.votes
  for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "votes_delete_admin"
  on public.votes
  for delete
  using (public.is_admin());

create policy "stat_contestations_select_owner_or_admin"
  on public.stat_contestations
  for select
  using (
    public.is_admin()
    or player_id = public.current_player_id()
  );

create policy "stat_contestations_insert_owner"
  on public.stat_contestations
  for insert
  with check (player_id = public.current_player_id());

create policy "stat_contestations_update_admin"
  on public.stat_contestations
  for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "contestation_resolutions_select_owner_or_admin"
  on public.contestation_resolutions
  for select
  using (
    public.is_admin()
    or exists (
      select 1
      from public.stat_contestations sc
      where sc.id = contestation_id
        and sc.player_id = public.current_player_id()
    )
  );

create policy "contestation_resolutions_insert_admin"
  on public.contestation_resolutions
  for insert
  with check (public.is_admin());

create policy "contestation_resolutions_update_admin"
  on public.contestation_resolutions
  for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "notifications_select_owner"
  on public.notifications
  for select
  using (user_id = auth.uid());

create policy "notifications_insert_admin"
  on public.notifications
  for insert
  with check (public.is_admin());

create policy "notifications_update_owner"
  on public.notifications
  for update
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

create policy "match_stat_approvals_select_authenticated"
  on public.match_stat_approvals
  for select
  using (auth.role() = 'authenticated');

create policy "match_stat_approvals_insert_admin"
  on public.match_stat_approvals
  for insert
  with check (public.is_admin());

create policy "match_stat_approvals_update_admin"
  on public.match_stat_approvals
  for update
  using (public.is_admin())
  with check (public.is_admin());

create policy "match_stat_approvals_delete_admin"
  on public.match_stat_approvals
  for delete
  using (public.is_admin());

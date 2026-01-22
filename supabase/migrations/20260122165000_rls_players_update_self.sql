create policy "players_update_self"
  on public.players
  for update
  using (id = public.current_player_id())
  with check (id = public.current_player_id());

create table if not exists public.match_stat_approvals (
  id uuid primary key default uuid_generate_v4(),
  match_id uuid not null references public.matches(id) on delete cascade,
  admin_id uuid not null references public.users(id) on delete restrict,
  approved_at timestamptz default now(),
  retracted_at timestamptz,
  created_at timestamptz default now(),
  unique (match_id, admin_id)
);

create index if not exists match_stat_approvals_match_id_idx on public.match_stat_approvals (match_id);
create index if not exists match_stat_approvals_admin_id_idx on public.match_stat_approvals (admin_id);
create index if not exists match_stat_approvals_retracted_at_idx on public.match_stat_approvals (retracted_at);

create table if not exists public.season_summaries (
  id uuid primary key default uuid_generate_v4(),
  season_id uuid not null unique references public.seasons(id) on delete cascade,
  top_scorer_id uuid references public.players(id) on delete restrict,
  top_scorer_goals integer,
  top_playmaker_id uuid references public.players(id) on delete restrict,
  top_playmaker_assists integer,
  player_of_season_id uuid references public.players(id) on delete restrict,
  player_of_season_score decimal(10,2),
  total_matches integer default 0,
  total_goals integer default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists season_summaries_top_scorer_id_idx on public.season_summaries (top_scorer_id);
create index if not exists season_summaries_top_playmaker_id_idx on public.season_summaries (top_playmaker_id);
create index if not exists season_summaries_player_of_season_id_idx on public.season_summaries (player_of_season_id);

create trigger set_updated_at_players
before update on public.players
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_users
before update on public.users
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_seasons
before update on public.seasons
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_venues
before update on public.venues
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_matches
before update on public.matches
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_match_attendance
before update on public.match_attendance
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_match_stats
before update on public.match_stats
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_goal_details
before update on public.goal_details
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_player_ratings
before update on public.player_ratings
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_votes
before update on public.votes
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_stat_contestations
before update on public.stat_contestations
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_notifications
before update on public.notifications
for each row execute function public.update_updated_at_column();

create trigger set_updated_at_season_summaries
before update on public.season_summaries
for each row execute function public.update_updated_at_column();

create trigger enforce_single_active_season
before insert or update on public.seasons
for each row execute function public.check_active_season_limit();

insert into public.seasons (name, start_date, is_active)
select 'Season 1', current_date, true
where not exists (select 1 from public.seasons);

insert into public.venues (name, location, is_active)
select 'Default Venue', 'TBD', true
where not exists (select 1 from public.venues);

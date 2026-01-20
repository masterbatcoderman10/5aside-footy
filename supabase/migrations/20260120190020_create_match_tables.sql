create table if not exists public.matches (
  id uuid primary key default uuid_generate_v4(),
  season_id uuid not null references public.seasons(id) on delete restrict,
  venue_id uuid not null references public.venues(id) on delete restrict,
  match_date date not null,
  match_time time not null,
  format varchar(20) not null,
  intensity_level integer check (intensity_level between 1 and 5),
  opposition_level integer check (opposition_level between 1 and 5),
  home_score integer check (home_score >= 0),
  away_score integer check (away_score >= 0),
  shareable_link varchar(255) unique,
  recorded_by_admin_id uuid not null references public.users(id) on delete restrict,
  deleted_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists matches_season_id_idx on public.matches (season_id);
create index if not exists matches_venue_id_idx on public.matches (venue_id);
create index if not exists matches_date_time_idx on public.matches (match_date, match_time);
create index if not exists matches_deleted_at_idx on public.matches (deleted_at);

create table if not exists public.match_attendance (
  id uuid primary key default uuid_generate_v4(),
  match_id uuid not null references public.matches(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete restrict,
  attended boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (match_id, player_id)
);

create index if not exists match_attendance_match_id_idx on public.match_attendance (match_id);
create index if not exists match_attendance_player_id_idx on public.match_attendance (player_id);
create index if not exists match_attendance_match_attended_idx
  on public.match_attendance (match_id, attended);

create table if not exists public.match_stats (
  id uuid primary key default uuid_generate_v4(),
  match_id uuid not null references public.matches(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete restrict,
  goals integer default 0 check (goals >= 0),
  assists integer default 0 check (assists >= 0),
  positions text[],
  recorded_by_admin_id uuid not null references public.users(id) on delete restrict,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (match_id, player_id)
);

create index if not exists match_stats_match_id_idx on public.match_stats (match_id);
create index if not exists match_stats_player_id_idx on public.match_stats (player_id);
create index if not exists match_stats_recorded_by_admin_id_idx
  on public.match_stats (recorded_by_admin_id);

create table if not exists public.goal_details (
  id uuid primary key default uuid_generate_v4(),
  match_stat_id uuid not null references public.match_stats(id) on delete cascade,
  player_id uuid not null references public.players(id) on delete restrict,
  match_id uuid not null references public.matches(id) on delete cascade,
  goal_number integer not null check (goal_number >= 1),
  foot_used varchar(20),
  description text,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (match_stat_id, goal_number)
);

create index if not exists goal_details_match_stat_id_idx on public.goal_details (match_stat_id);
create index if not exists goal_details_player_id_idx on public.goal_details (player_id);
create index if not exists goal_details_match_id_idx on public.goal_details (match_id);

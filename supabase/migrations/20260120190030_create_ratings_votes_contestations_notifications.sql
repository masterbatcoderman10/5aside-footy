create table if not exists public.player_ratings (
  id uuid primary key default uuid_generate_v4(),
  match_id uuid not null references public.matches(id) on delete cascade,
  rater_id uuid not null references public.players(id) on delete restrict,
  ratee_id uuid not null references public.players(id) on delete restrict,
  passing integer not null check (passing between 1 and 5),
  dribbling integer not null check (dribbling between 1 and 5),
  impact integer not null check (impact between 1 and 5),
  shooting integer not null check (shooting between 1 and 5),
  overall integer not null check (overall between 1 and 5),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (match_id, rater_id, ratee_id)
);

create index if not exists player_ratings_match_id_idx on public.player_ratings (match_id);
create index if not exists player_ratings_rater_id_idx on public.player_ratings (rater_id);
create index if not exists player_ratings_ratee_id_idx on public.player_ratings (ratee_id);

create table if not exists public.votes (
  id uuid primary key default uuid_generate_v4(),
  match_id uuid not null references public.matches(id) on delete cascade,
  voter_id uuid not null references public.players(id) on delete restrict,
  vote_type varchar(10) not null check (vote_type in ('MOTM', 'GOTM')),
  votee_id uuid not null references public.players(id) on delete restrict,
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique (match_id, voter_id, vote_type)
);

create index if not exists votes_match_id_idx on public.votes (match_id);
create index if not exists votes_voter_id_idx on public.votes (voter_id);
create index if not exists votes_votee_id_idx on public.votes (votee_id);
create index if not exists votes_vote_type_idx on public.votes (vote_type);

create table if not exists public.stat_contestations (
  id uuid primary key default uuid_generate_v4(),
  match_stat_id uuid not null references public.match_stats(id) on delete restrict,
  match_id uuid not null references public.matches(id) on delete restrict,
  player_id uuid not null references public.players(id) on delete restrict,
  contested_field varchar(50) not null,
  current_value text not null,
  proposed_value text not null,
  reason text,
  status varchar(20) not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists stat_contestations_match_stat_id_idx on public.stat_contestations (match_stat_id);
create index if not exists stat_contestations_match_id_idx on public.stat_contestations (match_id);
create index if not exists stat_contestations_player_id_idx on public.stat_contestations (player_id);
create index if not exists stat_contestations_status_idx on public.stat_contestations (status);

create table if not exists public.contestation_resolutions (
  id uuid primary key default uuid_generate_v4(),
  contestation_id uuid not null unique references public.stat_contestations(id) on delete cascade,
  resolved_by_admin_id uuid not null references public.users(id) on delete restrict,
  action varchar(20) not null check (action in ('approved', 'rejected')),
  admin_notes text,
  resolved_at timestamptz default now(),
  created_at timestamptz default now()
);

create index if not exists contestation_resolutions_resolved_by_admin_id_idx
  on public.contestation_resolutions (resolved_by_admin_id);

create table if not exists public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.users(id) on delete cascade,
  type varchar(50) not null,
  title varchar(255) not null,
  message text not null,
  match_id uuid references public.matches(id) on delete set null,
  is_read boolean default false,
  read_at timestamptz,
  created_at timestamptz default now()
);

create index if not exists notifications_user_id_idx on public.notifications (user_id);
create index if not exists notifications_is_read_idx on public.notifications (is_read);
create index if not exists notifications_match_id_idx on public.notifications (match_id);
create index if not exists notifications_type_idx on public.notifications (type);
create index if not exists notifications_created_at_idx on public.notifications (created_at);
create index if not exists notifications_user_read_idx on public.notifications (user_id, is_read);

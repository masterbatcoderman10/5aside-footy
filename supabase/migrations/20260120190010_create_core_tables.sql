create table if not exists public.players (
  id uuid primary key default uuid_generate_v4(),
  name varchar(255) not null,
  nickname varchar(100),
  jersey_number integer unique,
  preferred_footing varchar(10),
  profile_picture text,
  is_archived boolean default false,
  archived_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists players_is_archived_idx on public.players (is_archived);
create index if not exists players_name_idx on public.players (name);

create table if not exists public.users (
  id uuid primary key default uuid_generate_v4(),
  phone_number varchar(20) unique,
  phone_verified boolean default false,
  role varchar(20) not null default 'player',
  player_id uuid unique references public.players(id) on delete set null,
  onboarding_completed boolean default false,
  last_login_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists users_role_idx on public.users (role);

create table if not exists public.seasons (
  id uuid primary key default uuid_generate_v4(),
  name varchar(255) not null,
  start_date date not null,
  end_date date,
  is_active boolean default true,
  ended_at timestamptz,
  ended_by_admin_id uuid references public.users(id),
  confirmed_by_admin_id uuid references public.users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists seasons_is_active_idx on public.seasons (is_active);
create index if not exists seasons_start_end_idx on public.seasons (start_date, end_date);

create table if not exists public.venues (
  id uuid primary key default uuid_generate_v4(),
  name varchar(255) not null,
  location text,
  is_active boolean default true,
  deactivated_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists venues_is_active_idx on public.venues (is_active);
create index if not exists venues_name_idx on public.venues (name);

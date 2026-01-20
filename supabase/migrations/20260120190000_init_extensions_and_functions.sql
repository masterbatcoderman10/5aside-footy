create extension if not exists "uuid-ossp";

create or replace function public.update_updated_at_column()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.check_active_season_limit()
returns trigger
language plpgsql
as $$
begin
  if new.is_active then
    if exists (
      select 1
      from public.seasons s
      where s.is_active and s.id <> new.id
    ) then
      raise exception 'Only one active season allowed';
    end if;
  end if;

  return new;
end;
$$;

-- Add link field to notifications for deep linking
alter table public.notifications
  add column link text;

-- Add index for link field (for queries filtering by link)
create index if not exists notifications_link_idx on public.notifications (link);

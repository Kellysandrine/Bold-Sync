-- BoldSync client reviews. Does not modify portfolios, contact inquiries, or authentication.
begin;
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  reviewer text not null check (length(btrim(reviewer)) between 1 and 160),
  role text not null default '',
  company text not null default '',
  quote text not null check (length(btrim(quote)) between 1 and 3000),
  is_published boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
alter table public.testimonials enable row level security;
revoke all on public.testimonials from anon, authenticated;
grant select on public.testimonials to anon;
grant select, insert, update, delete on public.testimonials to authenticated;
drop policy if exists boldsync_public_published_testimonials on public.testimonials;
create policy boldsync_public_published_testimonials
  on public.testimonials for select to anon using (is_published);
drop policy if exists boldsync_staff_manage_testimonials on public.testimonials;
-- Like the existing BoldSync admin, authenticated accounts are staff-only.
create policy boldsync_staff_manage_testimonials
  on public.testimonials for all to authenticated using (true) with check (true);
commit;

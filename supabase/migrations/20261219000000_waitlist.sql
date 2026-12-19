-- Skilluble waitlist. Written only by the server (service role); no public access.
create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null unique,
  child_year text check (child_year in ('Year 7','Year 8','Year 9','Year 10','Year 11')),
  school text,
  consent boolean not null default false,
  source text not null default 'landing',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  unsubscribed_at timestamptz
);

alter table public.waitlist enable row level security;
-- No policies: anon and authenticated roles cannot read or write. The API route uses the service role.

create index if not exists waitlist_created_at_idx on public.waitlist (created_at desc);

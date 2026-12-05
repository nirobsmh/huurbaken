-- Leads from the offer form, and the people allowed to see them.
--
-- Who can do what:
--   * The website's server adds leads with the secret key, which bypasses row level security.
--     There is no insert policy, so the public (anon) key can never add or read leads.
--   * Signed-in users listed in public.admins can read leads and change their status. Nothing else.

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  locale text not null check (locale in ('nl', 'en')),

  -- Step 1: the property
  type text not null check (type in ('apartment', 'house', 'building', 'portfolio')),
  units integer check (units between 1 and 9999),
  location text not null check (char_length(location) between 3 and 120),
  occupancy text not null check (occupancy in ('full', 'partial', 'vacant')),

  -- Step 2: plans
  timeline text not null check (timeline in ('asap', '3months', '6months', 'exploring')),
  rent integer check (rent between 1 and 10000000),
  message text check (char_length(message) <= 2000),

  -- Step 3: contact details
  name text not null check (char_length(name) between 2 and 100),
  email text not null check (char_length(email) <= 254),
  phone text not null check (char_length(phone) <= 24),
  -- The form can't be sent without the consent checkbox; this records when it was given.
  consent_at timestamptz not null default now(),

  -- Follow-up, changed by the team on /admin
  status text not null default 'new' check (status in ('new', 'contacted', 'offer_sent', 'closed'))
);

comment on table public.leads is 'Owners who asked for an offer through the website form.';

create index leads_created_at_idx on public.leads (created_at desc);

-- Admins: Supabase Auth users who may open /admin. Add one with:
--   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

comment on table public.admins is 'Users allowed to see and update leads on /admin.';

-- security definer, so policies can check the admins table without the caller needing access to it.
create function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;

revoke execute on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- Row level security: deny everything, then allow only what's listed below.
alter table public.leads enable row level security;
alter table public.admins enable row level security;

create policy "Admins can read leads"
  on public.leads for select
  to authenticated
  using ((select public.is_admin()));

create policy "Admins can update leads"
  on public.leads for update
  to authenticated
  using ((select public.is_admin()))
  with check ((select public.is_admin()));

create policy "Admins can see their own admin row"
  on public.admins for select
  to authenticated
  using (user_id = (select auth.uid()));

-- Column privileges on top of the policies: the public key gets nothing, and admins may only
-- change the status, never the owner's details.
revoke all on public.leads from anon, authenticated;
grant select on public.leads to authenticated;
grant update (status) on public.leads to authenticated;

revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;

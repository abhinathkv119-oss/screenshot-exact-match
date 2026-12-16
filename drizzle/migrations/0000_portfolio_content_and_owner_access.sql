create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read their own roles" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create or replace function public.owner_exists()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where role = 'admin')
$$;
revoke execute on function public.owner_exists() from public, anon;
grant execute on function public.owner_exists() to authenticated, service_role;

create or replace function public.claim_owner()
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  perform pg_advisory_xact_lock(hashtext('portfolio_claim_owner'));
  if exists (select 1 from public.user_roles where role = 'admin') then
    return false;
  end if;
  insert into public.user_roles (user_id, role) values (auth.uid(), 'admin');
  return true;
end;
$$;
revoke execute on function public.claim_owner() from public, anon;
grant execute on function public.claim_owner() to authenticated;

-- Contact messages
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 100),
  email text not null check (char_length(email) between 5 and 255),
  phone text check (phone is null or char_length(phone) <= 30),
  subject text not null check (char_length(subject) between 3 and 150),
  message text not null check (char_length(message) between 10 and 3000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index contact_messages_created_at_idx on public.contact_messages (created_at desc);
grant insert on public.contact_messages to anon, authenticated;
grant select, update, delete on public.contact_messages to authenticated;
grant all on public.contact_messages to service_role;
alter table public.contact_messages enable row level security;
create policy "Anyone can send a contact message" on public.contact_messages
  for insert to anon, authenticated with check (is_read = false);
create policy "Owner can read contact messages" on public.contact_messages
  for select to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can update contact messages" on public.contact_messages
  for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can delete contact messages" on public.contact_messages
  for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

-- Site details (single row)
create table public.site_profile (
  id boolean primary key default true check (id),
  email text,
  phone text,
  linkedin_url text,
  instagram_url text,
  facebook_url text,
  github_url text,
  other_links jsonb not null default '[]'::jsonb,
  photo_path text,
  resume_path text,
  resume_file_name text,
  updated_at timestamptz not null default now()
);
grant select on public.site_profile to anon, authenticated;
grant update on public.site_profile to authenticated;
grant all on public.site_profile to service_role;
alter table public.site_profile enable row level security;
create policy "Anyone can view site details" on public.site_profile
  for select to anon, authenticated using (true);
create policy "Owner can update site details" on public.site_profile
  for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
insert into public.site_profile (id) values (true);

-- Certificates
create table public.certificates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  issuer text not null,
  issue_date date,
  credential_url text,
  file_path text,
  file_name text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index certificates_sort_idx on public.certificates (sort_order, created_at);
grant select on public.certificates to anon, authenticated;
grant insert, update, delete on public.certificates to authenticated;
grant all on public.certificates to service_role;
alter table public.certificates enable row level security;
create policy "Anyone can view certificates" on public.certificates
  for select to anon, authenticated using (true);
create policy "Owner can add certificates" on public.certificates
  for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can update certificates" on public.certificates
  for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can delete certificates" on public.certificates
  for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));
insert into public.certificates (name, issuer, sort_order) values
  ('Google Ads Certification', 'Google', 1),
  ('HubSpot Certifications', 'HubSpot Academy', 2),
  ('HubSpot Inbound Marketing Certification', 'HubSpot Academy', 3),
  ('Semrush SEO Certification', 'Semrush Academy', 4),
  ('Google Analytics Certification', 'Google', 5);

-- Project files
create table public.project_assets (
  id uuid primary key default gen_random_uuid(),
  project_slug text not null,
  kind text not null check (kind in ('screenshot', 'pdf', 'link')),
  title text not null check (char_length(title) between 1 and 150),
  file_path text,
  url text,
  created_at timestamptz not null default now(),
  check ((kind = 'link' and url is not null) or (kind <> 'link' and file_path is not null))
);
create index project_assets_project_idx on public.project_assets (project_slug, created_at);
grant select on public.project_assets to anon, authenticated;
grant insert, update, delete on public.project_assets to authenticated;
grant all on public.project_assets to service_role;
alter table public.project_assets enable row level security;
create policy "Anyone can view project files" on public.project_assets
  for select to anon, authenticated using (true);
create policy "Owner can add project files" on public.project_assets
  for insert to authenticated with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can update project files" on public.project_assets
  for update to authenticated using ((select public.has_role((select auth.uid()), 'admin')))
  with check ((select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can delete project files" on public.project_assets
  for delete to authenticated using ((select public.has_role((select auth.uid()), 'admin')));

-- File storage: only the owner manages files in the portfolio bucket
create policy "Owner can view portfolio files" on storage.objects
  for select to authenticated using (bucket_id = 'portfolio' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can upload portfolio files" on storage.objects
  for insert to authenticated with check (bucket_id = 'portfolio' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can replace portfolio files" on storage.objects
  for update to authenticated using (bucket_id = 'portfolio' and (select public.has_role((select auth.uid()), 'admin')))
  with check (bucket_id = 'portfolio' and (select public.has_role((select auth.uid()), 'admin')));
create policy "Owner can delete portfolio files" on storage.objects
  for delete to authenticated using (bucket_id = 'portfolio' and (select public.has_role((select auth.uid()), 'admin')));
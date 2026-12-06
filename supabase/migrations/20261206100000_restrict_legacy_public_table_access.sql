-- Restrict legacy lead/audit and content tables to server-side access only.
-- Application code accesses leads/audits through getSupabaseAdmin(); no browser-side
-- table access was found for these five tables during the dependency review.
-- Apply only after reviewing the deployment plan and testing the application.

begin;

alter table public.app_settings enable row level security;
alter table public.blog_posts enable row level security;
alter table public.social_posts enable row level security;
alter table public.leads enable row level security;
alter table public.audits enable row level security;

drop policy if exists "Public can read app_settings" on public.app_settings;
drop policy if exists "Public can update app_settings" on public.app_settings;
drop policy if exists "Public can insert blog_posts" on public.blog_posts;
drop policy if exists "Public can read blog_posts" on public.blog_posts;
drop policy if exists "Public can update blog_posts" on public.blog_posts;
drop policy if exists "Allow all social post operations" on public.social_posts;
drop policy if exists "Public can read lead previews" on public.leads;
drop policy if exists "Public can read audit previews" on public.audits;

revoke all privileges on table public.app_settings from public, anon, authenticated;
revoke all privileges on table public.blog_posts from public, anon, authenticated;
revoke all privileges on table public.social_posts from public, anon, authenticated;
revoke all privileges on table public.leads from public, anon, authenticated;
revoke all privileges on table public.audits from public, anon, authenticated;

commit;

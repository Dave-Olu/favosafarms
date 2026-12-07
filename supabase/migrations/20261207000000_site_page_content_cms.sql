-- Editable copy and hero media for public pages outside the existing About, products, FAQ and gallery managers.
create table if not exists public.site_page_content (
  slug text primary key check (
    slug in (
      'home',
      'products',
      'gallery',
      'contact',
      'services',
      'faq',
      'consultation',
      'knowledge-hub',
      'success-stories'
    )
  ),
  fields jsonb not null default '{}'::jsonb check (jsonb_typeof(fields) = 'object'),
  updated_at timestamptz not null default now()
);

drop trigger if exists site_page_content_set_updated_at on public.site_page_content;
create trigger site_page_content_set_updated_at
before update on public.site_page_content
for each row execute function public.set_updated_at();

alter table public.site_page_content enable row level security;

drop policy if exists "Site page content is public to read" on public.site_page_content;
create policy "Site page content is public to read"
on public.site_page_content for select to anon, authenticated
using (true);

drop policy if exists "Admins can manage site page content" on public.site_page_content;
create policy "Admins can manage site page content"
on public.site_page_content for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

grant select on public.site_page_content to anon, authenticated;
grant insert, update on public.site_page_content to authenticated;

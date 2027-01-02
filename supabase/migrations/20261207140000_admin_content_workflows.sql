alter table public.inquiries
  add column if not exists submission_type text not null default 'inquiry'
    check (submission_type in ('inquiry', 'feedback')),
  add column if not exists publication_consent boolean not null default false,
  add column if not exists is_published boolean not null default false;

drop policy if exists "Visitors can submit enquiries" on public.inquiries;
create policy "Visitors can submit enquiries"
on public.inquiries for insert to anon, authenticated
with check (
  status = 'new'
  and is_published = false
  and submission_type in ('inquiry', 'feedback')
);

drop policy if exists "Published feedback is public to read" on public.inquiries;
create policy "Published feedback is public to read"
on public.inquiries for select to anon
using (
  submission_type = 'feedback'
  and publication_consent = true
  and is_published = true
);

revoke select on public.inquiries from anon;
grant select (name, subject, message, created_at) on public.inquiries to anon;
grant update on public.inquiries to authenticated;

create table if not exists public.knowledge_articles (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category text not null check (char_length(category) between 2 and 80),
  title text not null check (char_length(title) between 3 and 180),
  excerpt text not null check (char_length(excerpt) between 3 and 500),
  body text not null check (char_length(body) between 5 and 20000),
  image text not null default '/Images/eggs-optimized.jpg',
  is_published boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists knowledge_articles_public_order_idx
  on public.knowledge_articles (is_published, display_order, created_at);

drop trigger if exists knowledge_articles_set_updated_at on public.knowledge_articles;
create trigger knowledge_articles_set_updated_at
before update on public.knowledge_articles
for each row execute function public.set_updated_at();

alter table public.knowledge_articles enable row level security;

drop policy if exists "Published knowledge articles are public to read" on public.knowledge_articles;
create policy "Published knowledge articles are public to read"
on public.knowledge_articles for select to anon, authenticated
using (is_published = true);

drop policy if exists "Admins can manage knowledge articles" on public.knowledge_articles;
create policy "Admins can manage knowledge articles"
on public.knowledge_articles for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

grant select on public.knowledge_articles to anon, authenticated;
grant insert, update, delete on public.knowledge_articles to authenticated;

insert into public.knowledge_articles (
  slug, category, title, excerpt, body, image, is_published, display_order
) values
  (
    'poultry-feed-and-growth',
    'Poultry',
    'Why Feed Quality Determines Your Profit',
    'Good feed = healthy birds + better returns',
    E'Feed is a central part of poultry management, but it works alongside housing, clean water, hygiene and careful observation. A consistent routine helps farmers notice changes early and make informed decisions.\n\nChoose feed appropriate for the birds'' stage of growth, store it in a cool, dry place and protect it from pests and moisture. Changes in feed should be managed thoughtfully rather than made abruptly.\n\nEvery farm is different. For guidance tailored to your flock and local conditions, speak with an experienced poultry adviser or book a consultation with our team.',
    '/Images/White-birds-optimized.jpg',
    true,
    0
  ),
  (
    'planning-a-catfish-farm',
    'Fish farming',
    '5 Steps to a Successful Catfish Farm',
    'A clear plan can help new fish farmers think through water, site, stocking, feed and the market before investing.',
    E'Start with the purpose and scale of the farm. Consider your site, reliable water access, pond design, operating costs and how you intend to sell the fish before buying stock.\n\nLearn about appropriate stocking and feeding practices from a qualified local adviser. Keep records of inputs, water conditions, fish health and growth so you can make decisions based on what is happening on your farm.\n\nA practical plan should include a route to market and a contingency for delays or unexpected costs. Our consultation service can help you review a proposed setup.',
    '/Images/catfish-pond-current.png',
    true,
    1
  ),
  (
    'safe-food-handling',
    'Food safety',
    'Antibiotics Withdrawal: Why It Matters',
    'Thoughtful handling, clean equipment and prompt storage all contribute to safer food at home and in food businesses.',
    E'Keep raw poultry, fish and eggs separate from ready-to-eat foods. Wash hands, utensils and work surfaces after handling raw ingredients to reduce the chance of cross-contamination.\n\nStore perishable products promptly and follow recognised local food-safety guidance for safe temperatures, preparation and cooking. When buying, ask how products have been handled and transported.\n\nRestaurants and caterers should use documented hygiene procedures and train staff on safe storage and preparation. If you are unsure about a specific food-safety practice, consult your local food-safety authority.',
    '/Images/eggs-optimized.jpg',
    true,
    2
  )
on conflict (slug) do nothing;

create or replace function public.move_gallery_item(p_item_id uuid, p_direction integer)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  target_section text;
  target_id uuid;
  target_order integer;
  neighbor_id uuid;
  neighbor_order integer;
begin
  if not (select public.is_admin()) then
    raise exception 'Administrator access is required.';
  end if;

  if p_direction not in (-1, 1) then
    raise exception 'Direction must be -1 or 1.';
  end if;

  select section
  into target_section
  from public.gallery_items
  where id = p_item_id
  for update;

  if not found then
    raise exception 'Gallery item not found.';
  end if;

  perform 1
  from public.gallery_items
  where section = target_section
  for update;

  with ordered_items as (
    select id, row_number() over (order by display_order, created_at desc)::integer - 1 as next_order
    from public.gallery_items
    where section = target_section
  )
  update public.gallery_items as gallery
  set display_order = ordered_items.next_order
  from ordered_items
  where gallery.id = ordered_items.id;

  select display_order
  into target_order
  from public.gallery_items
  where id = p_item_id;

  if p_direction = -1 then
    select id, display_order
    into neighbor_id, neighbor_order
    from public.gallery_items
    where section = target_section
      and display_order < target_order
    order by display_order desc
    limit 1;
  else
    select id, display_order
    into neighbor_id, neighbor_order
    from public.gallery_items
    where section = target_section
      and display_order > target_order
    order by display_order
    limit 1;
  end if;

  if neighbor_id is null then
    return false;
  end if;

  update public.gallery_items
  set display_order = case
    when id = p_item_id then neighbor_order
    else target_order
  end
  where id in (p_item_id, neighbor_id);

  return true;
end;
$$;

revoke all on function public.move_gallery_item(uuid, integer) from public;
grant execute on function public.move_gallery_item(uuid, integer) to authenticated;

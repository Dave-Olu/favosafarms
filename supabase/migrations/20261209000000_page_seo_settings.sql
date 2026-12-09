create table if not exists public.page_seo (
  page_key text primary key check (
    page_key in (
      'home',
      'about',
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
  route_path text not null unique,
  slug text not null unique check (
    slug = '' or (
      slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'
      and char_length(slug) between 2 and 80
    )
  ),
  seo_title text not null,
  meta_description text not null,
  og_title text not null,
  og_description text not null,
  updated_at timestamptz not null default now()
);

drop trigger if exists page_seo_set_updated_at on public.page_seo;
create trigger page_seo_set_updated_at
before update on public.page_seo
for each row execute function public.set_updated_at();

alter table public.page_seo enable row level security;

drop policy if exists "Page SEO is public to read" on public.page_seo;
create policy "Page SEO is public to read"
on public.page_seo for select to anon, authenticated
using (true);

drop policy if exists "Admins can manage page SEO" on public.page_seo;
create policy "Admins can manage page SEO"
on public.page_seo for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

grant select on public.page_seo to anon, authenticated;
grant insert, update on public.page_seo to authenticated;

insert into public.page_seo (
  page_key, route_path, slug, seo_title, meta_description, og_title, og_description
) values
  ('home', '/', '', 'Favosa Farms | Healthy Protein, Ethically Farmed', 'Shop healthy poultry, fresh fish and trusted farm services from Favosa Farms in Yenagoa, Bayelsa State.', 'Favosa Farms | Healthy Protein, Ethically Farmed', 'Healthy poultry, fresh fish and trusted farm services in Yenagoa, Bayelsa State.'),
  ('about', '/about', 'about', 'About Favosa Farms | Our Story and Mission', 'Learn about Favosa Farms, our commitment to healthy food, ethical farming practices, farmer education and our founder Favour Osagie.', 'About Favosa Farms', 'Discover the story, mission and values behind Favosa Farms.'),
  ('products', '/products', 'products', 'Nourishing Lives, Naturally | Favosa Farms', 'Explore Favosa Farms broiler chicken, turkey, catfish, layer chickens, fresh eggs, dogs, pigs and quail. Contact us to confirm availability.', 'Nourishing Lives, Naturally', 'Farm products raised with care and a commitment to quality, responsible farming and healthy living.'),
  ('gallery', '/gallery', 'gallery', 'Farm Gallery | Favosa Farms', 'See photos and videos from daily life and work at Favosa Farms.', 'Life at Favosa Farms', 'A closer look at our farm, people, animals and products.'),
  ('contact', '/contact', 'contact', 'Contact Favosa Farms', 'Contact Favosa Farms about products, deliveries, pet care or farm services in Yenagoa, Bayelsa State.', 'Contact Favosa Farms', 'Get in touch with Favosa Farms about products, deliveries and farm services.'),
  ('services', '/services', 'services', 'Farm Services | Favosa Farms', 'Farm setup, poultry and fish consultancy, training and farm audits from Favosa Farms.', 'Farm Services from Favosa Farms', 'Get practical farm setup, consultancy, training and audit support.'),
  ('faq', '/faq', 'faq', 'Frequently Asked Questions | Favosa Farms', 'Find answers about Favosa Farms products, orders, delivery, farm visits and agricultural services.', 'Favosa Farms FAQs', 'Find helpful answers about our products, orders, visits and services.'),
  ('consultation', '/book-consultation', 'book-consultation', 'Book a Farm Consultation | Favosa Farms', 'Talk with Favosa Farms about poultry, fish farming, farm setup, training or farm audits.', 'Book a Farm Consultation', 'Get practical guidance for your farm plans from the Favosa Farms team.'),
  ('knowledge-hub', '/knowledge-hub', 'knowledge-hub', 'Knowledge Hub | Favosa Farms', 'Practical reading on poultry, fish farming and food safety from Favosa Farms.', 'Favosa Farms Knowledge Hub', 'Explore practical ideas for farmers, food businesses and families.'),
  ('success-stories', '/success-stories', 'success-stories', 'Success Stories | Favosa Farms', 'Feedback from households and farmers who have worked with Favosa Farms.', 'Favosa Farms Success Stories', 'Read feedback from households and farmers in our community.')
on conflict (page_key) do nothing;

alter table public.products
  add column if not exists seo_title text not null default '',
  add column if not exists meta_description text not null default '',
  add column if not exists og_title text not null default '',
  add column if not exists og_description text not null default '';

alter table public.knowledge_articles
  add column if not exists seo_title text not null default '',
  add column if not exists meta_description text not null default '',
  add column if not exists og_title text not null default '',
  add column if not exists og_description text not null default '';

update public.products
set name = 'Broiler Chicken',
    summary = 'Our broilers are raised for quality meat production, with emphasis on proper nutrition, good husbandry, and responsible, drug-free farming practices. We provide fresh, wholesome chicken for households, retailers, and food businesses.',
    description = 'Our broilers are raised for quality meat production, with emphasis on proper nutrition, good husbandry, and responsible, drug-free farming practices. We provide fresh, wholesome chicken for households, retailers, and food businesses.',
    is_coming_soon = false,
    availability = 'Availability varies. Kindly contact us to confirm availability and place your order.'
where slug = 'broilers';

update public.products
set summary = 'Our turkeys are carefully raised to provide quality, flavourful, and nutritious poultry meat. Suitable for family consumption, celebrations, and commercial food businesses, our turkeys are produced with attention to animal welfare and farm hygiene.',
    description = 'Our turkeys are carefully raised to provide quality, flavourful, and nutritious poultry meat. Suitable for family consumption, celebrations, and commercial food businesses, our turkeys are produced with attention to animal welfare and farm hygiene.',
    is_coming_soon = false,
    availability = 'Availability varies. Kindly contact us to confirm availability and place your order.'
where slug = 'turkey';

update public.products
set summary = 'We produce fresh, quality catfish through managed aquaculture practices. Our fish are raised with proper feeding, water management, and attention to growth and health, providing a reliable source of protein for homes, restaurants, and fish retailers.',
    description = 'We produce fresh, quality catfish through managed aquaculture practices. Our fish are raised with proper feeding, water management, and attention to growth and health, providing a reliable source of protein for homes, restaurants, and fish retailers.',
    is_coming_soon = false,
    availability = 'Availability varies. Kindly contact us to confirm availability and place your order.'
where slug = 'catfish';

update public.products
set name = 'Layer Chickens',
    summary = 'Our layer production focuses on healthy, productive birds managed under proper feeding, housing, and husbandry systems. We aim to maintain consistent egg production while prioritising bird welfare and farm efficiency.',
    description = 'Our layer production focuses on healthy, productive birds managed under proper feeding, housing, and husbandry systems. We aim to maintain consistent egg production while prioritising bird welfare and farm efficiency.',
    is_coming_soon = false,
    availability = 'Availability varies. Kindly contact us to confirm availability and place your order.'
where slug = 'layers';

update public.products
set summary = 'Fresh from our farm, our eggs provide a natural source of protein and essential nutrients for everyday meals. Carefully handled and collected, they are suitable for households, retailers, bakeries, and food service businesses.',
    description = 'Fresh from our farm, our eggs provide a natural source of protein and essential nutrients for everyday meals. Carefully handled and collected, they are suitable for households, retailers, bakeries, and food service businesses.',
    is_coming_soon = false,
    availability = 'Availability varies. Kindly contact us to confirm availability and place your order.'
where slug = 'eggs';

update public.products
set summary = 'Favosa Farms offers carefully raised dogs for companionship, security, and responsible breeding. Our kennel programme places emphasis on proper care, nutrition, health management, and the development of well-socialised dogs.',
    description = 'Favosa Farms offers carefully raised dogs for companionship, security, and responsible breeding. Our kennel programme places emphasis on proper care, nutrition, health management, and the development of well-socialised dogs.',
    is_coming_soon = false,
    availability = 'Availability varies. Kindly contact us to confirm availability and place your order.'
where slug = 'dogs';

update public.products
set name = 'Quail and Quail Eggs',
    summary = 'Our quail production offers an alternative source of nutritious poultry meat and eggs. Quail eggs are small but nutrient-dense, containing protein, vitamins, and minerals that contribute to a balanced diet.',
    description = E'Our quail production offers an alternative source of nutritious poultry meat and eggs. Quail eggs are small but nutrient-dense, containing protein, vitamins, and minerals that contribute to a balanced diet.\n\nNutritional value: Quail eggs contain protein and nutrients such as vitamin B12, iron, and riboflavin. They can support normal nutrition as part of a balanced diet.',
    is_coming_soon = false,
    availability = 'Availability varies. Kindly contact us to confirm availability and place your order.'
where slug = 'quail';

insert into public.products (
  slug, name, tagline, summary, description, image, availability,
  is_coming_soon, show_on_home, icon, display_order
) values (
  'pigs',
  'Pigs',
  'Healthy pigs raised with responsible livestock management.',
  'Our pig production focuses on healthy growth, proper feeding, and responsible livestock management. We supply quality pigs for meat production and support the development of sustainable pig farming.',
  'Our pig production focuses on healthy growth, proper feeding, and responsible livestock management. We supply quality pigs for meat production and support the development of sustainable pig farming.',
  '',
  'Availability varies. Kindly contact us to confirm availability and place your order.',
  false,
  false,
  'farm',
  7
)
on conflict (slug) do update
set name = excluded.name,
    summary = excluded.summary,
    description = excluded.description,
    availability = excluded.availability,
    is_coming_soon = false;

update public.site_page_content
set fields = fields || '{
  "hero_eyebrow": "Our Products",
  "hero_title": "Nourishing Lives, Naturally.",
  "hero_description": "From farm to table, every Favosa Farms product reflects our commitment to quality, responsible farming, and healthy living.",
  "products_intro": "Explore our range of carefully raised livestock, fresh produce, and farm products, all guided by our philosophy of doing things the right way.",
  "availability_note": "Product availability varies. Kindly contact us to confirm availability and place your order.",
  "products_standard_title": "Our Standard",
  "products_standard_description": "We believe quality food begins with responsible farming. Every product we offer reflects our commitment to integrity, care, and the people we nourish."
}'::jsonb
where slug = 'products';

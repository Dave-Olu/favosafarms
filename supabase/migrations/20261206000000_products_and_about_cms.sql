-- Products, About Page Content, and Seeded Gallery CMS Migration

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$' and char_length(slug) between 2 and 80),
  name text not null check (char_length(name) between 2 and 120),
  tagline text not null default '',
  summary text not null default '',
  description text not null default '',
  image text not null default '',
  availability text not null default 'Available to order; confirm current size and quantities with us.',
  is_coming_soon boolean not null default false,
  show_on_home boolean not null default true,
  icon text not null default 'farm' check (icon in ('chicken', 'fish', 'dog', 'turkey', 'egg', 'farm')),
  benefits jsonb not null default '[]'::jsonb,
  trust_highlights jsonb not null default '[]'::jsonb,
  why_choose jsonb not null default '[]'::jsonb,
  raising_process jsonb not null default '[]'::jsonb,
  gallery_images jsonb not null default '[]'::jsonb,
  order_options jsonb not null default '[]'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  customer_review jsonb,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_display_order_idx
  on public.products (display_order, created_at);

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
before update on public.products
for each row execute function public.set_updated_at();

alter table public.products enable row level security;

drop policy if exists "Products are public to read" on public.products;
create policy "Products are public to read"
on public.products for select to anon, authenticated
using (true);

drop policy if exists "Admins can manage products" on public.products;
create policy "Admins can manage products"
on public.products for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

grant select on public.products to anon, authenticated;
grant insert, update, delete on public.products to authenticated;

-- About page editable content (singleton row id = true)
create table if not exists public.about_content (
  id boolean primary key default true check (id),
  hero_image text not null,
  hero_title text not null,
  hero_subtitle text not null,
  hero_description text not null,
  hero_cta_label text not null,
  story_label text not null,
  story_title text not null,
  story_paragraphs jsonb not null default '[]'::jsonb,
  story_images jsonb not null default '[]'::jsonb,
  mission_label text not null,
  mission_title text not null,
  mission_points jsonb not null default '[]'::jsonb,
  values_label text not null,
  values_items jsonb not null default '[]'::jsonb,
  vision_label text not null,
  vision_title text not null,
  vision_image text not null,
  vision_image_alt text not null,
  founder_label text not null,
  founder_name text not null,
  founder_paragraphs jsonb not null default '[]'::jsonb,
  founder_image text not null,
  founder_image_alt text not null,
  impact_label text not null,
  farm_title text not null,
  farm_cta_label text not null,
  farm_cta_href text not null,
  farm_photos jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists about_content_set_updated_at on public.about_content;
create trigger about_content_set_updated_at
before update on public.about_content
for each row execute function public.set_updated_at();

alter table public.about_content enable row level security;

drop policy if exists "About content is public to read" on public.about_content;
create policy "About content is public to read"
on public.about_content for select to anon, authenticated
using (true);

drop policy if exists "Admins can manage about content" on public.about_content;
create policy "Admins can manage about content"
on public.about_content for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

grant select on public.about_content to anon, authenticated;
grant insert, update on public.about_content to authenticated;

-- Add section column to gallery_items so existing farm photos can also be managed and removed
alter table public.gallery_items
  add column if not exists section text not null default 'recent';

-- Seed default About page content
insert into public.about_content (
  id,
  hero_image,
  hero_title,
  hero_subtitle,
  hero_description,
  hero_cta_label,
  story_label,
  story_title,
  story_paragraphs,
  story_images,
  mission_label,
  mission_title,
  mission_points,
  values_label,
  values_items,
  vision_label,
  vision_title,
  vision_image,
  vision_image_alt,
  founder_label,
  founder_name,
  founder_paragraphs,
  founder_image,
  founder_image_alt,
  impact_label,
  farm_title,
  farm_cta_label,
  farm_cta_href,
  farm_photos
) values (
  true,
  '/Images/hero-farm-aerial-no-text.png',
  'About Favosa Farms',
  E'Our story. Our mission.\nOur commitment to healthy living.',
  'Favosa Farms was born out of a passion for producing healthy protein, building knowledge and raising a new generation of responsible farmers.',
  'Our story',
  'Our story',
  'From a passion to a purpose',
  '[
    "Our journey started with a simple belief - families deserve access to healthy, safe and responsibly produced protein.",
    "After years of experience in agriculture, and seeing the gaps in our food system, we made a decision to raise the standard.",
    "Today, Favosa Farms is more than a farm. It is a movement for healthier food, empowered farmers and a stronger future."
  ]'::jsonb,
  '[
    {"src": "/Images/story-broiler-man.png", "alt": "Favosa Farms team member holding a healthy broiler in the poultry house"},
    {"src": "/Images/story-fish-ponds.png", "alt": "Catfish production ponds at the farm"},
    {"src": "/Images/story-man-with-dog.png", "alt": "Favosa Farms team member caring for a trained dog"}
  ]'::jsonb,
  'Our mission',
  'To produce healthy protein and empower people through agriculture.',
  '[
    "We are committed to ethical farming practices.",
    "We prioritize animal health and welfare.",
    "We promote education, training and innovation.",
    "We build long-term relationships based on trust."
  ]'::jsonb,
  'Our values',
  '[
    {"icon": "shield", "title": "Integrity", "description": "We do what is right, always."},
    {"icon": "rosette", "title": "Quality", "description": "We never compromise on quality."},
    {"icon": "graduation", "title": "Education", "description": "We teach, learn and empower."},
    {"icon": "leaf", "title": "Sustainability", "description": "We care for our land, animals and future."}
  ]'::jsonb,
  'Our vision',
  'A future where every family has access to healthy protein and every farmer thrives.',
  '/Images/vision-farm-sign.png',
  'Favosa Farms entrance signboard set amidst lush green trees',
  'Meet the founder',
  'King Enienimfon Etuk',
  '[
    "A farmer, educator and animal lover with a deep passion for agriculture and rural development.",
    "He believes that the transformation of our food system begins with healthy practices, continuous learning and a heart for impact.",
    "Through Favosa Farms, he is committed to raising healthy animals, empowering farmers and building a legacy of excellence."
  ]'::jsonb,
  '/Images/founder-portrait.png',
  'King Enienimfon Etuk, Founder of Favosa Farms',
  'Our impact so far',
  'Our Farm',
  'View more photos & videos',
  '/gallery',
  '[
    {"src": "/Images/gallery-broiler-house.png", "alt": "Modern ventilated broiler poultry house with clean automated feeding line"},
    {"src": "/Images/gallery-ponds-aerial.png", "alt": "Aerial layout of freshwater catfish production ponds"},
    {"src": "/Images/09-gallery-dogs-kennel.png", "alt": "Healthy Rottweilers in well-ventilated farm kennel section"},
    {"src": "/Images/chicks.png", "alt": "Vibrant day-old broiler chicks under brooding warmth"},
    {"src": "/Images/hero-farm-aerial-no-text.png", "alt": "Panoramic aerial perspective of Favosa Farms facilities and vegetation"}
  ]'::jsonb
) on conflict (id) do nothing;

-- Seed existing products
insert into public.products (
  slug, name, tagline, summary, description, image, availability,
  is_coming_soon, show_on_home, icon, benefits, trust_highlights,
  why_choose, raising_process, gallery_images, order_options, faqs,
  customer_review, display_order
) values
(
  'broilers',
  'Broilers',
  'Healthy birds. Ethical practices. Protein you can trust.',
  'Healthy birds raised with attentive care and balanced nutrition.',
  'At Favosa Farms, our broilers are raised with high-quality feed, proper management and zero compromise on bird health.',
  '/Images/broilers.png',
  'Available to order; confirm current size and quantities with us.',
  false,
  true,
  'chicken',
  '["Careful flock management", "Healthy growth", "Household and bulk enquiries"]'::jsonb,
  '["No harmful drugs", "Balanced nutrition", "Clean environment", "Proper management", "Healthy protein"]'::jsonb,
  '[
    {"title": "Healthy & Safe", "description": "We follow proper withdrawal periods and responsible drug use."},
    {"title": "Quality Feed", "description": "Balanced, nutrient-rich feed for healthy growth and better meat quality."},
    {"title": "Clean & Hygienic", "description": "Our houses are kept clean, ventilated and well-managed."},
    {"title": "Expert Care", "description": "Our birds are monitored daily by experienced farmers."},
    {"title": "Premium Quality", "description": "Better taste, better texture and better nutrition."},
    {"title": "Family Focused", "description": "We raise the kind of chicken we proudly feed our family."}
  ]'::jsonb,
  '[
    {"step": 1, "title": "Day Old Chicks", "description": "We start with healthy, high-quality day old chicks from trusted hatcheries.", "image": "/Images/chicks.png"},
    {"step": 2, "title": "Quality Feeding", "description": "Balanced feed and clean water to support strong growth and immunity.", "image": "/Images/feed-grain.png"},
    {"step": 3, "title": "Proper Management", "description": "Good housing, ventilation, temperature control and daily monitoring.", "image": "/Images/gallery-broiler-house.png"},
    {"step": 4, "title": "Healthy Growth", "description": "Birds grow naturally with no shortcuts or harmful substances.", "image": "/Images/broilers.png"},
    {"step": 5, "title": "Ready for You", "description": "Delivered fresh and clean, ready to provide the best protein for your family.", "image": "/Images/White-birds-optimized.jpg"}
  ]'::jsonb,
  '[
    {"src": "/Images/gallery-broiler-house.png", "alt": "Broiler house interior"},
    {"src": "/Images/White-birds-optimized.jpg", "alt": "Healthy white broilers"},
    {"src": "/Images/chicks.png", "alt": "Day old chicks"},
    {"src": "/Images/story-broiler-man.png", "alt": "Farmer with broilers"},
    {"src": "/Images/feed-grain.png", "alt": "Quality feed grain"},
    {"src": "/Images/broilers.png", "alt": "Healthy broilers ready for delivery"}
  ]'::jsonb,
  '["Live Birds (Wholesale & Retail)", "Processed Chicken (On Request)", "Bulk Orders & Deliveries Available"]'::jsonb,
  '[
    {"question": "What do you feed your broilers?", "answer": "We use high-quality balanced feed appropriate for each growth stage, stored properly and provided with clean water daily."},
    {"question": "Do you use antibiotics or growth boosters?", "answer": "We follow responsible practices with proper withdrawal periods. We do not use growth hormones or banned substances."},
    {"question": "How do I place an order?", "answer": "Contact us via WhatsApp or phone to confirm current availability, size and quantities before placing your order."},
    {"question": "Do you deliver?", "answer": "Yes, we deliver across Yenagoa and surrounding communities. Contact us to confirm your area and arrange delivery."}
  ]'::jsonb,
  null,
  0
),
(
  'catfish',
  'Catfish',
  'Fresh farmed catfish. Harvested to order.',
  'Fresh farmed fish for households, restaurants and food businesses.',
  'We raise catfish and can discuss harvest timing, quantity and preparation preferences with you. Contact us to check the current harvest schedule and delivery options.',
  '/Images/catfish.png',
  'Harvest and quantities vary; please enquire before ordering.',
  false,
  true,
  'fish',
  '["Freshly harvested to order", "Household and restaurant supply", "Discuss preparation preferences"]'::jsonb,
  '["Carefully monitored ponds", "Clean, well-managed water systems", "Healthy growth and quality control", "Reliable availability updates"]'::jsonb,
  '[
    {"title": "Farm Fresh", "description": "Harvested from our monitored ponds on order, so you get fish that are recent, clean and ready for market or home use."},
    {"title": "Healthy Growth", "description": "We manage feed, stocking and pond conditions to support steady, natural growth without unnecessary stress on the fish."},
    {"title": "Live or Processed", "description": "Available live or cleaned and dressed to your preference, making it easier to match your kitchen, restaurant or business needs."},
    {"title": "Restaurant Supply", "description": "We support restaurants, caterers and households with dependable supply arranged around your required volume and timing."},
    {"title": "Clean Water", "description": "Raised in clean, well-managed pond environments with regular attention to water quality and farm hygiene."},
    {"title": "Reliable Harvesting", "description": "We work around current pond conditions and harvest schedules to help you plan purchases with greater confidence."}
  ]'::jsonb,
  '[]'::jsonb,
  '[
    {"src": "/Images/catfish-farm-pond.png", "alt": "Catfish farm ponds"},
    {"src": "/Images/story-fish-ponds.png", "alt": "Aerial view of fish ponds"},
    {"src": "/Images/catfish.png", "alt": "Fresh catfish"},
    {"src": "/Images/hero-farm-aerial.png", "alt": "Aerial farm view with fish ponds"},
    {"src": "/Images/gallery-ponds-aerial.png", "alt": "Pond area from above"},
    {"src": "/Images/hero-farm-aerial-no-text.png", "alt": "Farm landscape with cultivation and ponds"}
  ]'::jsonb,
  '["Live Fish (Wholesale & Retail)", "Dressed/Processed (On Request)", "Bulk Orders Available"]'::jsonb,
  '[
    {"question": "Do you deliver fish live or processed?", "answer": "Both. Contact us to specify your preference and we will confirm availability."},
    {"question": "What is your minimum order quantity?", "answer": "We typically start from 5 kg. Contact us with your requirements."}
  ]'::jsonb,
  '{"quote": "The catfish we got from Favosa Farms was the freshest we''ve had — delivered alive and well-sized. Our restaurant has been ordering weekly ever since.", "name": "Mama Chibuzor", "context": "Restaurant owner, Yenagoa"}'::jsonb,
  1
),
(
  'dogs',
  'Dogs',
  'Thoughtfully raised dogs with expert care guidance.',
  'Thoughtfully raised dogs and practical pet-care guidance.',
  'Contact the farm to discuss availability and responsible care requirements. We can help you learn more about a dog''s needs before making a commitment.',
  '/Images/dog-sit-optimized.jpg',
  'Availability varies; enquire for current information.',
  false,
  true,
  'dog',
  '["Responsible placement enquiries", "Care guidance", "Talk through suitability"]'::jsonb,
  '["Thoughtful care", "Health-first approach", "Responsible placement", "Care guidance"]'::jsonb,
  '[
    {"title": "Thoughtful Care", "description": "Our dogs receive attentive care and proper nutrition."},
    {"title": "Care Guidance", "description": "Understand a dog''s needs and daily care before making a commitment."},
    {"title": "Health Comes First", "description": "We prioritise animal health and welfare in our care."},
    {"title": "Choose with Confidence", "description": "Discuss breed options and suitability with our team before enquiring."},
    {"title": "Responsible Placement", "description": "We encourage a considered match between each dog and its future home."},
    {"title": "Support Getting Started", "description": "Get practical guidance on preparing for your puppy and its care needs."}
  ]'::jsonb,
  '[]'::jsonb,
  '[
    {"src": "/Images/dog-sit-optimized.jpg", "alt": "Dog sitting"},
    {"src": "/Images/dog-rottweiler.png", "alt": "Rottweiler dog"},
    {"src": "/Images/09-gallery-dogs-kennel.png", "alt": "Dogs in kennel"},
    {"src": "/Images/story-man-with-dog.png", "alt": "Farmer with dog"},
    {"src": "/Images/dog-sit-optimized.jpg", "alt": "Close-up crop of the dogs sitting together", "crop": "left"},
    {"src": "/Images/dog-rottweiler.png", "alt": "Close-up crop of the Rottweiler puppy", "crop": "right"}
  ]'::jsonb,
  '[]'::jsonb,
  '[
    {"question": "What breeds do you have?", "answer": "Contact us to check current availability of breeds and age groups."},
    {"question": "Do you provide care guidance?", "answer": "Yes, we discuss the dog''s needs and care requirements before placement."}
  ]'::jsonb,
  null,
  2
),
(
  'turkey',
  'Turkey',
  'Farm-raised turkey for households and food businesses.',
  'Farm-raised turkey enquiries for households and food businesses.',
  'Contact Favosa Farms to ask about turkey availability, quantities and order arrangements. Our team can confirm current options before you place an order.',
  '/Images/turkey.png',
  'Please enquire to confirm current availability and order details.',
  false,
  false,
  'turkey',
  '["Availability confirmed on enquiry", "Household and bulk enquiries", "Discuss order arrangements"]'::jsonb,
  '["Farm-raised care", "Order-by-enquiry flow", "Flexible arrangements"]'::jsonb,
  '[
    {"title": "Raised With Care", "description": "Our team can discuss how our turkeys are raised and cared for."},
    {"title": "Confirm Availability", "description": "Availability and sizes can vary, so check with us before ordering."},
    {"title": "Household or Bulk", "description": "Tell us the quantity you need and we will discuss suitable options."},
    {"title": "For Special Occasions", "description": "Enquire about quantities for family gatherings, events or celebrations."},
    {"title": "Flexible Quantities", "description": "Discuss your requirements with us before confirming an order."},
    {"title": "Plan Delivery", "description": "Share your preferred date and location so we can confirm arrangements."}
  ]'::jsonb,
  '[]'::jsonb,
  '[{"src": "/Images/turkey.png", "alt": "Turkey raised at Favosa Farms"}]'::jsonb,
  '["Household and event quantities", "Bulk supply enquiries", "Confirm availability and delivery before ordering"]'::jsonb,
  '[
    {"question": "How do I order turkey?", "answer": "Message or call us to confirm current availability, sizes, quantities and delivery options before placing an order."},
    {"question": "Can I enquire for an event or business?", "answer": "Yes. Tell us the quantity and timing you have in mind, and we will confirm what we can provide."},
    {"question": "Is turkey always available?", "answer": "Availability can change. Please contact us before making plans so we can share the latest information."}
  ]'::jsonb,
  null,
  3
),
(
  'eggs',
  'Fresh Eggs',
  'Farm-fresh eggs. Clean, large and consistent.',
  'Farm-fresh eggs for home cooking and regular supply.',
  'Ask our team about egg availability, order quantities and delivery arrangements in your area. We will confirm current stock before your order is finalised.',
  '/Images/eggs-optimized.jpg',
  'Please confirm current stock and delivery options.',
  false,
  false,
  'egg',
  '["Fresh farm supply", "Crate and bulk enquiries", "Local delivery enquiries"]'::jsonb,
  '["Fresh daily collection", "Clean and graded eggs", "Reliable supply"]'::jsonb,
  '[
    {"title": "Farm Fresh", "description": "Collected regularly and handled with care before delivery."},
    {"title": "Clean & Graded", "description": "Clean, well-sized eggs for everyday meals and baking."},
    {"title": "Crate Orders", "description": "Order by the crate for your household or kitchen."},
    {"title": "Bulk Enquiries", "description": "Ask about larger quantities for your business or event."},
    {"title": "Regular Supply", "description": "Discuss a recurring order with our team, subject to availability."},
    {"title": "Delivery Planning", "description": "Share your location so we can confirm delivery options and timing."}
  ]'::jsonb,
  '[]'::jsonb,
  '[{"src": "/Images/eggs-optimized.jpg", "alt": "Fresh eggs from Favosa Farms"}]'::jsonb,
  '["Crates for household orders", "Bulk enquiries for businesses", "Confirm stock and delivery options with our team"]'::jsonb,
  '[
    {"question": "How are eggs sold?", "answer": "Eggs are sold by the crate (30 eggs). Contact us to discuss current pricing and bulk quantities."},
    {"question": "Can I arrange regular deliveries?", "answer": "Ask our team about setting up a recurring order. Frequency and quantities depend on availability."},
    {"question": "Do you deliver eggs?", "answer": "Contact us with your location so we can confirm delivery options and timing."}
  ]'::jsonb,
  '{"quote": "Their eggs are consistently clean, large and fresh. I''ve stopped buying from the market entirely. The 7-day doorstep delivery is a bonus I didn''t expect to love so much.", "name": "Ngozi P.", "context": "Home cook, Opolo"}'::jsonb,
  4
),
(
  'layers',
  'Layers',
  'Coming soon — register your interest today.',
  'A future product line currently in development.',
  'Layer production is a planned future product. Contact us if you would like to register interest; we will share updates when the service is available.',
  '',
  'Coming soon; not currently available to order.',
  true,
  false,
  'chicken',
  '["Planned future offering", "Register interest", "Availability updates"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  null,
  5
),
(
  'quail',
  'Quails',
  'Coming soon — register your interest today.',
  'A future product line currently in development.',
  'Quail products are planned for a future phase. Get in touch to register interest and receive an update when availability is confirmed.',
  '',
  'Coming soon; not currently available to order.',
  true,
  false,
  'egg',
  '["Planned future offering", "Register interest", "Availability updates"]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  '[]'::jsonb,
  null,
  6
)
on conflict (slug) do nothing;

-- Seed existing farm gallery images into gallery_items so admin can remove or manage them
insert into public.gallery_items (storage_path, media_type, alt_text, caption, section, display_order) values
  ('/Images/hero-farm-aerial.png', 'image', 'Aerial view of Favosa Farms', 'The Favosa Farms landscape', 'farm', 0),
  ('/Images/hero-farm-aerial-no-text.png', 'image', 'Aerial view of the farm', '', 'farm', 1),
  ('/Images/vision-farm-sign.png', 'image', 'Favosa Farms vision sign', 'Our vision', 'farm', 2),
  ('/Images/founder-portrait.png', 'image', 'Favosa Farms founder', 'Meet the founder', 'farm', 3),
  ('/Images/man-doing-household-tasks-optimized.jpg', 'image', 'Life at Favosa Farms', '', 'farm', 4),
  ('/Images/gallery-broiler-house.png', 'image', 'Broiler house at the farm', 'Broiler production', 'poultry', 5),
  ('/Images/story-broiler-man.png', 'image', 'Farmer caring for broilers', 'Daily poultry care', 'poultry', 6),
  ('/Images/broilers.png', 'image', 'Healthy broiler birds', 'Broilers', 'poultry', 7),
  ('/Images/chicks.png', 'image', 'Farm chicks', 'Day-old chicks', 'poultry', 8),
  ('/Images/feed-grain.png', 'image', 'Quality poultry feed grain', 'Quality feed', 'poultry', 9),
  ('/Images/White-birds-optimized.jpg', 'image', 'Healthy farm birds', 'Healthy birds', 'poultry', 10),
  ('/Images/catfish-farm-pond.png', 'image', 'Catfish production pond', 'Catfish ponds', 'catfish', 11),
  ('/Images/gallery-ponds-aerial.png', 'image', 'Aerial view of farm ponds', 'Pond overview', 'catfish', 12),
  ('/Images/story-fish-ponds.png', 'image', 'Fish ponds at Favosa Farms', 'Fish farming', 'catfish', 13),
  ('/Images/catfish.png', 'image', 'Fresh catfish', 'Fresh catfish', 'catfish', 14),
  ('/Images/eggs-optimized.jpg', 'image', 'Fresh Favosa Farms eggs', 'Fresh eggs', 'products', 15),
  ('/Images/turkey.png', 'image', 'Farm turkey', 'Turkey', 'products', 16),
  ('/Images/dog-sit-optimized.jpg', 'image', 'Favosa Farms dog', 'Dogs', 'dogs', 17),
  ('/Images/dog-rottweiler.png', 'image', 'Rottweiler dog', 'Dog breeding', 'dogs', 18),
  ('/Images/09-gallery-dogs-kennel.png', 'image', 'Dogs and kennel at the farm', 'Kennel', 'dogs', 19),
  ('/Images/story-man-with-dog.png', 'image', 'Farmer with a dog', 'Farm companions', 'dogs', 20)
on conflict (storage_path) do nothing;

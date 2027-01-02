update public.about_content
set farm_photos = jsonb_build_array(
  jsonb_build_object(
    'src', '/Images/farm-dogs-20270102.jpg',
    'alt', 'Two adult dogs with their puppies at Favosa Farms'
  ),
  jsonb_build_object(
    'src', '/Images/farm-broilers-20270102.png',
    'alt', 'Healthy broiler flock at Favosa Farms'
  ),
  jsonb_build_object(
    'src', '/Images/farm-dressed-chicken-20270102.png',
    'alt', 'Freshly dressed chickens prepared at the farm'
  ),
  jsonb_build_object(
    'src', '/Images/farm-quail-eggs-20270102.png',
    'alt', 'Quails and quail eggs at Favosa Farms'
  ),
  jsonb_build_object(
    'src', '/Images/farm-layers-eggs-20270102.png',
    'alt', 'Layer hens and eggs at Favosa Farms'
  )
)
where id = true;

update public.products
set image = '/Images/dogs-hero-20270102.png',
    gallery_images = jsonb_build_array(
      jsonb_build_object(
        'src', '/Images/dogs-family-portrait.jpeg',
        'alt', 'Two adult dogs with three puppies at Favosa Farms'
      ),
      jsonb_build_object(
        'src', '/Images/rottweiler-puppies.png',
        'alt', 'Rottweiler puppies at Favosa Farms'
      ),
      jsonb_build_object(
        'src', '/Images/boerboel-puppies.png',
        'alt', 'Boerboel puppies at Favosa Farms'
      )
    )
where slug = 'dogs';

update public.products
set raising_process = jsonb_build_array(
      jsonb_build_object(
        'step', 1,
        'title', 'Day Old Chicks',
        'description', 'We start with healthy, high-quality day old chicks from trusted hatcheries.',
        'image', '/Images/broilers-in-poultry-house.png'
      ),
      jsonb_build_object(
        'step', 2,
        'title', 'Quality Feeding',
        'description', 'Balanced feed and clean water to support strong growth and immunity.',
        'image', '/Images/feed-homepage.png'
      ),
      jsonb_build_object(
        'step', 3,
        'title', 'Proper Management',
        'description', 'Good housing, ventilation, temperature control and daily monitoring.',
        'image', '/Images/story-farmer-chicken.png'
      ),
      jsonb_build_object(
        'step', 4,
        'title', 'Healthy Growth',
        'description', 'Birds grow naturally with no shortcuts or harmful substances.',
        'image', '/Images/broilers.png'
      ),
      jsonb_build_object(
        'step', 5,
        'title', 'Ready for You',
        'description', 'Delivered fresh and clean, ready to provide the best protein for your family.',
        'image', '/Images/fresh-dressed-chickens.png'
      )
    ),
    gallery_images = jsonb_build_array(
      jsonb_build_object(
        'src', '/Images/broilers-in-poultry-house.png',
        'alt', 'Broiler flock inside a poultry house'
      ),
      jsonb_build_object(
        'src', '/Images/broilers.png',
        'alt', 'Healthy broilers at Favosa Farms'
      ),
      jsonb_build_object(
        'src', '/Images/feed-homepage.png',
        'alt', 'Poultry feed stored at the farm'
      ),
      jsonb_build_object(
        'src', '/Images/story-farmer-chicken.png',
        'alt', 'Farm worker caring for a broiler chicken'
      ),
      jsonb_build_object(
        'src', '/Images/fresh-dressed-chickens.png',
        'alt', 'Freshly dressed chickens prepared at the farm'
      ),
      jsonb_build_object(
        'src', '/Images/chicken-on-scale.png',
        'alt', 'Dressed chicken weighed for an order'
      )
    )
where slug = 'broilers';

delete from public.gallery_items
where section = 'poultry'
  and media_type = 'image';

insert into public.gallery_items (
  storage_path,
  media_type,
  alt_text,
  caption,
  section,
  display_order
) values
  ('/Images/broilers-in-poultry-house.png', 'image', 'Broiler chickens inside a poultry house', 'Our broiler flock', 'poultry', 5),
  ('/Images/story-farmer-chicken.png', 'image', 'Farm worker caring for a broiler chicken', 'Daily poultry care', 'poultry', 6),
  ('/Images/broilers.png', 'image', 'Healthy broiler birds', 'Broilers', 'poultry', 7),
  ('/Images/feed-homepage.png', 'image', 'Poultry feed stored at the farm', 'Quality poultry feed', 'poultry', 8),
  ('/Images/fresh-dressed-chickens.png', 'image', 'Freshly dressed chickens prepared at the farm', 'Fresh dressed poultry', 'poultry', 9),
  ('/Images/chicken-on-scale.png', 'image', 'Dressed chicken being weighed on a digital scale', 'Weighing dressed poultry', 'poultry', 10),
  ('/Images/chicken-on-scale-closeup.png', 'image', 'Chicken on a weighing scale', 'Poultry weighing', 'poultry', 22),
  ('/Images/chicken-breast-current.png', 'image', 'Fresh chicken breast prepared for customers', 'Chicken portions', 'poultry', 23),
  ('/Images/chicken-laps.png', 'image', 'Fresh chicken leg portions', 'Chicken portions', 'poultry', 26),
  ('/Images/gallery-chicken-with-peppers.png', 'image', 'Fresh whole chickens garnished with red peppers', 'Fresh whole chicken', 'poultry', 27),
  ('/Images/gallery-chicken-portions-peppers.png', 'image', 'Fresh chicken portions with red peppers', 'Fresh chicken portions', 'poultry', 30),
  ('/Images/gallery-whole-chickens.png', 'image', 'Whole fresh chickens arranged for preparation', 'Farm-fresh poultry', 'poultry', 31)
on conflict (storage_path) do update
set media_type = excluded.media_type,
    alt_text = excluded.alt_text,
    caption = excluded.caption,
    section = excluded.section,
    display_order = excluded.display_order;

update public.products
set image = '/Images/layers-eggs-trays.png',
    gallery_images = jsonb_build_array(
      jsonb_build_object(
        'src', '/Images/layers-eggs-trays.png',
        'alt', 'Rows of fresh eggs in layer trays'
      )
    )
where slug = 'layers';

update public.products
set image = '/Images/quails-with-eggs.png',
    gallery_images = jsonb_build_array(
      jsonb_build_object(
        'src', '/Images/quails-with-eggs.png',
        'alt', 'Quails beside a bowl of quail eggs'
      )
    )
where slug = 'quail';

insert into public.gallery_items (
  storage_path,
  media_type,
  alt_text,
  caption,
  section,
  display_order
) values
  (
    '/Images/gallery-chicken-with-peppers.png',
    'image',
    'Fresh whole chickens garnished with red peppers',
    'Fresh whole chicken',
    'poultry',
    30
  ),
  (
    '/Images/gallery-chicken-portions-peppers.png',
    'image',
    'Fresh chicken portions with red peppers',
    'Fresh chicken portions',
    'poultry',
    31
  ),
  (
    '/Images/gallery-whole-chickens.png',
    'image',
    'Whole fresh chickens arranged for preparation',
    'Farm-fresh poultry',
    'poultry',
    32
  )
on conflict (storage_path) do update
set media_type = excluded.media_type,
    alt_text = excluded.alt_text,
    caption = excluded.caption,
    section = excluded.section,
    display_order = excluded.display_order;

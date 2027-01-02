update public.products
set gallery_images = jsonb_build_array(
  jsonb_build_object(
    'src', '/Images/catfish-pond-current.png',
    'alt', 'Catfish swimming in a farm pond'
  ),
  jsonb_build_object(
    'src', '/Images/dried-fish-20270102.png',
    'alt', 'Dried catfish prepared at Favosa Farms'
  )
)
where slug = 'catfish';

insert into public.gallery_items (
  storage_path,
  media_type,
  alt_text,
  caption,
  section,
  display_order
) values (
  '/Images/dried-fish-20270102.png',
  'image',
  'Dried catfish prepared at Favosa Farms',
  'Dried Catfish',
  'products',
  32
)
on conflict (storage_path) do update
set media_type = excluded.media_type,
    alt_text = excluded.alt_text,
    caption = excluded.caption,
    section = excluded.section,
    display_order = excluded.display_order;

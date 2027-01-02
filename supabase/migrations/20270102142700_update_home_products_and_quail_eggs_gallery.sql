update public.products
set show_on_home = slug in ('broilers', 'dogs', 'catfish', 'turkey');

update public.products
set image = '/Images/quail-eggs-20270102.png',
    gallery_images = jsonb_build_array(
      jsonb_build_object(
        'src', '/Images/quail-eggs-20270102.png',
        'alt', 'Fresh quail eggs in a bowl at Favosa Farms'
      )
    )
where slug = 'quail-eggs';

delete from public.gallery_items
where media_type = 'image'
  and (
    storage_path ilike '%founder%'
    or alt_text ilike '%founder%'
    or caption ilike '%founder%'
  );

delete from public.gallery_items
where storage_path = '/Images/quail-eggs-top-view.png';

insert into public.gallery_items (
  storage_path,
  media_type,
  alt_text,
  caption,
  section,
  display_order
) values (
  '/Images/quail-eggs-20270102.png',
  'image',
  'Fresh quail eggs in a bowl at Favosa Farms',
  'Quail eggs',
  'products',
  28
)
on conflict (storage_path) do update
set media_type = excluded.media_type,
    alt_text = excluded.alt_text,
    caption = excluded.caption,
    section = excluded.section,
    display_order = excluded.display_order;

update public.products
set image = '/Images/catfish-pond-current.png',
    gallery_images = jsonb_build_array(
      jsonb_build_object(
        'src', '/Images/catfish-pond-current.png',
        'alt', 'Catfish swimming in a farm pond'
      )
    )
where slug = 'catfish';

update public.about_content as about
set story_images = (
      select coalesce(
        jsonb_agg(
          case
            when image->>'src' in (
              '/Images/catfish.png',
              '/Images/catfish-farm-pond.png',
              '/Images/story-fish-ponds.png',
              '/Images/gallery-ponds-aerial.png'
            ) then jsonb_set(
              jsonb_set(image, '{src}', to_jsonb('/Images/catfish-pond-current.png'::text)),
              '{alt}',
              to_jsonb('Catfish swimming in a farm pond'::text)
            )
            else image
          end
          order by ordinality
        ),
        '[]'::jsonb
      )
      from jsonb_array_elements(coalesce(about.story_images, '[]'::jsonb))
        with ordinality as story(image, ordinality)
    ),
    farm_photos = (
      select coalesce(
        jsonb_agg(
          case
            when image->>'src' in (
              '/Images/catfish.png',
              '/Images/catfish-farm-pond.png',
              '/Images/story-fish-ponds.png',
              '/Images/gallery-ponds-aerial.png'
            ) then jsonb_set(
              jsonb_set(image, '{src}', to_jsonb('/Images/catfish-pond-current.png'::text)),
              '{alt}',
              to_jsonb('Catfish swimming in a farm pond'::text)
            )
            else image
          end
          order by ordinality
        ),
        '[]'::jsonb
      )
      from jsonb_array_elements(coalesce(about.farm_photos, '[]'::jsonb))
        with ordinality as farm(image, ordinality)
    )
where id = true;

update public.knowledge_articles
set image = '/Images/catfish-pond-current.png'
where slug = 'planning-a-catfish-farm';

update public.site_page_content
set fields = jsonb_set(
  fields,
  '{article_2_image}',
  to_jsonb('/Images/catfish-pond-current.png'::text)
)
where fields->>'article_2_image' in (
  '/Images/catfish.png',
  '/Images/catfish-farm-pond.png',
  '/Images/story-fish-ponds.png',
  '/Images/gallery-ponds-aerial.png'
);

delete from public.gallery_items
where media_type = 'image'
  and (
    section = 'catfish'
    or storage_path in (
      '/Images/catfish.png',
      '/Images/catfish-farm-pond.png',
      '/Images/story-fish-ponds.png',
      '/Images/gallery-ponds-aerial.png',
      '/Images/catfish-pond-current.png'
    )
  );

insert into public.gallery_items (
  storage_path,
  media_type,
  alt_text,
  caption,
  section,
  display_order
) values (
  '/Images/catfish-pond-current.png',
  'image',
  'Catfish swimming in a farm pond',
  'Catfish pond',
  'catfish',
  11
)
on conflict (storage_path) do update
set media_type = excluded.media_type,
    alt_text = excluded.alt_text,
    caption = excluded.caption,
    section = excluded.section,
    display_order = excluded.display_order;

update public.products
set image = '/Images/dogs-family-portrait.png',
    gallery_images = jsonb_build_array(
      jsonb_build_object(
        'src', '/Images/dogs-family-portrait.png',
        'alt', 'Two adult dogs with three puppies at Favosa Farms'
      )
    )
where slug = 'dogs';

update public.about_content as about
set story_images = (
      select coalesce(
        jsonb_agg(
          case
            when image->>'src' in (
              '/Images/dog-sit-optimized.jpg',
              '/Images/dog-rottweiler.png',
              '/Images/09-gallery-dogs-kennel.png',
              '/Images/story-man-with-dog.png'
            ) then jsonb_set(
              jsonb_set(image, '{src}', to_jsonb('/Images/dogs-family-portrait.png'::text)),
              '{alt}',
              to_jsonb('Two adult dogs with three puppies at Favosa Farms'::text)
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
              '/Images/dog-sit-optimized.jpg',
              '/Images/dog-rottweiler.png',
              '/Images/09-gallery-dogs-kennel.png',
              '/Images/story-man-with-dog.png'
            ) then jsonb_set(
              jsonb_set(image, '{src}', to_jsonb('/Images/dogs-family-portrait.png'::text)),
              '{alt}',
              to_jsonb('Two adult dogs with three puppies at Favosa Farms'::text)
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

delete from public.gallery_items
where section = 'dogs'
  and media_type = 'image';

insert into public.gallery_items (
  storage_path,
  media_type,
  alt_text,
  caption,
  section,
  display_order
) values (
  '/Images/dogs-family-portrait.png',
  'image',
  'Two adult dogs with three puppies at Favosa Farms',
  'Dogs and puppies',
  'dogs',
  17
)
on conflict (storage_path) do update
set media_type = excluded.media_type,
    alt_text = excluded.alt_text,
    caption = excluded.caption,
    section = excluded.section,
    display_order = excluded.display_order;

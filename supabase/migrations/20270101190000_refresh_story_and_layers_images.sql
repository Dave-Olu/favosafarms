update public.about_content
set story_images = jsonb_set(
  story_images,
  '{0,src}',
  to_jsonb('/Images/story-team-current.png'::text)
)
where id = true
  and jsonb_typeof(story_images) = 'array'
  and jsonb_array_length(story_images) > 0
  and story_images #>> '{0,src}' = '/Images/story-team.png';

update public.products
set image = '/Images/layers-hens-eggs-20270101.png',
    gallery_images = jsonb_build_array(
      jsonb_build_object(
        'src', '/Images/layers-hens-eggs-20270101.png',
        'alt', 'Layer hens in a poultry house with eggs in trays'
      )
    )
where slug = 'layers';

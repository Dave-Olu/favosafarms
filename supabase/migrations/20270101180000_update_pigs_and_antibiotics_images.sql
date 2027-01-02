update public.products
set image = '/Images/pigs-current.png',
    gallery_images = jsonb_build_array(
      jsonb_build_object(
        'src', '/Images/pigs-current.png',
        'alt', 'Pigs raised at Favosa Farms'
      )
    )
where slug = 'pigs';

update public.knowledge_articles
set image = '/Images/antibiotics-withdrawal.png'
where slug = 'safe-food-handling';

update public.site_page_content
set fields = jsonb_set(
  fields,
  '{article_3_image}',
  to_jsonb('/Images/antibiotics-withdrawal.png'::text)
)
where slug = 'knowledge-hub';

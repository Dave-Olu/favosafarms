insert into public.site_page_content (slug, fields)
values (
  'home',
  jsonb_build_object(
    'services_eyebrow', 'Our Services',
    'service_1_title', 'Farm Setup',
    'service_1_description', 'End-to-end support in establishing and equipping poultry, fish, and integrated farms.',
    'service_2_title', 'Consultancy',
    'service_2_description', 'Professional farm management advice to improve productivity, profitability, and sustainability.',
    'service_3_title', 'Training',
    'service_3_description', 'Hands-on agricultural training for aspiring farmers, students, and farm professionals.',
    'service_4_title', 'Farm Audit',
    'service_4_description', 'Comprehensive farm assessment to identify operational gaps, reduce losses, and improve performance.'
  )
)
on conflict (slug) do update
set fields = public.site_page_content.fields || excluded.fields,
    updated_at = now();

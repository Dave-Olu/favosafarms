update public.about_metrics
set value = '50+'
where icon = 'graduation'
  and lower(trim(label)) = 'farmers trained';

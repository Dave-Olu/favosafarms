update public.products
set name = 'Layers',
    seo_title = case
      when seo_title = 'Layer Chickens | Favosa Farms' then 'Layers | Favosa Farms'
      else seo_title
    end,
    og_title = case
      when og_title = 'Layer Chickens from Favosa Farms' then 'Layers from Favosa Farms'
      else og_title
    end
where slug = 'layers';

update public.page_seo
set meta_description = 'Explore Favosa Farms broilers, turkey, catfish, layers, fresh eggs, dogs, pigs and quail. Contact us to confirm availability.'
where page_key = 'products';

insert into public.gallery_items (
  storage_path,
  media_type,
  alt_text,
  caption,
  section,
  display_order
) values
  ('/Images/farm-worker-fish-pond.png', 'image', 'Farm worker standing beside a fish pond', 'Our farm team', 'farm', 21),
  ('/Images/chicken-on-scale.png', 'image', 'Dressed chicken being weighed on a digital scale', 'Weighing dressed poultry', 'poultry', 22),
  ('/Images/fresh-dressed-chickens.png', 'image', 'Freshly dressed chickens prepared at the farm', 'Fresh dressed poultry', 'poultry', 23),
  ('/Images/chicken-portions.png', 'image', 'Fresh chicken portions arranged in a bowl', 'Prepared chicken portions', 'products', 24),
  ('/Images/dressed-chicken-basin.png', 'image', 'Dressed chickens prepared for customers', 'Farm-fresh chicken', 'products', 25),
  ('/Images/broilers-in-poultry-house.png', 'image', 'Broiler chickens inside a poultry house', 'Our broiler flock', 'poultry', 26),
  ('/Images/chicken-on-scale-closeup.png', 'image', 'Chicken on a weighing scale', 'Poultry weighing', 'poultry', 27),
  ('/Images/quail-eggs-top-view.png', 'image', 'A bowl filled with quail eggs viewed from above', 'Quail eggs', 'products', 28),
  ('/Images/quail-eggs-bowl.png', 'image', 'Quail eggs presented in a glass bowl', 'Fresh quail eggs', 'products', 29)
on conflict (storage_path) do nothing;

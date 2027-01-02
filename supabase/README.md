# Favosa Farms CMS setup

The admin CMS uses Supabase Auth and PostgreSQL. Do not expose a Supabase service-role key in the application.

1. Create a Supabase project and run every SQL file in `migrations` in timestamp order. The migrations create the core CMS and gallery, enable editing for products, About Us and site-page content, add blog management and customer feedback moderation, and set up editable SEO fields and page URLs.
2. Copy `.env.example` to `.env.local`. Set `NEXT_PUBLIC_SUPABASE_URL` to the project URL (for example, `https://your-project-ref.supabase.co`, without `/rest/v1`) and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the project's anon/publishable key from **Project Settings → API**. `.env.local` is ignored by Git; never put a service-role key in the app.
3. In Supabase Authentication, create the initial admin user with email and password. Disable public sign-ups after creating the account.
4. In the SQL editor, grant that user CMS access:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'admin@example.com'
   on conflict (user_id) do nothing;
   ```

5. Deploy the same two public environment variables to the hosting provider and visit `/admin/login`.
6. Use **SEO Settings** in the CMS dashboard to edit titles, descriptions, social sharing text, and URL slugs for public pages, products, and Knowledge Hub articles. Use **Manage gallery** to upload JPG, PNG, WebP, GIF, MP4 or WebM files (up to 100 MB each), adjust their order within each section, or remove existing farm gallery photos. Uploaded media is published on `/gallery`. Use the **Blog** tab to create, edit, publish, unpublish, or delete Knowledge Hub articles. Customer feedback is published on `/success-stories` only after a customer consents and an administrator approves it.

The database migrations seed the FAQs, business profile, About metrics, About page content, products, and farm gallery photos from the current site. The product offer inventory migration adds admin-managed stock quantities for the All Products overview; stock stays unset until an administrator enters it. Product detail visits are counted in aggregate, at most once per product per browser-tab session, to rank the Products page; no visitor identity is stored. Confirm the contact details and business claims in the admin before publishing them. Enquiry submissions are stored in Supabase and are visible only to an authenticated CMS administrator.

The `20270101010000_add_submitted_farm_gallery_photos.sql` migration adds the nine newly submitted farm photos to the public gallery. Copying the matching image files into `public/Images` makes them available to the site; run the migration to register them in Supabase and manage them in **Admin → Gallery**.

The `20270101111500_update_farmers_trained_metric.sql` migration updates the About page's **Farmers Trained** metric to `50+`.

The `20270101114000_refresh_founder_portrait_asset.sql` migration updates the About page to use the refreshed founder portrait asset.

The `20270101121600_replace_dog_images.sql` migration replaces the dog images in the product, About content, and public gallery with the submitted dogs-and-puppies photo.

The `20270101170000_replace_dog_product_hero_image.sql` migration updates the Dogs product image used on the homepage and Dogs hero section.

The `20270101180000_update_pigs_and_antibiotics_images.sql` migration updates the Pigs product image and the Knowledge Hub article image for antibiotic withdrawal.

The `20270101190000_refresh_story_and_layers_images.sql` migration switches the Our Story first image and Layers photo to fresh asset paths to avoid stale optimized-image caches.

The `20270101125300_replace_catfish_images.sql` migration replaces the catfish product, About content, Knowledge Hub article, and gallery images with the submitted catfish pond photo.

The `20270101135300_refresh_about_story_images.sql` migration updates the About page story gallery with the three latest submitted farm photos.

The `20270101150000_refresh_product_and_gallery_images.sql` migration updates the Layers and Quails product images and adds the submitted chicken photos to the public gallery.

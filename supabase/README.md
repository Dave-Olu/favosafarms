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

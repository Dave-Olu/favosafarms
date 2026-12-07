# Favosa Farms CMS setup

The admin CMS uses Supabase Auth and PostgreSQL. Do not expose a Supabase service-role key in the application.

1. Create a Supabase project and run every SQL file in `migrations` in timestamp order. The migrations create the core CMS and gallery, enable editing for products, About Us and site-page content, and add blog management, customer feedback moderation, and gallery sorting.
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from the project API settings.
3. In Supabase Authentication, create the initial admin user with email and password. Disable public sign-ups after creating the account.
4. In the SQL editor, grant that user CMS access:

   ```sql
   insert into public.admin_users (user_id)
   select id from auth.users where email = 'admin@example.com'
   on conflict (user_id) do nothing;
   ```

5. Deploy the same two public environment variables to the hosting provider and visit `/admin/login`.
6. Open **Manage gallery** from the CMS dashboard to upload JPG, PNG, WebP, GIF, MP4 or WebM files (up to 100 MB each), adjust their order within each section, or remove existing farm gallery photos. Uploaded media is published on `/gallery`. Use the **Blog** tab to create, edit, publish, unpublish, or delete Knowledge Hub articles. Customer feedback is published on `/success-stories` only after a customer consents and an administrator approves it.

The database migrations seed the FAQs, business profile, About metrics, About page content, products, and farm gallery photos from the current site. Confirm the contact details and business claims in the admin before publishing them. Enquiry submissions are stored in Supabase and are visible only to an authenticated CMS administrator.

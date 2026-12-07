import type { Metadata } from "next";
import Link from "next/link";
import { getGalleryItems } from "../../../lib/cms";
import { isSupabaseConfigured } from "../../../lib/supabase/env";
import { requireCmsAdmin } from "../auth";
import { signOutCms } from "../actions";
import BackNavButton from "../BackNavButton";
import GalleryManager from "./GalleryManager";

export const metadata: Metadata = {
  title: "Manage Gallery",
};

export const dynamic = "force-dynamic";

export default async function AdminGalleryPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="cms-setup">
        <div className="cms-setup-card">
          <p className="cms-eyebrow">Favosa Farms CMS</p>
          <h1>Connect your Supabase project</h1>
          <p>Add the Supabase project URL and anonymous key, then apply the database migrations.</p>
          <Link className="cms-public-link" href="/admin">Back to dashboard</Link>
        </div>
      </main>
    );
  }

  const { user } = await requireCmsAdmin();
  const { items, hasSectionColumn } = await getGalleryItems();

  return (
    <main className="cms-root">
      <div className="cms-shell">
        <header className="cms-header">
          <div>
            <div className="cms-header-top-row">
              <BackNavButton fallbackHref="/admin" label="Back to previous page" />
              <p className="cms-eyebrow">Favosa Farms CMS</p>
            </div>
            <h1>Manage gallery</h1>
            <p>Upload new photos/videos or remove existing images from the public farm gallery.</p>
          </div>
          <div className="cms-header-actions">
            <span className="cms-user-email">{user.email}</span>
            <Link className="cms-public-link" href="/gallery" target="_blank">
              View public gallery ↗
            </Link>
          </div>
        </header>

        <nav aria-label="CMS navigation" className="cms-nav-tabs">
          <Link className="cms-tab-item" href="/admin">
            ← Content Dashboard
          </Link>
          <Link className="cms-tab-item is-active" href="/admin/gallery">
            Farm Gallery ({items.length})
          </Link>
          <div className="cms-nav-tabs-spacer" />
          <form action={signOutCms} className="cms-tab-signout-form">
            <button className="cms-tab-signout-btn" type="submit">
              Sign out
            </button>
          </form>
        </nav>

        <GalleryManager hasSectionColumn={hasSectionColumn} items={items} />
      </div>
    </main>
  );
}

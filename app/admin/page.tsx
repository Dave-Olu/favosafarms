import Link from "next/link";
import {
  getAboutContent,
  getAboutMetrics,
  getAdminKnowledgeArticles,
  getAllSitePageContent,
  getBusinessSettings,
  getProductOfferInventory,
  getProducts,
  getPublicFaqs,
  getStaticSeoPages,
} from "../../lib/cms";
import { PRODUCT_OFFERS } from "../../lib/productOffers";
import { isSupabaseConfigured } from "../../lib/supabase/env";
import { requireCmsAdmin } from "./auth";
import BackNavButton from "./BackNavButton";
import CmsDashboard from "./CmsDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isSupabaseConfigured()) {
    return (
      <main className="cms-setup">
        <div className="cms-setup-card">
          <p className="cms-eyebrow">Favosa Farms CMS</p>
          <h1>Connect your Supabase project</h1>
          <p>
            Add your Supabase project URL and anonymous key to the deployment
            environment, then apply the database migration.
          </p>
          <ol>
            <li>Copy <code>.env.example</code> to <code>.env.local</code>.</li>
            <li>Set <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>.</li>
            <li>Follow the setup steps in <code>supabase/README.md</code>.</li>
          </ol>
          <p className="cms-setup-note">
            No service-role key belongs in this application.
          </p>
        </div>
      </main>
    );
  }

  const { supabase, user } = await requireCmsAdmin();
  const [
    settings,
    faqs,
    metrics,
    productData,
    productOfferInventoryData,
    aboutData,
    pageContentData,
    staticSeoData,
    inquiryResult,
    knowledgeArticleData,
    feedbackMigrationCheck,
  ] = await Promise.all([
    getBusinessSettings(),
    getPublicFaqs(),
    getAboutMetrics(),
    getProducts(),
    getProductOfferInventory(PRODUCT_OFFERS.map((offer) => offer.id)),
    getAboutContent(),
    getAllSitePageContent(),
    getStaticSeoPages(),
    supabase
      .from("inquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(100),
    getAdminKnowledgeArticles(),
    supabase
      .from("inquiries")
      .select("submission_type, publication_consent, is_published")
      .limit(1),
  ]);

  if (inquiryResult.error) {
    throw new Error(`Could not load enquiries: ${inquiryResult.error.message}`);
  }
  const feedbackTableReady = !feedbackMigrationCheck.error;
  if (
    feedbackMigrationCheck.error &&
    feedbackMigrationCheck.error.code !== "42703" &&
    feedbackMigrationCheck.error.code !== "PGRST204"
  ) {
    throw new Error(`Could not verify feedback setup: ${feedbackMigrationCheck.error.message}`);
  }
  const enquiries = inquiryResult.data.filter((item) => item.submission_type !== "feedback");
  const feedbacks = inquiryResult.data.filter((item) => item.submission_type === "feedback");

  return (
    <main className="cms-shell">
      <header className="cms-header">
        <div>
          <div className="cms-header-top-row">
            <BackNavButton fallbackHref="/" label="Previous page" />
            <p className="cms-eyebrow">Favosa Farms</p>
          </div>
          <h1>Content dashboard</h1>
          <p>Manage all public page content, products, business info, and customer enquiries.</p>
        </div>
        <div className="cms-header-actions">
          <span className="cms-user-email">{user.email}</span>
          <Link className="cms-public-link" href="/" target="_blank">
            View website ↗
          </Link>
        </div>
      </header>
      <CmsDashboard
        aboutContent={aboutData.content}
        aboutTableReady={aboutData.tableReady}
        pageContent={pageContentData.content}
        pageContentTableReady={pageContentData.tableReady}
        staticSeoPages={staticSeoData.pages}
        staticSeoTableReady={staticSeoData.tableReady}
        faqs={faqs}
        inquiries={enquiries}
        feedbacks={feedbacks}
        feedbackTableReady={feedbackTableReady}
        knowledgeArticles={knowledgeArticleData.articles}
        knowledgeArticlesTableReady={knowledgeArticleData.tableReady}
        metrics={metrics}
        products={productData.products}
        productsTableReady={productData.tableReady}
        productOfferInventory={productOfferInventoryData.stockByOfferId}
        productOfferInventoryTableReady={productOfferInventoryData.tableReady}
        settings={settings}
      />
    </main>
  );
}

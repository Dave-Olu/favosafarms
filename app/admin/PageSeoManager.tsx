"use client";

import { useActionState, useEffect, useState } from "react";
import type { CmsProduct, KnowledgeArticle } from "../../lib/cms";
import type { PageSeoFields, StaticSeoPage } from "../../lib/pageSeo";
import { savePageSeo, type CmsActionState } from "./actions";

type SeoEntry = PageSeoFields & {
  key: string;
  pageType: "static" | "product" | "article";
  pageKey: string;
  originalSlug?: string;
  label: string;
  routePath: string;
  slug: string;
};

const initialState: CmsActionState = { message: "", success: true };

function createEntries(
  staticPages: StaticSeoPage[],
  products: CmsProduct[],
  articles: KnowledgeArticle[],
): SeoEntry[] {
  return [
    ...staticPages.map((page) => ({
      ...page,
      key: `static:${page.page_key}`,
      pageType: "static" as const,
      pageKey: page.page_key,
      routePath: page.slug ? `/${page.slug}` : "/",
    })),
    ...products.map((product) => ({
      key: `product:${product.id}`,
      pageType: "product" as const,
      pageKey: product.id,
      label: product.name,
      routePath: `/products/${product.slug}`,
      slug: product.slug,
      seo_title: product.seo_title || `${product.name} | Favosa Farms`,
      meta_description: product.meta_description || product.summary,
      og_title: product.og_title || `${product.name} from Favosa Farms`,
      og_description: product.og_description || product.meta_description || product.summary,
    })),
    ...articles.map((article) => ({
      key: `article:${article.slug}`,
      pageType: "article" as const,
      pageKey: article.slug,
      originalSlug: article.slug,
      label: article.title,
      routePath: `/knowledge-hub/${article.slug}`,
      slug: article.slug,
      seo_title: article.seo_title || `${article.title} | Favosa Farms`,
      meta_description: article.meta_description || article.excerpt,
      og_title: article.og_title || article.title,
      og_description: article.og_description || article.meta_description || article.excerpt,
    })),
  ];
}

export default function PageSeoManager({
  staticPages,
  products,
  articles,
  staticTableReady,
  productsTableReady,
  articlesTableReady,
}: {
  staticPages: StaticSeoPage[];
  products: CmsProduct[];
  articles: KnowledgeArticle[];
  staticTableReady: boolean;
  productsTableReady: boolean;
  articlesTableReady: boolean;
}) {
  const [entries, setEntries] = useState(() => createEntries(staticPages, products, articles));
  const [selectedKey, setSelectedKey] = useState(entries[0]?.key ?? "");
  const [state, action, isPending] = useActionState(savePageSeo, initialState);
  const selected = entries.find((entry) => entry.key === selectedKey);
  const canSave =
    !!selected &&
    (selected.pageType === "static"
      ? staticTableReady
      : selected.pageType === "product"
        ? productsTableReady
        : articlesTableReady);

  useEffect(() => {
    if (
      !selected ||
      !state.success ||
      state.savedSlug === undefined ||
      state.savedPageKey !== selected.key
    ) return;
    setEntries((current) =>
      current.map((entry) =>
        entry.key === selected.key
          ? {
              ...entry,
              slug: state.savedSlug!,
              pageKey: entry.pageType === "article" ? state.savedSlug! : entry.pageKey,
              routePath:
                entry.pageType === "static"
                  ? state.savedSlug
                    ? `/${state.savedSlug}`
                    : "/"
                  : entry.pageType === "product"
                    ? `/products/${state.savedSlug}`
                    : `/knowledge-hub/${state.savedSlug}`,
              ...(entry.pageType === "article" ? { originalSlug: state.savedSlug } : {}),
            }
          : entry,
      ),
    );
  }, [selected?.key, state]);

  function updateField(key: keyof PageSeoFields | "slug", value: string) {
    if (!selected) return;
    setEntries((current) =>
      current.map((entry) =>
        entry.key === selected.key ? { ...entry, [key]: value } : entry,
      ),
    );
  }

  return (
    <section className="cms-section-container">
      <div className="cms-section-controls">
        <div>
          <p className="cms-eyebrow">Search &amp; Social Sharing</p>
          <h2>Page SEO Settings</h2>
          <p className="cms-section-desc">
            Set the browser and search title, meta description, public URL slug, and social sharing title and description for each page.
          </p>
        </div>
      </div>

      {(!staticTableReady || !productsTableReady || !articlesTableReady) && (
        <div className="cms-migration-banner" role="alert">
          <strong>Setup required in Supabase:</strong> Run{" "}
          <code>supabase/migrations/20261209000000_page_seo_settings.sql</code> to enable SEO settings.
        </div>
      )}

      <div className="cms-editor-pane">
        <label>
          Select a page
          <select
            onChange={(event) => setSelectedKey(event.target.value)}
            value={selectedKey}
          >
            <optgroup label="Website pages">
              {entries.filter((entry) => entry.pageType === "static").map((entry) => (
                <option key={entry.key} value={entry.key}>{entry.label}</option>
              ))}
            </optgroup>
            <optgroup label="Product pages">
              {entries.filter((entry) => entry.pageType === "product").map((entry) => (
                <option key={entry.key} value={entry.key}>{entry.label}</option>
              ))}
            </optgroup>
            <optgroup label="Knowledge Hub articles">
              {entries.filter((entry) => entry.pageType === "article").map((entry) => (
                <option key={entry.key} value={entry.key}>{entry.label}</option>
              ))}
            </optgroup>
          </select>
        </label>

        {selected && (
          <form action={action} className="cms-form-stack">
            <input name="page_type" type="hidden" value={selected.pageType} />
            <input name="page_key" type="hidden" value={selected.pageKey} />
            <input name="entry_key" type="hidden" value={selected.key} />
            {selected.originalSlug !== undefined && (
              <input name="original_slug" type="hidden" value={selected.originalSlug} />
            )}

            <div className="cms-pane-badge">
              Editing {selected.label} · Current path: {selected.routePath}
            </div>

            <div className="cms-form-grid">
              <label>
                URL slug
                <input
                  autoCapitalize="none"
                  maxLength={80}
                  name="slug"
                  onChange={(event) => updateField("slug", event.target.value)}
                  placeholder={selected.pageType === "static" && selected.pageKey === "home" ? "Leave blank for the homepage root" : "page-url"}
                  required={!(selected.pageType === "static" && selected.pageKey === "home")}
                  value={selected.slug}
                />
              </label>

              <label>
                SEO title
                <input
                  maxLength={200}
                  name="seo_title"
                  onChange={(event) => updateField("seo_title", event.target.value)}
                  required
                  value={selected.seo_title}
                />
              </label>

              <label className="cms-field-wide">
                Meta description
                <textarea
                  maxLength={500}
                  name="meta_description"
                  onChange={(event) => updateField("meta_description", event.target.value)}
                  required
                  rows={3}
                  value={selected.meta_description}
                />
              </label>

              <label>
                Open Graph title
                <input
                  maxLength={200}
                  name="og_title"
                  onChange={(event) => updateField("og_title", event.target.value)}
                  required
                  value={selected.og_title}
                />
              </label>

              <label className="cms-field-wide">
                Open Graph description
                <textarea
                  maxLength={500}
                  name="og_description"
                  onChange={(event) => updateField("og_description", event.target.value)}
                  required
                  rows={3}
                  value={selected.og_description}
                />
              </label>
            </div>

            <div className="cms-form-footer">
              <p
                aria-live="polite"
                className={`cms-action-message${state.success ? " is-success" : " is-error"}`}
                role={state.success ? "status" : "alert"}
              >
                {state.message}
              </p>
              <button className="cms-primary-button" disabled={!canSave || isPending} type="submit">
                {isPending ? "Saving SEO…" : "Save SEO Settings"}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}

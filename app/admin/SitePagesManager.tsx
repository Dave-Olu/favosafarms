"use client";

import { useActionState, useState } from "react";
import {
  defaultSitePageContent,
  sitePageNames,
  type SitePageFields,
  type SitePageSlug,
} from "../../lib/sitePageContent";
import { saveSitePageContent, type CmsActionState } from "./actions";
import { SingleImageField } from "./ImageField";

const initialState: CmsActionState = { message: "", success: true };

function fieldLabel(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function isLongTextField(key: string) {
  return /description|intro|excerpt|quote|paragraph|detail|teaser|tagline|line_|step_\d/.test(key);
}

export default function SitePagesManager({
  initialContent,
  tableReady,
}: {
  initialContent: Record<SitePageSlug, { fields: SitePageFields }>;
  tableReady: boolean;
}) {
  const [activePage, setActivePage] = useState<SitePageSlug>("home");
  const [pages, setPages] = useState(initialContent);
  const [state, action, isPending] = useActionState(saveSitePageContent, initialState);
  const fields = pages[activePage].fields;

  function updateField(key: string, value: string) {
    setPages((current) => ({
      ...current,
      [activePage]: {
        fields: { ...current[activePage].fields, [key]: value },
      },
    }));
  }

  return (
    <section className="cms-section-container">
      <div className="cms-section-controls">
        <div>
          <p className="cms-eyebrow">Website Content</p>
          <h2>Edit Public Pages</h2>
          <p className="cms-section-desc">
            Update the text and hero images on each page. Products, FAQs, About content, business details and gallery media have their own editors.
          </p>
        </div>
      </div>

      {!tableReady && (
        <div className="cms-migration-banner" role="alert">
          <strong>Setup required in Supabase:</strong> Run{" "}
          <code>supabase/migrations/20261207000000_site_page_content_cms.sql</code> in your
          Supabase SQL Editor to save these page edits.
        </div>
      )}

      <div aria-label="Select a public page" className="cms-filter-pills" role="tablist">
        {(Object.keys(defaultSitePageContent) as SitePageSlug[]).map((slug) => (
          <button
            aria-selected={activePage === slug}
            className={`cms-filter-pill${activePage === slug ? " is-active" : ""}`}
            key={slug}
            onClick={() => setActivePage(slug)}
            role="tab"
            type="button"
          >
            {sitePageNames[slug]}
          </button>
        ))}
      </div>

      <div className="cms-editor-pane">
        <div className="cms-pane-badge">Editing {sitePageNames[activePage]} Page</div>
        <form action={action} className="cms-form-stack">
          <input name="slug" type="hidden" value={activePage} />
          <input name="fields_json" type="hidden" value={JSON.stringify(fields)} />

          <div className="cms-form-grid">
            {Object.entries(fields).map(([key, value]) => (
              key.endsWith("_image") ? (
                <div className="cms-field-wide" key={key}>
                  <SingleImageField
                    label={fieldLabel(key)}
                    onChange={(next) => updateField(key, next)}
                    value={value}
                  />
                </div>
              ) : (
                <label className={isLongTextField(key) ? "cms-field-wide" : undefined} key={key}>
                  {fieldLabel(key)}
                  {isLongTextField(key) ? (
                    <textarea
                      maxLength={5000}
                      onChange={(event) => updateField(key, event.target.value)}
                      rows={3}
                      value={value}
                    />
                  ) : (
                    <input
                      maxLength={5000}
                      onChange={(event) => updateField(key, event.target.value)}
                      value={value}
                    />
                  )}
                </label>
              )
            ))}
          </div>

          <div className="cms-form-footer">
            <p
              aria-live="polite"
              className={`cms-action-message${state.success ? " is-success" : " is-error"}`}
              role={state.success ? "status" : "alert"}
            >
              {state.message}
            </p>
            <button className="cms-primary-button" disabled={isPending} type="submit">
              {isPending ? "Saving page…" : `Save ${sitePageNames[activePage]} Page`}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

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
type ViewMode = "split" | "edit" | "preview";

function fieldLabel(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function isLongTextField(key: string) {
  return /description|intro|excerpt|quote|paragraph|detail|teaser|tagline|line_|step_\d|vacanc/.test(key);
}

function isImageField(key: string) {
  return key.endsWith("_image") || key.endsWith("_photo");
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
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [state, action, isPending] = useActionState(saveSitePageContent, initialState);
  const fields = pages[activePage].fields;
  const imageFields = Object.entries(fields).filter(([key]) => isImageField(key));
  const textFields = Object.entries(fields).filter(
    ([key, value]) => !isImageField(key) && value.trim(),
  );
  const heroTitle = fields.hero_title || sitePageNames[activePage];
  const heroDescription =
    fields.hero_description || fields.hero_subtitle || fields.hero_tagline || "";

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

      <div aria-label="Preview mode" className="cms-view-toggle" role="group">
        <button
          className={`cms-view-btn${viewMode === "split" ? " is-active" : ""}`}
          onClick={() => setViewMode("split")}
          type="button"
        >
          Split View
        </button>
        <button
          className={`cms-view-btn${viewMode === "edit" ? " is-active" : ""}`}
          onClick={() => setViewMode("edit")}
          type="button"
        >
          Edit
        </button>
        <button
          className={`cms-view-btn${viewMode === "preview" ? " is-active" : ""}`}
          onClick={() => setViewMode("preview")}
          type="button"
        >
          Preview
        </button>
      </div>

      <div className={`cms-workspace-grid cms-workspace--${viewMode}`}>
      {(viewMode === "split" || viewMode === "edit") && (
      <div className="cms-editor-pane">
        <div className="cms-pane-badge">Editing {sitePageNames[activePage]} Page</div>
        <form action={action} className="cms-form-stack">
          <input name="slug" type="hidden" value={activePage} />
          <input name="fields_json" type="hidden" value={JSON.stringify(fields)} />

          {Object.entries(fields).some(([key]) => isImageField(key)) && (
            <div className="cms-field-wide">
              <strong>Page Images</strong>
              <p className="cms-section-desc">
                Upload, replace, or remove images used on the {sitePageNames[activePage]} page.
              </p>
            </div>
          )}

          <div className="cms-form-grid">
            {Object.entries(fields)
              .filter(([key]) => isImageField(key))
              .map(([key, value]) => (
                <div className="cms-field-wide" key={key}>
                  <SingleImageField
                    label={fieldLabel(key)}
                    onChange={(next) => updateField(key, next)}
                    value={value}
                  />
                </div>
              ))}

            {Object.entries(fields)
              .filter(([key]) => !isImageField(key))
              .map(([key, value]) => (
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
      )}

      {(viewMode === "split" || viewMode === "preview") && (
        <div className="cms-preview-pane">
          <div className="cms-preview-header">
            <span className="cms-preview-badge">
              {sitePageNames[activePage]} Page Preview (Draft)
            </span>
            <span className="cms-preview-hint">Updates as you edit; save to publish.</span>
          </div>

          <div className="cms-preview-canvas cms-site-page-preview">
            <section
              className="cms-site-page-preview-hero"
              style={
                fields.hero_image
                  ? { backgroundImage: `linear-gradient(90deg, rgba(7, 47, 32, .88), rgba(7, 47, 32, .3)), url("${fields.hero_image}")` }
                  : undefined
              }
            >
              <span className="cms-site-page-preview-eyebrow">
                {fields.hero_kicker || fields.hero_eyebrow || sitePageNames[activePage]}
              </span>
              <h2>
                {heroTitle}
                {fields.hero_highlight && <> <span>{fields.hero_highlight}</span></>}
              </h2>
              {heroDescription && <p>{heroDescription}</p>}
              {!fields.hero_image && (
                <span className="cms-site-page-preview-no-image">No hero image selected</span>
              )}
            </section>

            {imageFields.length > 1 && (
              <section className="cms-site-page-preview-images">
                <h3>Other page images</h3>
                <div>
                  {imageFields
                    .filter(([key]) => key !== "hero_image")
                    .map(([key, value]) => (
                      <figure key={key}>
                        {value ? (
                          <img alt={fieldLabel(key)} src={value} />
                        ) : (
                          <span className="cms-site-page-preview-image-empty">No image</span>
                        )}
                        <figcaption>{fieldLabel(key)}</figcaption>
                      </figure>
                    ))}
                </div>
              </section>
            )}

            {textFields.length > 0 && (
              <section className="cms-site-page-preview-copy">
                <h3>Page content</h3>
                <dl>
                  {textFields.map(([key, value]) => (
                    <div key={key}>
                      <dt>{fieldLabel(key)}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        </div>
      )}
      </div>
    </section>
  );
}

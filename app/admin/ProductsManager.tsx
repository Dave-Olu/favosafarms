"use client";

import { useActionState, useState } from "react";
import type { CmsProduct, ProductIcon, ProductOfferInventory } from "../../lib/cms";
import { PRODUCT_OFFERS } from "../../lib/productOffers";
import {
  createProduct,
  deleteProduct,
  updateProduct,
  type CmsActionState,
} from "./actions";
import { ImageListEditor, SingleImageField, type EditableImageItem } from "./ImageField";
import RichTextEditor from "../../components/RichTextEditor";
import ProductOfferInventoryManager from "./ProductOfferInventoryManager";

type ViewMode = "split" | "edit" | "preview";
const initialState: CmsActionState = { message: "", success: true };

type ProductDraft = {
  id?: string;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  availability: string;
  is_coming_soon: boolean;
  show_on_home: boolean;
  icon: ProductIcon;
  benefits: string[];
  trust_highlights: string[];
  why_choose: { title: string; description: string }[];
  raising_process: { step: number; title: string; description: string; image?: string }[];
  gallery_images: EditableImageItem[];
  order_options: string[];
  faqs: { question: string; answer: string }[];
  customer_review: { quote: string; name: string; context: string } | null;
};

function emptyDraft(): ProductDraft {
  return {
    slug: "",
    name: "",
    tagline: "",
    summary: "",
    description: "",
    image: "",
    availability: "Available to order; confirm current size and quantities with us.",
    is_coming_soon: false,
    show_on_home: true,
    icon: "farm",
    benefits: ["Freshly raised with care", "Household and bulk enquiries"],
    trust_highlights: ["Ethical practices", "Quality nutrition", "Healthy protein"],
    why_choose: [],
    raising_process: [],
    gallery_images: [],
    order_options: ["Retail & Wholesale Enquiries", "Deliveries Available"],
    faqs: [],
    customer_review: null,
  };
}

function toDraft(p: CmsProduct): ProductDraft {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    summary: p.summary,
    description: p.description,
    image: p.image,
    availability: p.availability,
    is_coming_soon: p.is_coming_soon,
    show_on_home: p.show_on_home,
    icon: p.icon,
    benefits: [...p.benefits],
    trust_highlights: [...p.trust_highlights],
    why_choose: p.why_choose.map((w) => ({ ...w })),
    raising_process: p.raising_process.map((r) => ({ ...r })),
    gallery_images: p.gallery_images.map((g) => ({ ...g })),
    order_options: [...p.order_options],
    faqs: p.faqs.map((f) => ({ ...f })),
    customer_review: p.customer_review ? { ...p.customer_review } : null,
  };
}

function slugFromName(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function ProductEditorForm({
  draft,
  isNew,
  tableReady,
  onDraftChange,
  onCancelNew,
}: {
  draft: ProductDraft;
  isNew: boolean;
  tableReady: boolean;
  onDraftChange: (next: ProductDraft) => void;
  onCancelNew?: () => void;
}) {
  const [saveState, saveAction, isSaving] = useActionState(
    isNew ? createProduct : updateProduct,
    initialState,
  );
  const [deleteState, deleteAction, isDeleting] = useActionState(deleteProduct, initialState);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [slugLocked, setSlugLocked] = useState(!isNew);

  function updateField<K extends keyof ProductDraft>(key: K, value: ProductDraft[K]) {
    const next = { ...draft, [key]: value };
    if (key === "name" && !slugLocked) {
      next.slug = slugFromName(String(value));
    }
    onDraftChange(next);
  }

  return (
    <div className="cms-product-editor">
      <form action={saveAction} className="cms-form-stack">
        {!isNew && <input name="id" type="hidden" value={draft.id} />}
        <input name="image" type="hidden" value={draft.image} />
        <input name="benefits_json" type="hidden" value={JSON.stringify(draft.benefits)} />
        <input
          name="trust_highlights_json"
          type="hidden"
          value={JSON.stringify(draft.trust_highlights)}
        />
        <input name="why_choose_json" type="hidden" value={JSON.stringify(draft.why_choose)} />
        <input
          name="raising_process_json"
          type="hidden"
          value={JSON.stringify(draft.raising_process)}
        />
        <input
          name="gallery_images_json"
          type="hidden"
          value={JSON.stringify(draft.gallery_images)}
        />
        <input
          name="order_options_json"
          type="hidden"
          value={JSON.stringify(draft.order_options)}
        />
        <input name="faqs_json" type="hidden" value={JSON.stringify(draft.faqs)} />
        <input
          name="customer_review_json"
          type="hidden"
          value={JSON.stringify(draft.customer_review)}
        />
        <input
          name="is_coming_soon"
          type="hidden"
          value={draft.is_coming_soon ? "true" : "false"}
        />
        <div className="cms-form-grid">
          <label>
            Product Name
            <input
              maxLength={120}
              name="name"
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="e.g. Broilers, Smoked Catfish"
              required
              value={draft.name}
            />
          </label>

          <label>
            Page URL Slug (/products/{draft.slug || "..."})
            <input
              maxLength={80}
              name="slug"
              onChange={(e) => {
                setSlugLocked(true);
                updateField("slug", slugFromName(e.target.value));
              }}
              placeholder="e.g. broilers"
              required
              value={draft.slug}
            />
          </label>

          <label>
            Icon Style
            <select
              name="icon"
              onChange={(e) => updateField("icon", e.target.value as ProductIcon)}
              value={draft.icon}
            >
              <option value="chicken">Poultry / Chicken</option>
              <option value="fish">Catfish / Aquaculture</option>
              <option value="dog">Dogs / Pets</option>
              <option value="turkey">Turkey</option>
              <option value="egg">Eggs / Quail</option>
              <option value="farm">General Farm Produce</option>
            </select>
          </label>

          <label>
            Availability Status Text
            <input
              maxLength={240}
              name="availability"
              onChange={(e) => updateField("availability", e.target.value)}
              placeholder="Available to order; confirm current quantities."
              value={draft.availability}
            />
          </label>

          <div className="cms-toggle-row cms-field-wide">
            <p className="cms-section-desc">
              Broilers, Dogs, Catfish and Turkey are currently featured. To publish another product,
              update its availability and select both options below.
            </p>

            <label className="cms-checkbox-pill">
              <input
                checked={draft.is_coming_soon}
                onChange={(e) => {
                  const isComingSoon = e.target.checked;
                  const currentAvailability = draft.availability.trim().toLowerCase();
                  const standardAvailability = [
                    "available to order; confirm current size and quantities with us.",
                    "coming soon; not currently available to order.",
                  ].includes(currentAvailability);
                  onDraftChange({
                    ...draft,
                    is_coming_soon: isComingSoon,
                    ...(standardAvailability
                      ? {
                          availability: isComingSoon
                            ? "Coming soon; not currently available to order."
                            : "Available to order; confirm current size and quantities with us.",
                        }
                      : {}),
                  });
                }}
                type="checkbox"
              />
              <span>Mark as &ldquo;Coming Soon&rdquo;</span>
            </label>

            <label className="cms-checkbox-pill">
              <input
                checked={draft.show_on_home}
                name="show_on_home"
                onChange={(e) => updateField("show_on_home", e.target.checked)}
                type="checkbox"
                value="true"
              />
              <span>Show on homepage when available</span>
            </label>
          </div>

          <label className="cms-field-wide">
            Tagline (shown under title)
            <input
              maxLength={240}
              name="tagline"
              onChange={(e) => updateField("tagline", e.target.value)}
              placeholder="Healthy birds. Ethical practices. Protein you can trust."
              value={draft.tagline}
            />
          </label>

          <label className="cms-field-wide">
            Short Summary (shown on product cards)
            <textarea
              maxLength={400}
              name="summary"
              onChange={(e) => updateField("summary", e.target.value)}
              rows={2}
              value={draft.summary}
            />
          </label>

          <label className="cms-field-wide">
            Full Product Description
            <textarea
              maxLength={3000}
              name="description"
              onChange={(e) => updateField("description", e.target.value)}
              rows={3}
              value={draft.description}
            />
          </label>
        </div>

        {/* Main Image (Upload, Replace, Remove) */}
        <SingleImageField
          folder="products"
          helpText="Shown on the product card and main detail hero"
          label="Primary Product Image"
          onChange={(url) => updateField("image", url)}
          value={draft.image}
        />

        {/* Product Gallery Images (Remove existing or add new) */}
        <ImageListEditor
          folder="products"
          items={draft.gallery_images}
          maxItems={6}
          onChange={(next) => updateField("gallery_images", next)}
          title="Product Page Gallery Photos"
        />

        {/* Line-by-line highlights / options */}
        <div className="cms-form-grid">
          <label>
            Trust Highlights (one per line)
            <textarea
              onChange={(e) =>
                updateField(
                  "trust_highlights",
                  e.target.value.split("\n"),
                )
              }
              placeholder={"No harmful drugs\nBalanced nutrition\nClean environment"}
              rows={4}
              value={draft.trust_highlights.join("\n")}
            />
          </label>

          <label>
            Order Options (one per line)
            <textarea
              onChange={(e) =>
                updateField(
                  "order_options",
                  e.target.value.split("\n"),
                )
              }
              placeholder={"Live Birds (Wholesale & Retail)\nProcessed (On Request)"}
              rows={4}
              value={draft.order_options.join("\n")}
            />
          </label>
        </div>

        {/* Why Choose Cards */}
        <div className="cms-sublist-box">
          <div className="cms-sublist-head">
            <strong>Why Choose This Product ({draft.why_choose.length})</strong>
            <button
              className="cms-small-btn"
              onClick={() =>
                updateField("why_choose", [
                  ...draft.why_choose,
                  { title: "Quality Assurance", description: "Raised under hygienic farm standards." },
                ])
              }
              type="button"
            >
              + Add Feature
            </button>
          </div>
          {draft.why_choose.map((item, idx) => (
            <div className="cms-sublist-row cms-feature-row" key={idx}>
              <input
                aria-label="Feature title"
                onChange={(e) => {
                  const next = draft.why_choose.map((w, i) =>
                    i === idx ? { ...w, title: e.target.value } : w,
                  );
                  updateField("why_choose", next);
                }}
                placeholder="Feature title"
                value={item.title}
              />
              <RichTextEditor
                label="Feature description"
                onChange={(description) => {
                  const next = draft.why_choose.map((w, i) =>
                    i === idx ? { ...w, description } : w,
                  );
                  updateField("why_choose", next);
                }}
                rows={3}
                value={item.description}
              />
              <button
                className="cms-danger-icon-btn"
                onClick={() =>
                  updateField(
                    "why_choose",
                    draft.why_choose.filter((_, i) => i !== idx),
                  )
                }
                title="Remove feature"
                type="button"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Product FAQs */}
        <div className="cms-sublist-box">
          <div className="cms-sublist-head">
            <strong>Product FAQs ({draft.faqs.length})</strong>
            <button
              className="cms-small-btn"
              onClick={() =>
                updateField("faqs", [...draft.faqs, { question: "", answer: "" }])
              }
              type="button"
            >
              + Add FAQ
            </button>
          </div>
          {draft.faqs.map((faq, idx) => (
            <div className="cms-sublist-row" key={idx}>
              <input
                aria-label="Question"
                onChange={(e) => {
                  const next = draft.faqs.map((f, i) =>
                    i === idx ? { ...f, question: e.target.value } : f,
                  );
                  updateField("faqs", next);
                }}
                placeholder="Question"
                value={faq.question}
              />
              <input
                aria-label="Answer"
                onChange={(e) => {
                  const next = draft.faqs.map((f, i) =>
                    i === idx ? { ...f, answer: e.target.value } : f,
                  );
                  updateField("faqs", next);
                }}
                placeholder="Answer"
                value={faq.answer}
              />
              <button
                className="cms-danger-icon-btn"
                onClick={() =>
                  updateField(
                    "faqs",
                    draft.faqs.filter((_, i) => i !== idx),
                  )
                }
                title="Remove FAQ"
                type="button"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        <div className="cms-form-footer">
          <div>
            {saveState.message && (
              <p
                className={`cms-action-message${saveState.success ? " is-success" : " is-error"}`}
                role={saveState.success ? "status" : "alert"}
              >
                {saveState.message}
              </p>
            )}
          </div>
          <div className="cms-btn-group">
            {isNew && onCancelNew && (
              <button className="cms-secondary-button" onClick={onCancelNew} type="button">
                Cancel
              </button>
            )}
            <button
              className="cms-primary-button"
              disabled={isSaving || !tableReady}
              type="submit"
            >
              {isSaving
                ? isNew
                  ? "Adding product…"
                  : "Saving changes…"
                : isNew
                  ? "Publish New Product"
                  : "Save Product Changes"}
            </button>
          </div>
        </div>
      </form>

      {/* Delete existing product */}
      {!isNew && draft.id && tableReady && (
        <div className="cms-danger-zone">
          <div>
            <strong>Remove Product</strong>
            <p>Removing this product deletes it from both the Products page and Homepage carousel.</p>
            {deleteState.message && (
              <p
                className={`cms-action-message${deleteState.success ? " is-success" : " is-error"}`}
              >
                {deleteState.message}
              </p>
            )}
          </div>
          {!confirmDelete ? (
            <button
              className="cms-danger-button"
              onClick={() => setConfirmDelete(true)}
              type="button"
            >
              Remove Product
            </button>
          ) : (
            <form action={deleteAction} className="cms-btn-group">
              <input name="id" type="hidden" value={draft.id} />
              <input name="slug" type="hidden" value={draft.slug} />
              <button
                className="cms-secondary-button"
                onClick={() => setConfirmDelete(false)}
                type="button"
              >
                Keep Product
              </button>
              <button className="cms-danger-button" disabled={isDeleting} type="submit">
                {isDeleting ? "Removing…" : "Confirm Permanent Delete"}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProductsManager({
  products,
  tableReady,
  productOfferInventory,
  productOfferInventoryTableReady,
}: {
  products: CmsProduct[];
  tableReady: boolean;
  productOfferInventory: ProductOfferInventory;
  productOfferInventoryTableReady: boolean;
}) {
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [isCreating, setIsCreating] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string>(products[0]?.slug ?? "");
  const [draft, setDraft] = useState<ProductDraft>(() =>
    products[0] ? toDraft(products[0]) : emptyDraft(),
  );

  function selectProduct(product: CmsProduct) {
    setIsCreating(false);
    setSelectedSlug(product.slug);
    setDraft(toDraft(product));
  }

  function startNewProduct() {
    setIsCreating(true);
    setSelectedSlug("");
    setDraft(emptyDraft());
  }

  return (
    <section className="cms-section-container">
      <div className="cms-section-controls">
        <div>
          <p className="cms-eyebrow">Products Catalogue</p>
          <h2>Manage Farm Products ({products.length})</h2>
          <p className="cms-section-desc">
            Add new products, remove discontinued items, or change product text and photos with live preview.
          </p>
        </div>

        <div className="cms-controls-right">
          <button
            className="cms-primary-button"
            onClick={startNewProduct}
            type="button"
          >
            + Add New Product
          </button>
          <div aria-label="View mode" className="cms-view-toggle" role="group">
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
        </div>
      </div>

      {!tableReady && (
        <div className="cms-migration-banner" role="alert">
          <strong>Setup required in Supabase:</strong> Run{" "}
          <code>supabase/migrations/20261206000000_products_and_about_cms.sql</code> in your
          Supabase SQL Editor to save product additions, edits, and deletions.
        </div>
      )}

      <ProductOfferInventoryManager
        offers={PRODUCT_OFFERS.filter((offer) =>
          products.some((product) => product.slug === offer.productSlug),
        )}
        stockByOfferId={productOfferInventory}
        tableReady={productOfferInventoryTableReady}
      />

      {/* Existing product selector bar */}
      <div aria-label="Select product to edit" className="cms-product-selector-bar">
        {products.map((p) => (
          <button
            key={p.slug}
            type="button"
            className={`cms-product-chip${!isCreating && selectedSlug === p.slug ? " is-active" : ""}`}
            onClick={() => selectProduct(p)}
          >
            {p.image ? (
              <img
                alt=""
                className={`cms-product-chip-thumb${p.slug === "turkey" ? " turkey-image-crop" : ""}`}
                src={p.image}
              />
            ) : (
              <span className="cms-product-chip-dot" />
            )}
            <span>{p.name}</span>
            {p.is_coming_soon && <span className="cms-chip-tag">Soon</span>}
          </button>
        ))}
      </div>

      <div className={`cms-workspace-grid cms-workspace--${viewMode}`}>
        {(viewMode === "split" || viewMode === "edit") && (
          <div className="cms-editor-pane">
            <div className="cms-pane-badge">
              {isCreating ? "+ Creating New Product" : `Editing: ${draft.name || "Product"}`}
            </div>
            <ProductEditorForm
              key={isCreating ? "new-product" : draft.id || selectedSlug}
              draft={draft}
              isNew={isCreating}
              onCancelNew={() => {
                if (products[0]) selectProduct(products[0]);
              }}
              onDraftChange={setDraft}
              tableReady={tableReady}
            />
          </div>
        )}

        {(viewMode === "split" || viewMode === "preview") && (
          <div className="cms-preview-pane">
            <div className="cms-preview-header">
              <span className="cms-preview-badge">Public Product Preview (Live)</span>
              <span className="cms-preview-hint">Updates immediately as you edit</span>
            </div>

            <div className="cms-preview-canvas">
              <div className="cms-preview-section-title">
                <span>1. Product Listing Card (/products)</span>
              </div>
              <div className="cms-preview-product-card">
                <div className="cms-preview-product-img">
                  {draft.image ? (
                    <img
                      alt={draft.name}
                      className={draft.slug === "turkey" ? "turkey-image-crop" : undefined}
                      src={draft.image}
                    />
                  ) : (
                    <div className="cms-preview-img-placeholder">
                      {draft.name || "Product Image"}
                    </div>
                  )}
                  {draft.is_coming_soon && (
                    <span className="cms-preview-soon-badge">Coming Soon</span>
                  )}
                </div>
                <div className="cms-preview-product-body">
                  <h3>{draft.name || "Product Name"}</h3>
                  <p className="cms-preview-tagline">
                    {draft.tagline || "Product tagline appears here"}
                  </p>
                  <p className="cms-preview-summary">
                    {draft.summary || "Short product summary appears here."}
                  </p>
                  <p className="cms-preview-avail">{draft.availability}</p>
                  <div className="cms-preview-card-btns">
                    <span className="cms-preview-btn-wa">ORDER NOW</span>
                    <span className="cms-preview-btn-outline">VIEW DETAILS</span>
                  </div>
                </div>
              </div>

              <div className="cms-preview-section-title">
                <span>2. Product Detail Hero &amp; Gallery (/products/{draft.slug || "slug"})</span>
              </div>
              <div className="cms-preview-detail-box">
                <div className="cms-preview-detail-copy">
                  <span className="cms-preview-crumb">Home › Products › {draft.name || "Product"}</span>
                  <h4>{draft.name || "Product Name"}</h4>
                  <p className="cms-preview-tagline">{draft.tagline}</p>
                  <p>{draft.description}</p>
                  {draft.trust_highlights.filter(Boolean).length > 0 && (
                    <div className="cms-preview-trust-pills">
                      {draft.trust_highlights.filter(Boolean).map((item, i) => (
                        <span key={i}>✓ {item}</span>
                      ))}
                    </div>
                  )}
                </div>

                {draft.gallery_images.length > 0 && (
                  <div className="cms-preview-mini-gallery">
                    {draft.gallery_images.map((img, i) => (
                      <img alt={img.alt} key={`${img.src}-${i}`} src={img.src} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

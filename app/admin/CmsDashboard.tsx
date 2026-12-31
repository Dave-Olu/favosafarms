"use client";

import { useState, useActionState } from "react";
import Link from "next/link";
import type {
  AboutContent,
  AboutMetric,
  BusinessSettings,
  CmsProduct,
  Faq,
  ProductOfferInventory,
  SitePageContent,
} from "../../lib/cms";
import type { KnowledgeArticle } from "../../lib/cms";
import type { Database } from "../../lib/supabase/database.types";
import type { SitePageSlug } from "../../lib/sitePageContent";
import AboutManager from "./AboutManager";
import BackNavButton from "./BackNavButton";
import ProductsManager from "./ProductsManager";
import SitePagesManager from "./SitePagesManager";
import ArticlesManager from "./ArticlesManager";
import PageSeoManager from "./PageSeoManager";
import {
  createFaq,
  createMetric,
  deleteFaq,
  deleteMetric,
  saveBusinessSettings,
  signOutCms,
  updateFaq,
  updateInquiryStatus,
  updateMetric,
  setFeedbackPublication,
  type CmsActionState,
} from "./actions";

type Inquiry = Database["public"]["Tables"]["inquiries"]["Row"];
type AdminTab = "overview" | "products" | "about" | "pages" | "seo" | "settings" | "faqs" | "metrics" | "inquiries" | "feedback" | "blog";
type ViewMode = "split" | "edit" | "preview";

const initialState: CmsActionState = { message: "", success: true };

/* ── Inline SVG Icons ── */
function IconDashboard() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function IconBuilding() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="2" width="16" height="20" rx="2" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M16 6h.01M8 10h.01M16 10h.01M8 14h.01M16 14h.01" />
    </svg>
  );
}

function IconHelpCircle() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function IconTrendingUp() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function IconInbox() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </svg>
  );
}

function IconGallery() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
    </svg>
  );
}

function IconPackage() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16.5 9.4 7.55 4.24" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
      <polyline points="3.29 7 12 12 20.71 7" />
      <line x1="12" y1="22" x2="12" y2="12" />
    </svg>
  );
}

function IconInfo() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  );
}

function IconSignOut() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
    </svg>
  );
}

function IconEdit() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}

function IconEye() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function IconSplit() {
  return (
    <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="2" /><line x1="12" y1="3" x2="12" y2="21" />
    </svg>
  );
}

function IconWhatsApp() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9A8.4 8.4 0 1 1 20.5 11.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.4 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1.1.6-1.8.5-1-.1-2.3-.7-3.7-1.9-1.2-1-2.1-2.4-2.3-3.5-.2-.8 0-1.5.5-2.1Z" fill="currentColor" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.2 3.5h2.5l1.2 4-1.8 1.8a15 15 0 0 0 5.6 5.6l1.8-1.8 4 1.2v2.5c0 1.2-1 2.2-2.2 2.2A16.3 16.3 0 0 1 5 5.7c0-1.2 1-2.2 2.2-2.2Z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" />
    </svg>
  );
}

function IconLocation() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 3.5" />
    </svg>
  );
}

function MetricSymbol({ name }: { name: string }) {
  if (name === "chicken") {
    return (
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.2 13.2a5.1 5.1 0 0 1 9.6 2.4c0 2.1-1.7 3.8-3.8 3.8H9.4a3.4 3.4 0 0 1-2.2-6.2Z" />
        <circle cx="15.3" cy="9.4" r="2.8" /><path d="m18 9.1 3 .9-2.8 1.3M14.1 6.7l-.8-2.2 2.2.8M10 19.4v1.8m4.4-1.8v1.8" />
      </svg>
    );
  }
  if (name === "fish") {
    return (
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12s4-5.5 10-5.5S21 12 21 12s-2 5.5-8 5.5S3 12 3 12Z" /><path d="m3 12-2.2-3v6L3 12Zm7-2h.1m4.8 0c.8 0 1.4.6 1.4 1.4s-.6 1.4-1.4 1.4-1.4-.6-1.4-1.4.6-1.4 1.4-1.4Z" />
      </svg>
    );
  }
  if (name === "graduation") {
    return (
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
      </svg>
    );
  }
  if (name === "farm") {
    return (
      <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20 12 4l9 16v2H3v-2Z" /><path d="M8 22v-9h8v9" /><path d="M10 16h4" />
      </svg>
    );
  }
  // Heart fallback
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function ActionMessage({ state }: { state: CmsActionState }) {
  if (!state.message) return null;
  return (
    <p
      aria-live="polite"
      className={`cms-action-message${state.success ? " is-success" : " is-error"}`}
      role={state.success ? "status" : "alert"}
    >
      {state.message}
    </p>
  );
}

/* ── Section Header with View Mode Toggle ── */
function SectionControls({
  eyebrow,
  title,
  description,
  viewMode,
  onViewChange,
}: {
  eyebrow: string;
  title: string;
  description: string;
  viewMode: ViewMode;
  onViewChange: (mode: ViewMode) => void;
}) {
  return (
    <div className="cms-section-controls">
      <div>
        <p className="cms-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="cms-section-desc">{description}</p>
      </div>
      <div className="cms-view-toggle" role="group" aria-label="View mode">
        <button
          type="button"
          className={`cms-view-btn${viewMode === "split" ? " is-active" : ""}`}
          onClick={() => onViewChange("split")}
          title="Side-by-side Editor & Preview"
        >
          <IconSplit />
          <span className="cms-view-btn-text">Split View</span>
        </button>
        <button
          type="button"
          className={`cms-view-btn${viewMode === "edit" ? " is-active" : ""}`}
          onClick={() => onViewChange("edit")}
          title="Form only"
        >
          <IconEdit />
          <span className="cms-view-btn-text">Edit</span>
        </button>
        <button
          type="button"
          className={`cms-view-btn${viewMode === "preview" ? " is-active" : ""}`}
          onClick={() => onViewChange("preview")}
          title="Public preview only"
        >
          <IconEye />
          <span className="cms-view-btn-text">Preview</span>
        </button>
      </div>
    </div>
  );
}

/* ═════════════════════════════════════════════
   1. OVERVIEW SECTION
═════════════════════════════════════════════ */
function OverviewSection({
  settings,
  faqs,
  metrics,
  inquiries,
  products,
  onNavigate,
}: {
  settings: BusinessSettings;
  faqs: Faq[];
  metrics: AboutMetric[];
  inquiries: Inquiry[];
  products: CmsProduct[];
  onNavigate: (tab: AdminTab) => void;
}) {
  const newInquiries = inquiries.filter((i) => i.status === "new");

  return (
    <div className="cms-overview-view">
      <div className="cms-overview-heading">
        <div>
          <p className="cms-eyebrow">Dashboard overview</p>
          <h2>Your farm at a glance</h2>
          <p>Review your public content and jump straight into what needs attention.</p>
        </div>
      </div>
      <div className="cms-stat-cards">
        <button type="button" className="cms-stat-card" onClick={() => onNavigate("products")}>
          <span className="cms-stat-icon is-green">
            <IconPackage />
          </span>
          <span className="cms-stat-copy">
            <span className="cms-stat-num">{products.length}</span>
            <span className="cms-stat-label">Farm Products</span>
            <span className="cms-stat-sub">Add, edit or remove</span>
          </span>
        </button>

        <button type="button" className="cms-stat-card" onClick={() => onNavigate("about")}>
          <span className="cms-stat-icon is-blue">
            <IconInfo />
          </span>
          <span className="cms-stat-copy">
            <span className="cms-stat-num">About Us</span>
            <span className="cms-stat-label">Page Content &amp; Photos</span>
            <span className="cms-stat-sub">Story, founder &amp; images</span>
          </span>
        </button>

        <button type="button" className="cms-stat-card" onClick={() => onNavigate("pages")}>
          <span className="cms-stat-icon is-blue">
            <IconInfo />
          </span>
          <span className="cms-stat-copy">
            <span className="cms-stat-num">Website Pages</span>
            <span className="cms-stat-label">Page copy &amp; hero images</span>
            <span className="cms-stat-sub">Home, services, contact &amp; more</span>
          </span>
        </button>

        <button type="button" className="cms-stat-card" onClick={() => onNavigate("inquiries")}>
          <span className="cms-stat-icon is-green">
            <IconInbox />
          </span>
          <span className="cms-stat-copy">
            <span className="cms-stat-num">{inquiries.length}</span>
            <span className="cms-stat-label">Total Inquiries</span>
            {newInquiries.length > 0 && (
              <span className="cms-stat-highlight">{newInquiries.length} new awaiting reply</span>
            )}
          </span>
        </button>

        <button type="button" className="cms-stat-card" onClick={() => onNavigate("faqs")}>
          <span className="cms-stat-icon is-gold">
            <IconHelpCircle />
          </span>
          <span className="cms-stat-copy">
            <span className="cms-stat-num">{faqs.length}</span>
            <span className="cms-stat-label">Published FAQs</span>
            <span className="cms-stat-sub">Live on site</span>
          </span>
        </button>

        <button type="button" className="cms-stat-card" onClick={() => onNavigate("metrics")}>
          <span className="cms-stat-icon is-blue">
            <IconTrendingUp />
          </span>
          <span className="cms-stat-copy">
            <span className="cms-stat-num">{metrics.length}</span>
            <span className="cms-stat-label">Impact Metrics</span>
            <span className="cms-stat-sub">Displayed on About</span>
          </span>
        </button>

        <button type="button" className="cms-stat-card" onClick={() => onNavigate("settings")}>
          <span className="cms-stat-icon is-slate">
            <IconBuilding />
          </span>
          <span className="cms-stat-copy">
            <span className="cms-stat-num">Active</span>
            <span className="cms-stat-label">Business Info</span>
            <span className="cms-stat-sub">{settings.phone_primary}</span>
          </span>
        </button>
      </div>

      <div className="cms-quick-actions-bar">
        <h3>Quick Actions</h3>
        <div className="cms-quick-actions-grid">
          <button type="button" className="cms-quick-btn" onClick={() => onNavigate("products")}>
            <IconPackage /> Manage Products &amp; Photos
          </button>
          <button type="button" className="cms-quick-btn" onClick={() => onNavigate("about")}>
            <IconInfo /> Edit About Page &amp; Photos
          </button>
          <button type="button" className="cms-quick-btn" onClick={() => onNavigate("pages")}>
            <IconInfo /> Edit Other Website Pages
          </button>
          <button type="button" className="cms-quick-btn" onClick={() => onNavigate("settings")}>
            <IconEdit /> Edit Business &amp; Hours
          </button>
          <button type="button" className="cms-quick-btn" onClick={() => onNavigate("faqs")}>
            <IconHelpCircle /> Add or Edit FAQs
          </button>
          <button type="button" className="cms-quick-btn" onClick={() => onNavigate("metrics")}>
            <IconTrendingUp /> Update Impact Metrics
          </button>
          <Link href="/admin/gallery" className="cms-quick-btn">
            <IconGallery /> Manage Gallery Photos ↗
          </Link>
          <Link href="/" target="_blank" className="cms-quick-btn is-public">
            <IconEye /> Open Public Website ↗
          </Link>
        </div>
      </div>

      {newInquiries.length > 0 && (
        <div className="cms-overview-alerts">
          <div className="cms-overview-alert-head">
            <h3>Recent Customer Inquiries Requiring Attention</h3>
            <button type="button" className="cms-link-action" onClick={() => onNavigate("inquiries")}>
              View All ({inquiries.length}) →
            </button>
          </div>
          <div className="cms-inquiry-mini-list">
            {newInquiries.slice(0, 3).map((item) => (
              <div key={item.id} className="cms-inquiry-mini-row">
                <div>
                  <span className="cms-status cms-status-new">New</span>
                  <strong>{item.name}</strong> · <span className="cms-mini-sub">{item.subject}</span>
                </div>
                <div className="cms-mini-actions">
                  <a
                    href={`https://wa.me/${item.phone.replace(/\D/g, "")}?text=Hello%20${encodeURIComponent(item.name)},%20thank%20you%20for%20contacting%20Favosa%20Farms.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cms-mini-wa"
                  >
                    <IconWhatsApp /> Reply on WhatsApp
                  </a>
                  <button type="button" className="cms-mini-view" onClick={() => onNavigate("inquiries")}>
                    Manage
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ═════════════════════════════════════════════
   2. BUSINESS SETTINGS & LIVE PREVIEW
═════════════════════════════════════════════ */
function SettingsSection({ settings }: { settings: BusinessSettings }) {
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [state, action, isPending] = useActionState(saveBusinessSettings, initialState);

  // Live preview form tracking
  const [liveData, setLiveData] = useState({
    phonePrimary: settings.phone_primary,
    phoneSecondary: settings.phone_secondary,
    whatsappPhone: settings.whatsapp_phone,
    email: settings.email,
    streetAddress: settings.street_address,
    addressLocality: settings.address_locality,
    postalCode: settings.postal_code,
    addressRegion: settings.address_region,
    weekdayHours: settings.weekday_hours,
    saturdayHours: settings.saturday_hours,
    sundayHours: settings.sunday_hours,
  });

  return (
    <section className="cms-section-container">
      <SectionControls
        eyebrow="Configuration"
        title="Business Details & Operating Hours"
        description="Update your verified farm contact information and preview how it displays across the website."
        viewMode={viewMode}
        onViewChange={setViewMode}
      />

      <div className={`cms-workspace-grid cms-workspace--${viewMode}`}>
        {/* Editor Form */}
        {(viewMode === "split" || viewMode === "edit") && (
          <div className="cms-editor-pane">
            <div className="cms-pane-badge">
              <IconEdit /> Editor Mode
            </div>
            <form action={action} className="cms-form-grid">
              <label>
                Primary phone
                <input
                  defaultValue={settings.phone_primary}
                  maxLength={40}
                  name="phone_primary"
                  required
                  onChange={(e) => setLiveData((prev) => ({ ...prev, phonePrimary: e.target.value }))}
                />
              </label>

              <label>
                Secondary phone
                <input
                  defaultValue={settings.phone_secondary}
                  maxLength={40}
                  name="phone_secondary"
                  onChange={(e) => setLiveData((prev) => ({ ...prev, phoneSecondary: e.target.value }))}
                />
              </label>

              <label>
                WhatsApp number (country code &amp; digits)
                <input
                  defaultValue={settings.whatsapp_phone}
                  maxLength={24}
                  name="whatsapp_phone"
                  required
                  onChange={(e) => setLiveData((prev) => ({ ...prev, whatsappPhone: e.target.value }))}
                />
              </label>

              <label>
                Public email
                <input
                  defaultValue={settings.email}
                  maxLength={254}
                  name="email"
                  required
                  type="email"
                  onChange={(e) => setLiveData((prev) => ({ ...prev, email: e.target.value }))}
                />
              </label>

              <label className="cms-field-wide">
                Street address
                <input
                  defaultValue={settings.street_address}
                  maxLength={200}
                  name="street_address"
                  required
                  onChange={(e) => setLiveData((prev) => ({ ...prev, streetAddress: e.target.value }))}
                />
              </label>

              <label>
                City / locality
                <input
                  defaultValue={settings.address_locality}
                  maxLength={100}
                  name="address_locality"
                  required
                  onChange={(e) => setLiveData((prev) => ({ ...prev, addressLocality: e.target.value }))}
                />
              </label>

              <label>
                State / region
                <input
                  defaultValue={settings.address_region}
                  maxLength={100}
                  name="address_region"
                  required
                  onChange={(e) => setLiveData((prev) => ({ ...prev, addressRegion: e.target.value }))}
                />
              </label>

              <label>
                Postal code
                <input
                  defaultValue={settings.postal_code}
                  maxLength={20}
                  name="postal_code"
                  required
                  onChange={(e) => setLiveData((prev) => ({ ...prev, postalCode: e.target.value }))}
                />
              </label>

              <label>
                Weekday hours (Mon – Fri)
                <input
                  defaultValue={settings.weekday_hours}
                  maxLength={100}
                  name="weekday_hours"
                  required
                  onChange={(e) => setLiveData((prev) => ({ ...prev, weekdayHours: e.target.value }))}
                />
              </label>

              <label>
                Saturday hours
                <input
                  defaultValue={settings.saturday_hours}
                  maxLength={100}
                  name="saturday_hours"
                  required
                  onChange={(e) => setLiveData((prev) => ({ ...prev, saturdayHours: e.target.value }))}
                />
              </label>

              <label>
                Sunday hours
                <input
                  defaultValue={settings.sunday_hours}
                  maxLength={100}
                  name="sunday_hours"
                  required
                  onChange={(e) => setLiveData((prev) => ({ ...prev, sundayHours: e.target.value }))}
                />
              </label>

              <div className="cms-form-footer cms-field-wide">
                <ActionMessage state={state} />
                <button className="cms-primary-button" disabled={isPending} type="submit">
                  {isPending ? "Saving to database…" : "Save business details"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Live Public Display Preview */}
        {(viewMode === "split" || viewMode === "preview") && (
          <div className="cms-preview-pane">
            <div className="cms-preview-header">
              <span className="cms-preview-badge">
                <IconEye /> Public Display Preview (Live)
              </span>
              <span className="cms-preview-hint">Updates in real time as you edit</span>
            </div>

            <div className="cms-preview-canvas">
              {/* Preview 1: Contact Cards */}
              <div className="cms-preview-section-title">
                <span>1. Contact Page Cards Preview (UI04 Style)</span>
              </div>
              <div className="cms-preview-cards-row">
                <div className="cms-p-card">
                  <div className="cms-p-icon is-green"><IconWhatsApp /></div>
                  <h4>Chat on WhatsApp</h4>
                  <p>Quickest way to reach us.</p>
                  <span className="cms-p-link">https://wa.me/{liveData.whatsappPhone}</span>
                </div>

                <div className="cms-p-card">
                  <div className="cms-p-icon is-forest"><IconPhone /></div>
                  <h4>Call Us</h4>
                  <p>{liveData.phonePrimary}</p>
                  {liveData.phoneSecondary && <p>{liveData.phoneSecondary}</p>}
                </div>

                <div className="cms-p-card">
                  <div className="cms-p-icon is-forest"><IconMail /></div>
                  <h4>Email Us</h4>
                  <p>{liveData.email}</p>
                </div>

                <div className="cms-p-card">
                  <div className="cms-p-icon is-forest"><IconLocation /></div>
                  <h4>Visit Our Farm</h4>
                  <p>{liveData.streetAddress}</p>
                  <p>{liveData.addressLocality}, {liveData.addressRegion}</p>
                </div>

                <div className="cms-p-card">
                  <div className="cms-p-icon is-forest"><IconClock /></div>
                  <h4>Business Hours</h4>
                  <p>Mon – Fri: {liveData.weekdayHours}</p>
                  <p>Sat: {liveData.saturdayHours}</p>
                  <p>Sun: {liveData.sundayHours}</p>
                </div>
              </div>

              {/* Preview 2: Footer Contact Column */}
              <div className="cms-preview-section-title">
                <span>2. Website Footer Snippet Preview</span>
              </div>
              <div className="cms-preview-footer-box">
                <h5>CONTACT US</h5>
                <p><IconPhone /> {liveData.phonePrimary}</p>
                {liveData.phoneSecondary && <p><IconPhone /> {liveData.phoneSecondary}</p>}
                <p><IconMail /> {liveData.email}</p>
                <p><IconLocation /> {liveData.addressLocality}, {liveData.addressRegion}, Nigeria</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ═════════════════════════════════════════════
   3. FAQS SECTION & LIVE PREVIEW
═════════════════════════════════════════════ */
function FaqsSection({ faqs }: { faqs: Faq[] }) {
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [createState, createAction, isCreating] = useActionState(createFaq, initialState);

  return (
    <section className="cms-section-container">
      <SectionControls
        eyebrow="Public Content"
        title="Frequently Asked Questions (FAQs)"
        description="Add, update, or remove customer questions. Changes appear immediately on the FAQ and Contact pages."
        viewMode={viewMode}
        onViewChange={setViewMode}
      />

      <div className={`cms-workspace-grid cms-workspace--${viewMode}`}>
        {/* Editor Form */}
        {(viewMode === "split" || viewMode === "edit") && (
          <div className="cms-editor-pane">
            <div className="cms-pane-badge">
              <IconEdit /> Manage FAQs ({faqs.length})
            </div>

            <form action={createAction} className="cms-record-form cms-add-card">
              <h3>+ Add a New FAQ</h3>
              <label>
                Question
                <input maxLength={240} name="question" required placeholder="e.g. Do you deliver across Bayelsa State?" />
              </label>
              <label>
                Answer
                <textarea maxLength={5000} name="answer" required rows={3} placeholder="Provide a helpful, direct answer for customers..." />
              </label>
              <div className="cms-form-footer">
                <ActionMessage state={createState} />
                <button className="cms-primary-button" disabled={isCreating} type="submit">
                  {isCreating ? "Adding question…" : "Publish New FAQ"}
                </button>
              </div>
            </form>

            <div className="cms-record-list">
              <h3>Existing Questions</h3>
              {faqs.map((faq) => (
                <FaqItem faq={faq} key={faq.id} />
              ))}
              {faqs.length === 0 && <p className="cms-empty">No FAQs published yet.</p>}
            </div>
          </div>
        )}

        {/* Live Accordion Preview */}
        {(viewMode === "split" || viewMode === "preview") && (
          <div className="cms-preview-pane">
            <div className="cms-preview-header">
              <span className="cms-preview-badge">
                <IconEye /> Interactive Accordion Preview
              </span>
              <span className="cms-preview-hint">Test expanding and reading questions</span>
            </div>

            <div className="cms-preview-canvas">
              <div className="cms-preview-faq-wrap">
                <div className="pd-section-label">FREQUENTLY ASKED QUESTIONS</div>
                <div className="cms-preview-faq-list">
                  {faqs.map((faq) => (
                    <details className="pd-faq-item" key={faq.id}>
                      <summary className="pd-faq-summary">
                        {faq.question}
                        <span className="pd-faq-chevron" aria-hidden="true">›</span>
                      </summary>
                      <p className="pd-faq-answer">{faq.answer}</p>
                    </details>
                  ))}
                  {faqs.length === 0 && (
                    <p className="cms-empty-preview">Add your first question on the left to see the interactive preview.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function FaqItem({ faq }: { faq: Faq }) {
  const [editState, editAction, isSaving] = useActionState(updateFaq, initialState);
  const [deleteState, deleteAction, isDeleting] = useActionState(deleteFaq, initialState);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <article className="cms-record">
      {!isEditing ? (
        <div className="cms-record-summary-row">
          <div>
            <strong>{faq.question}</strong>
            <p>{faq.answer}</p>
          </div>
          <div className="cms-record-actions">
            <button type="button" className="cms-small-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <form action={deleteAction} className="cms-delete-inline">
              <input name="id" type="hidden" value={faq.id} />
              <button className="cms-danger-icon-btn" disabled={isDeleting} type="submit" title="Remove question">
                ✕
              </button>
            </form>
          </div>
        </div>
      ) : (
        <form action={editAction} className="cms-record-edit-form">
          <input name="id" type="hidden" value={faq.id} />
          <label>
            Question
            <input defaultValue={faq.question} maxLength={240} name="question" required />
          </label>
          <label>
            Answer
            <textarea defaultValue={faq.answer} maxLength={5000} name="answer" required rows={3} />
          </label>
          <div className="cms-record-edit-footer">
            <ActionMessage state={editState} />
            <div className="cms-btn-group">
              <button type="button" className="cms-secondary-button" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
              <button className="cms-primary-button" disabled={isSaving} type="submit">
                {isSaving ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </div>
        </form>
      )}
      <ActionMessage state={deleteState} />
    </article>
  );
}

/* ═════════════════════════════════════════════
   4. IMPACT METRICS SECTION & LIVE PREVIEW
═════════════════════════════════════════════ */
function MetricsSection({ metrics }: { metrics: AboutMetric[] }) {
  const [viewMode, setViewMode] = useState<ViewMode>("split");
  const [createState, createAction, isCreating] = useActionState(createMetric, initialState);

  return (
    <section className="cms-section-container">
      <SectionControls
        eyebrow="About Us Page"
        title="Farm Impact Metrics"
        description="Manage the key impact statistics displayed in the green banner on the About Us page."
        viewMode={viewMode}
        onViewChange={setViewMode}
      />

      <div className={`cms-workspace-grid cms-workspace--${viewMode}`}>
        {/* Editor Form */}
        {(viewMode === "split" || viewMode === "edit") && (
          <div className="cms-editor-pane">
            <div className="cms-pane-badge">
              <IconEdit /> Manage Metrics ({metrics.length})
            </div>

            <form action={createAction} className="cms-record-form cms-add-card">
              <h3>+ Add a New Impact Stat</h3>
              <label>
                Icon Symbol
                <select defaultValue="chicken" name="icon">
                  <option value="chicken">Broiler Poultry</option>
                  <option value="fish">Freshwater Catfish</option>
                  <option value="graduation">Farmer Education / Training</option>
                  <option value="farm">Farm Operations</option>
                  <option value="heart">Families &amp; Community</option>
                </select>
              </label>

              <label>
                Value (e.g. 50,000+)
                <input maxLength={80} name="value" required placeholder="50,000+" />
              </label>

              <label className="cms-field-wide">
                Label / Description
                <input maxLength={120} name="label" required placeholder="Broilers Raised Responsibly" />
              </label>

              <div className="cms-form-footer cms-field-wide">
                <ActionMessage state={createState} />
                <button className="cms-primary-button" disabled={isCreating} type="submit">
                  {isCreating ? "Adding stat…" : "Publish Metric"}
                </button>
              </div>
            </form>

            <div className="cms-record-list">
              <h3>Active Metrics</h3>
              {metrics.map((metric) => (
                <MetricItem metric={metric} key={metric.id} />
              ))}
              {metrics.length === 0 && <p className="cms-empty">No impact metrics created yet.</p>}
            </div>
          </div>
        )}

        {/* Live About Page Impact Banner Preview */}
        {(viewMode === "split" || viewMode === "preview") && (
          <div className="cms-preview-pane">
            <div className="cms-preview-header">
              <span className="cms-preview-badge">
                <IconEye /> Live About Page Banner Preview
              </span>
              <span className="cms-preview-hint">Matches UI03 design</span>
            </div>

            <div className="cms-preview-canvas">
              <div className="cms-preview-impact-box">
                <p className="cms-preview-impact-kicker">✦ Our impact so far ✦</p>
                <div className="cms-preview-impact-grid">
                  {metrics.map((item) => (
                    <div className="cms-p-impact-item" key={item.id}>
                      <div className="cms-p-impact-circle">
                        <MetricSymbol name={item.icon} />
                      </div>
                      <div className="cms-p-impact-val">{item.value}</div>
                      <div className="cms-p-impact-lbl">{item.label}</div>
                    </div>
                  ))}
                  {metrics.length === 0 && (
                    <p className="cms-empty-preview">Add your first metric on the left to see the live banner preview.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function MetricItem({ metric }: { metric: AboutMetric }) {
  const [editState, editAction, isSaving] = useActionState(updateMetric, initialState);
  const [deleteState, deleteAction, isDeleting] = useActionState(deleteMetric, initialState);
  const [isEditing, setIsEditing] = useState(false);

  return (
    <article className="cms-record">
      {!isEditing ? (
        <div className="cms-record-summary-row">
          <div className="cms-metric-summary-info">
            <div className="cms-metric-icon-bubble">
              <MetricSymbol name={metric.icon} />
            </div>
            <div>
              <strong>{metric.value}</strong>
              <p>{metric.label}</p>
            </div>
          </div>
          <div className="cms-record-actions">
            <button type="button" className="cms-small-btn" onClick={() => setIsEditing(true)}>
              Edit
            </button>
            <form action={deleteAction} className="cms-delete-inline">
              <input name="id" type="hidden" value={metric.id} />
              <button className="cms-danger-icon-btn" disabled={isDeleting} type="submit" title="Remove stat">
                ✕
              </button>
            </form>
          </div>
        </div>
      ) : (
        <form action={editAction} className="cms-metric-edit-form">
          <input name="id" type="hidden" value={metric.id} />
          <div className="cms-form-grid">
            <label>
              Value
              <input defaultValue={metric.value} maxLength={80} name="value" required />
            </label>
            <label>
              Label
              <input defaultValue={metric.label} maxLength={120} name="label" required />
            </label>
          </div>
          <div className="cms-record-edit-footer">
            <ActionMessage state={editState} />
            <div className="cms-btn-group">
              <button type="button" className="cms-secondary-button" onClick={() => setIsEditing(false)}>
                Cancel
              </button>
              <button className="cms-primary-button" disabled={isSaving} type="submit">
                {isSaving ? "Saving…" : "Save Metric"}
              </button>
            </div>
          </div>
        </form>
      )}
      <ActionMessage state={deleteState} />
    </article>
  );
}

/* ═════════════════════════════════════════════
   5. INQUIRIES INBOX SECTION
═════════════════════════════════════════════ */
function InquiriesSection({ inquiries }: { inquiries: Inquiry[] }) {
  const [filter, setFilter] = useState<"all" | "new" | "contacted" | "closed">("all");
  const filtered = inquiries.filter((i) => (filter === "all" ? true : i.status === filter));

  const counts = {
    all: inquiries.length,
    new: inquiries.filter((i) => i.status === "new").length,
    contacted: inquiries.filter((i) => i.status === "contacted").length,
    closed: inquiries.filter((i) => i.status === "closed").length,
  };

  return (
    <section className="cms-section-container">
      <div className="cms-section-controls">
        <div>
          <p className="cms-eyebrow">Customer Communication</p>
          <h2>Customer Inquiries &amp; Consultations</h2>
          <p className="cms-section-desc">
            Direct customer messages from the contact form and consultation booking flows.
          </p>
        </div>
        <div className="cms-filter-pills" role="tablist">
          <button
            type="button"
            className={`cms-filter-pill${filter === "all" ? " is-active" : ""}`}
            onClick={() => setFilter("all")}
          >
            All ({counts.all})
          </button>
          <button
            type="button"
            className={`cms-filter-pill${filter === "new" ? " is-active" : ""}`}
            onClick={() => setFilter("new")}
          >
            New ({counts.new})
          </button>
          <button
            type="button"
            className={`cms-filter-pill${filter === "contacted" ? " is-active" : ""}`}
            onClick={() => setFilter("contacted")}
          >
            Contacted ({counts.contacted})
          </button>
          <button
            type="button"
            className={`cms-filter-pill${filter === "closed" ? " is-active" : ""}`}
            onClick={() => setFilter("closed")}
          >
            Closed ({counts.closed})
          </button>
        </div>
      </div>

      <div className="cms-inquiry-deck">
        {filtered.map((inquiry) => (
          <InquiryCard inquiry={inquiry} key={inquiry.id} />
        ))}
        {filtered.length === 0 && (
          <div className="cms-empty-inbox">
            <IconInbox />
            <p>No inquiries found matching &quot;{filter}&quot;.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function InquiryCard({ inquiry }: { inquiry: Inquiry }) {
  const [state, action, isPending] = useActionState(updateInquiryStatus, initialState);
  const cleanPhone = inquiry.phone.replace(/\D/g, "");

  return (
    <article className={`cms-inquiry-card cms-inquiry-status--${inquiry.status}`}>
      <div className="cms-inquiry-top">
        <div className="cms-inquiry-tags">
          <span className={`cms-status cms-status-${inquiry.status}`}>{inquiry.status.toUpperCase()}</span>
          <span className="cms-inquiry-source">
            {inquiry.source === "consultation" ? "📅 Consultation Booking" : "✉️ Contact Form"}
          </span>
        </div>
        <time dateTime={inquiry.created_at} className="cms-inquiry-time">
          {new Date(inquiry.created_at).toLocaleDateString(undefined, {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
      </div>

      <h3 className="cms-inquiry-subject">{inquiry.subject}</h3>
      <p className="cms-inquiry-body">{inquiry.message}</p>

      <div className="cms-inquiry-footer">
        <div className="cms-customer-meta">
          <strong>{inquiry.name}</strong>
          <div className="cms-contact-action-links">
            <a href={`tel:${inquiry.phone}`} className="cms-action-chip">
              <IconPhone /> {inquiry.phone}
            </a>
            {cleanPhone.length >= 10 && (
              <a
                href={`https://wa.me/${cleanPhone}?text=Hello%20${encodeURIComponent(inquiry.name)},%20thank%20you%20for%20contacting%20Favosa%20Farms.`}
                target="_blank"
                rel="noopener noreferrer"
                className="cms-action-chip is-wa"
              >
                <IconWhatsApp /> WhatsApp Reply
              </a>
            )}
            {inquiry.email && (
              <a href={`mailto:${inquiry.email}?subject=Re:%20${encodeURIComponent(inquiry.subject)}`} className="cms-action-chip">
                <IconMail /> {inquiry.email}
              </a>
            )}
          </div>
        </div>

        <form action={action} className="cms-status-changer">
          <input name="id" type="hidden" value={inquiry.id} />
          <label>
            Update status:
            <select defaultValue={inquiry.status} name="status">
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="closed">Closed</option>
            </select>
          </label>
          <button className="cms-secondary-button" disabled={isPending} type="submit">
            {isPending ? "Saving…" : "Update"}
          </button>
          <ActionMessage state={state} />
        </form>
      </div>
    </article>
  );
}

function FeedbacksSection({
  feedbacks,
  tableReady,
}: {
  feedbacks: Inquiry[];
  tableReady: boolean;
}) {
  return (
    <section className="cms-section-container">
      <div className="cms-section-controls">
        <div>
          <p className="cms-eyebrow">Customer Communication</p>
          <h2>Customer Feedback</h2>
          <p className="cms-section-desc">
            Review feedback and publish only submissions with the customer&apos;s permission.
          </p>
        </div>
      </div>

      {!tableReady && (
        <div className="cms-migration-banner" role="alert">
          <strong>Setup required in Supabase:</strong> Run{" "}
          <code>supabase/migrations/20261207140000_admin_content_workflows.sql</code> to enable feedback review and publishing.
        </div>
      )}

      <div className="cms-feedback-list">
        {feedbacks.map((feedback) => (
          <FeedbackCard feedback={feedback} key={feedback.id} />
        ))}
        {tableReady && feedbacks.length === 0 && (
          <div className="cms-empty-inbox">
            <IconHelpCircle />
            <p>No feedback submissions yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function FeedbackCard({ feedback }: { feedback: Inquiry }) {
  const [state, action, isPending] = useActionState(setFeedbackPublication, initialState);

  return (
    <article className="cms-feedback-card">
      <div className="cms-feedback-heading">
        <div>
          <span className={`cms-article-status${feedback.is_published ? " is-published" : ""}`}>
            {feedback.is_published ? "Published" : "Pending review"}
          </span>
          <h3>{feedback.name}</h3>
          <time dateTime={feedback.created_at}>
            {new Date(feedback.created_at).toLocaleDateString(undefined, {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </time>
        </div>
        <form action={action}>
          <input name="id" type="hidden" value={feedback.id} />
          <input
            name="is_published"
            type="hidden"
            value={feedback.is_published ? "false" : "true"}
          />
          <button
            className={feedback.is_published ? "cms-secondary-button" : "cms-primary-button"}
            disabled={isPending || (!feedback.publication_consent && !feedback.is_published)}
            type="submit"
          >
            {isPending ? "Saving…" : feedback.is_published ? "Unpublish" : "Publish"}
          </button>
        </form>
      </div>
      <blockquote>{feedback.message}</blockquote>
      <p className="cms-feedback-consent">
        {feedback.publication_consent
          ? "Customer consented to public display."
          : "Customer has not given permission to publish this feedback."}
      </p>
      {state.message && (
        <p
          aria-live={state.success ? "polite" : "assertive"}
          className={`cms-action-message${state.success ? " is-success" : " is-error"}`}
          role={state.success ? "status" : "alert"}
        >
          {state.message}
        </p>
      )}
    </article>
  );
}

/* ═════════════════════════════════════════════
   MAIN CMS DASHBOARD CONTAINER
═════════════════════════════════════════════ */
export default function CmsDashboard({
  aboutContent,
  aboutTableReady,
  pageContent,
  pageContentTableReady,
  staticSeoPages,
  staticSeoTableReady,
  faqs,
  inquiries,
  feedbacks,
  feedbackTableReady,
  knowledgeArticles,
  knowledgeArticlesTableReady,
  metrics,
  products,
  productsTableReady,
  productOfferInventory,
  productOfferInventoryTableReady,
  settings,
}: {
  aboutContent: AboutContent;
  aboutTableReady: boolean;
  pageContent: Record<SitePageSlug, SitePageContent>;
  pageContentTableReady: boolean;
  staticSeoPages: import("../../lib/pageSeo").StaticSeoPage[];
  staticSeoTableReady: boolean;
  faqs: Faq[];
  inquiries: Inquiry[];
  feedbacks: Inquiry[];
  feedbackTableReady: boolean;
  knowledgeArticles: KnowledgeArticle[];
  knowledgeArticlesTableReady: boolean;
  metrics: AboutMetric[];
  products: CmsProduct[];
  productsTableReady: boolean;
  productOfferInventory: ProductOfferInventory;
  productOfferInventoryTableReady: boolean;
  settings: BusinessSettings;
}) {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [tabHistory, setTabHistory] = useState<AdminTab[]>([]);
  const newCount = inquiries.filter((i) => i.status === "new").length;

  function navigateTab(next: AdminTab) {
    if (next === activeTab) return;
    setTabHistory((prev) => [...prev, activeTab]);
    setActiveTab(next);
  }

  function stepBackTab() {
    if (tabHistory.length === 0) return;
    const prevTab = tabHistory[tabHistory.length - 1];
    setTabHistory((prev) => prev.slice(0, -1));
    setActiveTab(prevTab);
  }

  return (
    <div className="cms-dashboard-app">
      {/* ── Sectioned Top Navigation Bar ── */}
      <nav aria-label="Admin Navigation" className="cms-nav-tabs">
        {tabHistory.length > 0 ? (
          <button
            type="button"
            className="cms-nav-back-pill"
            onClick={stepBackTab}
            title="Return to previous dashboard section"
            aria-label="Return to previous dashboard section"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
        ) : (
          <BackNavButton className="cms-nav-back-pill--compact" fallbackHref="/" label="Back" />
        )}

        <button
          type="button"
          className={`cms-tab-item${activeTab === "overview" ? " is-active" : ""}`}
          onClick={() => navigateTab("overview")}
        >
          <IconDashboard />
          <span>Overview</span>
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "products" ? " is-active" : ""}`}
          onClick={() => navigateTab("products")}
        >
          <IconPackage />
          <span>Products</span>
          <span className="cms-tab-count">{products.length}</span>
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "about" ? " is-active" : ""}`}
          onClick={() => navigateTab("about")}
        >
          <IconInfo />
          <span>About Page</span>
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "pages" ? " is-active" : ""}`}
          onClick={() => navigateTab("pages")}
        >
          <IconInfo />
          <span>Other Pages</span>
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "seo" ? " is-active" : ""}`}
          onClick={() => navigateTab("seo")}
        >
          <IconInfo />
          <span>SEO Settings</span>
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "blog" ? " is-active" : ""}`}
          onClick={() => navigateTab("blog")}
        >
          <IconInfo />
          <span>Blog</span>
          <span className="cms-tab-count">{knowledgeArticles.length}</span>
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "settings" ? " is-active" : ""}`}
          onClick={() => navigateTab("settings")}
        >
          <IconBuilding />
          <span>Business Details</span>
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "faqs" ? " is-active" : ""}`}
          onClick={() => navigateTab("faqs")}
        >
          <IconHelpCircle />
          <span>FAQs</span>
          <span className="cms-tab-count">{faqs.length}</span>
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "metrics" ? " is-active" : ""}`}
          onClick={() => navigateTab("metrics")}
        >
          <IconTrendingUp />
          <span>Impact Metrics</span>
          <span className="cms-tab-count">{metrics.length}</span>
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "inquiries" ? " is-active" : ""}`}
          onClick={() => navigateTab("inquiries")}
        >
          <IconInbox />
          <span>Enquiries</span>
          {newCount > 0 && <span className="cms-tab-pill-alert">{newCount}</span>}
        </button>

        <button
          type="button"
          className={`cms-tab-item${activeTab === "feedback" ? " is-active" : ""}`}
          onClick={() => navigateTab("feedback")}
        >
          <IconHelpCircle />
          <span>Feedback</span>
          <span className="cms-tab-count">{feedbacks.length}</span>
        </button>

        <Link href="/admin/gallery" className="cms-tab-item cms-tab-link">
          <IconGallery />
          <span>Manage Gallery ↗</span>
        </Link>

        <div className="cms-nav-tabs-spacer" />

        <form action={signOutCms} className="cms-tab-signout-form">
          <button className="cms-tab-signout-btn" type="submit">
            <IconSignOut />
            <span>Sign out</span>
          </button>
        </form>
      </nav>

      {/* ── Active Section Render ── */}
      <div className="cms-main-content">
        {activeTab === "overview" && (
          <OverviewSection
            faqs={faqs}
            inquiries={inquiries}
            metrics={metrics}
            products={products}
            settings={settings}
            onNavigate={navigateTab}
          />
        )}

        {activeTab === "products" && (
          <ProductsManager
            products={products}
            tableReady={productsTableReady}
            productOfferInventory={productOfferInventory}
            productOfferInventoryTableReady={productOfferInventoryTableReady}
          />
        )}

        {activeTab === "about" && (
          <AboutManager
            initialContent={aboutContent}
            metrics={metrics}
            tableReady={aboutTableReady}
          />
        )}

        {activeTab === "pages" && (
          <SitePagesManager
            initialContent={pageContent}
            tableReady={pageContentTableReady}
          />
        )}

        {activeTab === "seo" && (
          <PageSeoManager
            articles={knowledgeArticles}
            articlesTableReady={knowledgeArticlesTableReady}
            products={products}
            productsTableReady={productsTableReady}
            staticPages={staticSeoPages}
            staticTableReady={staticSeoTableReady}
          />
        )}

        {activeTab === "blog" && (
          <ArticlesManager
            articles={knowledgeArticles}
            tableReady={knowledgeArticlesTableReady}
          />
        )}

        {activeTab === "settings" && <SettingsSection settings={settings} />}

        {activeTab === "faqs" && <FaqsSection faqs={faqs} />}

        {activeTab === "metrics" && <MetricsSection metrics={metrics} />}

        {activeTab === "inquiries" && <InquiriesSection inquiries={inquiries} />}

        {activeTab === "feedback" && (
          <FeedbacksSection feedbacks={feedbacks} tableReady={feedbackTableReady} />
        )}
      </div>
    </div>
  );
}

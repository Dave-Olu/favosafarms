import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "../../../components/Breadcrumb";
import PuppyOrderButton from "../../../components/PuppyOrderButton";
import ProductViewTracker from "../../../components/ProductViewTracker";
import {
  getWhyIcon,
  IconHeart,
  ProductLeafAccent as LeafAccent,
  ProductWhyChoose,
} from "../../../components/ProductWhyChoose";
import {
  formatPhoneForLink,
  formatWhatsappNumber,
  getBusinessSettings,
  getProductBySlug,
} from "../../../lib/cms";
import { pageSeoToMetadata } from "../../../lib/pageSeo";
import { isSupabaseConfigured } from "../../../lib/supabase/env";

type ProductPageProps = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return product
    ? pageSeoToMetadata(product, `/products/${product.slug}`)
    : {};
}

function IconWhatsApp() {
  return (
    <svg aria-hidden="true" className="pd-btn-icon" viewBox="0 0 24 24" fill="none">
      <path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9A8.4 8.4 0 1 1 20.5 11.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.4 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1.1.6-1.8.5-1-.1-2.3-.7-3.7-1.9-1.2-1-2.1-2.4-2.3-3.5-.2-.8 0-1.5.5-2.1Z" fill="currentColor" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg aria-hidden="true" className="pd-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7.2 3.5h2.5l1.2 4-1.8 1.8a15 15 0 0 0 5.6 5.6l1.8-1.8 4 1.2v2.5c0 1.2-1 2.2-2.2 2.2A16.3 16.3 0 0 1 5 5.7c0-1.2 1-2.2 2.2-2.2Z" />
    </svg>
  );
}

function IconGrid() {
  return (
    <svg aria-hidden="true" className="pd-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
    </svg>
  );
}

function OrderOptionIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg aria-hidden="true" className="pd-order-opt-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg aria-hidden="true" className="pd-order-opt-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2v20M6 2v7a3 3 0 0 0 6 0V2M9 12v10" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" className="pd-order-opt-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3m-4 12H21l-3-6H8v6Zm0 0H6" />
      <circle cx="7.5" cy="17.5" r="2.5" />
      <circle cx="17.5" cy="17.5" r="2.5" />
    </svg>
  );
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, business] = await Promise.all([
    getProductBySlug(slug),
    getBusinessSettings(),
  ]);

    if (
    !product ||
    product.is_coming_soon ||
    /coming soon|unavailable|not available/i.test(product.availability)
  ) {
    notFound();
  }
    const isSoon =
    product.is_coming_soon ||
    /coming soon|unavailable|not available/i.test(product.availability);
  const whatsappPhone = formatWhatsappNumber(business.whatsapp_phone);
  const telHref = `tel:${formatPhoneForLink(business.phone_primary)}`;
  const waText = encodeURIComponent(`Hello Favosa Farms, I would like to enquire about ${product.name}.`);
  const waHref = `https://wa.me/${whatsappPhone}?text=${waText}`;
  return (
    <main id="top" className="pd-page">
      {isSupabaseConfigured() && <ProductViewTracker slug={product.slug} />}

      {/* ── HERO SECTION ── */}
      <section className="pd-hero-split">
        <div className="wrap pd-hero-container">
            <div className="pd-hero-left">
              <Breadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Products", href: "/products" },
                  { label: product.name },
                ]}
                variant="dark"
              />

              <h1 className="pd-hero-title">{product.name}</h1>
              <p className="pd-hero-tagline">{product.tagline}</p>
              <p className="pd-hero-desc">{product.description}</p>

              <div className="pd-hero-actions">
                {!isSoon ? (
                  <>
                    <a href={waHref} className="pd-btn-wa" target="_blank" rel="noopener noreferrer">
                      <IconWhatsApp />
                      ORDER NOW
                    </a>
                    <Link href="/products" className="pd-btn-outline">
                      <IconGrid />
                      MORE PRODUCTS
                    </Link>
                  </>
                ) : (
                  <a href={waHref} className="pd-btn-wa" target="_blank" rel="noopener noreferrer">
                    <IconWhatsApp />
                    Register Interest
                  </a>
                )}
              </div>
            </div>

            <div className="pd-hero-right">
              <div className="pd-hero-media-wrapper">
                {product.image ? (
                <div className="pd-hero-img-box">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    priority
                    sizes="(max-width: 900px) 100vw, 540px"
                    className="pd-hero-main-img"
                    unoptimized={product.image.startsWith("http")}
                  />
                </div>
                ) : null}

                {!isSoon && (
                  <div className="pd-trust-card">
                    {(product.trust_highlights.length > 0 ? product.trust_highlights : [
                      "No Harmful Drugs",
                      "Balanced Nutrition",
                      "Clean Environment",
                      "Proper Management",
                      "Healthy Products",
                    ]).map((highlight) => (
                      <div className="pd-trust-item" key={highlight}>
                        {getWhyIcon(highlight)}
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
        </div>
      </section>

      {/* ── WHY CHOOSE OUR PRODUCT? ── */}
      {product.slug !== "broilers" && product.why_choose.length > 0 && (
        <ProductWhyChoose
          items={product.why_choose}
          title={`Why Choose Our ${product.name}?`}
        />
      )}

      {/* ── OUR RAISING PROCESS ── */}
      {product.raising_process.length > 0 && (
        <section className="pd-process-section">
          <div className="wrap">
            <h2 className="pd-section-label">Our Raising Process</h2>
            <LeafAccent />
            <div className="pd-process-track">
              {product.raising_process.map((step, i) => (
                <div className="pd-process-step" key={`${step.step}-${step.title}`}>
                  <div className="pd-process-img-wrap">
                    {step.image ? (
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        sizes="140px"
                        className="pd-process-img"
                        unoptimized={step.image.startsWith("http")}
                      />
                    ) : (
                      <div className="pd-process-img-placeholder" aria-hidden="true" />
                    )}
                    <span className="pd-process-num">{step.step}</span>
                  </div>
                  {i < product.raising_process.length - 1 && (
                    <div className="pd-process-arrow" aria-hidden="true">›</div>
                  )}
                  <div className="pd-process-copy">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── GALLERY & ORDER PANEL ── */}
      {(product.gallery_images.length > 0 ||
        product.order_options.length > 0 ||
        product.slug === "dogs") && (
        <section className="pd-gallery-order-section">
          <div className="wrap pd-gallery-order-grid">

            {/* Left: Gallery */}
            {product.gallery_images.length > 0 && (
              <div className="pd-gallery-block">
                <h2 className="pd-section-label">Gallery</h2>
                <LeafAccent />
                <div
                  className={`pd-gallery-grid${product.gallery_images.length === 1 ? " pd-gallery-grid--single" : ""}`}
                >
                  {product.gallery_images.slice(0, 6).map((img, index) => (
                    <div className="pd-gallery-tile" key={`${img.src}-${index}`}>
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="(max-width: 760px) 45vw, 220px"
                        className={`pd-gallery-img${img.crop ? ` pd-gallery-img--${img.crop}` : ""}`}
                        unoptimized={img.src.startsWith("http")}
                      />
                    </div>
                  ))}
                </div>
                {product.slug === "dogs" ? (
                  <PuppyOrderButton />
                ) : (
                  <Link href="/gallery" className="pd-gallery-cta">
                    VIEW MORE PHOTOS &amp; VIDEOS
                  </Link>
                )}
              </div>
            )}

            {/* Right: Order Panel */}
            {(product.order_options.length > 0 || product.slug === "dogs") && (
              <div className="pd-order-panel">
                <h2 className="pd-section-label">
                  {product.slug === "dogs" ? "Enquire About Our Dogs" : `Order Our ${product.name}`}
                </h2>
                <LeafAccent />
                <p className="pd-order-desc">
                  {product.slug === "dogs"
                    ? "Talk with our team about current availability, care requirements and whether a dog is the right fit for your home."
                    : `Contact our team to confirm current ${product.name.toLowerCase()} availability and discuss quantities and delivery for your needs.`}
                </p>
                <ul className="pd-order-options">
                  {product.slug === "dogs"
                    ? product.benefits.map((benefit) => (
                        <li key={benefit}>
                          <IconHeart />
                          <span>{benefit}</span>
                        </li>
                      ))
                    : product.order_options.map((opt, idx) => (
                        <li key={opt}>
                          <OrderOptionIcon index={idx} />
                          <span>{opt}</span>
                        </li>
                      ))}
                </ul>
                <div className="pd-order-buttons">
                  <a href={waHref} className="pd-btn-wa pd-btn-wa--full" target="_blank" rel="noopener noreferrer">
                    <IconWhatsApp />
                    CHAT ON WHATSAPP
                  </a>
                  <a href={telHref} className="pd-btn-call">
                    <IconPhone />
                    CALL US NOW
                  </a>
                </div>
                <p className="pd-order-note">We respond quickly and are here to serve you.</p>
              </div>
            )}

          </div>
        </section>
      )}

      {/* ── FAQ & CUSTOMER REVIEW ── */}
      {product.faqs.length > 0 || product.customer_review ? (
        <section className="pd-faq-promise-section">
          <div
            className={`wrap pd-faq-promise-grid${product.customer_review ? "" : " pd-faq-promise-grid--single"}`}
          >

            {/* Left: FAQ Accordion */}
            {product.faqs.length > 0 && (
              <div className="pd-faq-block">
                <h2 className="pd-section-label">Frequently Asked Questions</h2>
                <LeafAccent />
                <div className="pd-faq-list">
                  {product.faqs.map((faq) => (
                    <details className="pd-faq-item" key={faq.question}>
                      <summary className="pd-faq-summary">
                        {faq.question}
                        <span className="pd-faq-chevron" aria-hidden="true">›</span>
                      </summary>
                      <p className="pd-faq-answer">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </div>
            )}

            {/* Right: Customer Review */}
            {product.customer_review ? (
              <div className="pd-review-card">
                <div className="pd-review-icon" aria-hidden="true">
                  <IconHeart />
                </div>
                <h3>Customer review</h3>
                <blockquote className="pd-review-quote">
                  “{product.customer_review.quote}”
                </blockquote>
                <p className="pd-review-author">
                  — {product.customer_review.name}
                  {product.customer_review.context ? `, ${product.customer_review.context}` : ""}
                </p>
              </div>
            ) : null}

          </div>
        </section>
      ) : null}

    </main>
  );
}

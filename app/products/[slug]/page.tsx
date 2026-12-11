import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "../../../components/Breadcrumb";
import PoultryHeroSlider from "../../../components/PoultryHeroSlider";
import PuppyOrderButton from "../../../components/PuppyOrderButton";
import {
  formatPhoneForLink,
  formatWhatsappNumber,
  getBusinessSettings,
  getProductBySlug,
  getProducts,
} from "../../../lib/cms";
import { formatInlineText, formatTextBlocks } from "../../../lib/richText";
import { pageSeoToMetadata } from "../../../lib/pageSeo";

type ProductPageProps = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

const poultrySlugs = [
  "broilers",
  "turkey",
  "layers",
  "quail",
  "eggs",
  "quail-eggs",
] as const;

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  return product
    ? pageSeoToMetadata(product, `/products/${product.slug}`)
    : {};
}

/* ── Leaf Accent Motif ── */
function LeafAccent() {
  return (
    <div className="section-leaf-accent" aria-hidden="true">
      <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
        <path d="M12 2C6.5 2 2 6.5 2 12c3.5 0 7-1.5 9-4.5 2 3 5.5 4.5 9 4.5 0-5.5-4.5-10-10-10Z" fill="#16964F" />
        <path d="M12 2v10" stroke="#0B3D28" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

/* ── SVG Icons ── */
function IconShieldCheck() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function IconLeaf() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 17 4.5s-.5 1.5-1.6 7.2A7 7 0 0 1 11 20Z" />
      <path d="M11 20v-7" />
    </svg>
  );
}

function IconCleanBarn() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />
    </svg>
  );
}

function IconFarmer() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="4" />
      <path d="M5.5 21v-2a6.5 6.5 0 0 1 13 0v2" />
      <path d="m15 11 2 2 4-4" />
    </svg>
  );
}

function IconHeart() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function IconMedal() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="m8.2 13.8-3.2 7.2 7-3 7 3-3.2-7.2" />
    </svg>
  );
}

function IconFamily() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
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

function getWhyIcon(title: string) {
  const t = title.toLowerCase();
  if (t.includes("safe") || t.includes("healthy")) return <IconShieldCheck />;
  if (t.includes("feed") || t.includes("nutrition")) return <IconLeaf />;
  if (t.includes("clean") || t.includes("hygienic")) return <IconCleanBarn />;
  if (t.includes("care") || t.includes("expert") || t.includes("manage")) return <IconFarmer />;
  if (t.includes("quality") || t.includes("premium")) return <IconMedal />;
  if (t.includes("family") || t.includes("people")) return <IconFamily />;
  return <IconShieldCheck />;
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const [product, business, { products }] = await Promise.all([
    getProductBySlug(slug),
    getBusinessSettings(),
    getProducts(),
  ]);

  if (!product) notFound();

  const isSoon =
    product.is_coming_soon || product.availability.toLowerCase().includes("coming soon");
  const whatsappPhone = formatWhatsappNumber(business.whatsapp_phone);
  const telHref = `tel:${formatPhoneForLink(business.phone_primary)}`;
  const waText = encodeURIComponent(`Hello Favosa Farms, I would like to enquire about ${product.name}.`);
  const waHref = `https://wa.me/${whatsappPhone}?text=${waText}`;
  const isPoultry = poultrySlugs.includes(
    product.slug as (typeof poultrySlugs)[number],
  );
  const poultryProducts = poultrySlugs
    .map((poultrySlug) =>
      products.find((candidate) => candidate.slug === poultrySlug),
    )
    .filter((candidate) => candidate !== undefined);

  return (
    <main id="top" className="pd-page">

      {/* ── HERO SECTION ── */}
      <section className="pd-hero-split">
        {isPoultry ? (
          <div className="wrap">
            <PoultryHeroSlider
              currentSlug={product.slug}
              phoneHref={telHref}
              products={poultryProducts}
              whatsappPhone={whatsappPhone}
            />
          </div>
        ) : (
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
        )}
      </section>

      {/* ── WHY CHOOSE OUR PRODUCT? ── */}
      {product.why_choose.length > 0 && (
        <section className="pd-why-section">
          <div className="wrap">
            <h2 className="pd-section-label">Why Choose Our {product.name}?</h2>
            <LeafAccent />
            <div className="pd-why-grid">
              {product.why_choose.map((item) => (
                <div className="pd-why-card" key={item.title}>
                  <div className="pd-why-icon-circle" aria-hidden="true">
                    {getWhyIcon(item.title)}
                  </div>
                  <h3>{formatInlineText(item.title)}</h3>
                  <div className="pd-why-description">
                    {formatTextBlocks(item.description)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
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

      {/* ── Back to products ── */}
      <section className="pd-back-section">
        <div className="wrap">
          <Link href="/products" className="pd-back-link">
            ← Back to all products
          </Link>
        </div>
      </section>

    </main>
  );
}

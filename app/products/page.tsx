import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "../../components/PageBanner";
import {
  formatWhatsappNumber,
  getBusinessSettings,
  getProducts,
  getSitePageContent,
  getStaticSeoPage,
} from "../../lib/cms";
import { pageSeoToMetadata, staticPagePath } from "../../lib/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getStaticSeoPage("products");
  return pageSeoToMetadata(seo, staticPagePath(seo));
}

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const [{ products }, business, { fields: copy }] = await Promise.all([
    getProducts(),
    getBusinessSettings(),
    getSitePageContent("products"),
  ]);

  const whatsappPhone = formatWhatsappNumber(business.whatsapp_phone);
  const available = products.filter(
    (p) => !p.is_coming_soon && !p.availability.toLowerCase().includes("coming soon"),
  );
  const coming = products.filter(
    (p) => p.is_coming_soon || p.availability.toLowerCase().includes("coming soon"),
  );

  return (
    <main id="top">
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        title={copy.hero_title}
        description={copy.hero_description}
        image={copy.hero_image}
      />

      {/* Available products */}
      <section className="plist-section">
        <div className="wrap">
          <div className="plist-label">{copy.products_label}</div>
          <p className="plist-intro">
            {copy.products_intro}
          </p>
          <p className="plist-availability-note">{copy.availability_note}</p>
          <div className="plist-grid">
            {available.map((product) => (
              <article className="plist-card" key={product.slug}>
                <div className="plist-card-image">
                  {product.image ? (
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      className="plist-img"
                      unoptimized={product.image.startsWith("http")}
                    />
                  ) : (
                    <div className="plist-img-placeholder" aria-hidden="true">
                      {product.name}
                    </div>
                  )}
                </div>
                <div className="plist-card-body">
                  <h2>{product.name}</h2>
                  <p className="plist-tagline">{product.tagline}</p>
                  <p className="plist-summary">{product.summary}</p>
                  <p className="plist-availability">{product.availability}</p>
                  <div className="plist-card-actions">
                    <a
                      href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
                        `Hello Favosa Farms, I'd like to order ${product.name}.`,
                      )}`}
                      className="plist-btn-order"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" style={{ width: 14, height: 14 }}>
                        <path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9A8.4 8.4 0 1 1 20.5 11.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M8.4 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1.1.6-1.8.5-1-.1-2.3-.7-3.7-1.9-1.2-1-2.1-2.4-2.3-3.5-.2-.8 0-1.5.5-2.1Z" fill="currentColor" />
                      </svg>
                      {copy.order_button}
                    </a>
                    <Link href={`/products/${product.slug}`} className="plist-btn-details">
                      {copy.details_button}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Coming soon */}
      {coming.length > 0 && (
        <section className="plist-coming-section">
          <div className="wrap">
            <div className="plist-label">{copy.coming_soon_label}</div>
            <div className="plist-coming-grid">
              {coming.map((product) => (
                <article className="plist-coming-card" key={product.slug}>
                  <div className="plist-coming-badge">{copy.coming_soon_badge}</div>
                  <h3>{product.name}</h3>
                  <p>{product.summary}</p>
                  <a
                    href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
                      `Hello, I'd like to register interest in ${product.name} from Favosa Farms.`,
                    )}`}
                    className="plist-coming-cta"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {copy.register_interest}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="products-standard-title" className="plist-standard">
        <div className="wrap">
          <h2 id="products-standard-title">{copy.products_standard_title}</h2>
          <p>{copy.products_standard_description}</p>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="wrap">
          <h2>{copy.cta_title}</h2>
          <p>{copy.cta_description}</p>
          <div className="svc-cta-actions">
            <a
              href={`https://wa.me/${whatsappPhone}`}
              className="svc-btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.whatsapp_button}
            </a>
            <Link href="/book-consultation" className="svc-btn-wa">
              {copy.consultation_button}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

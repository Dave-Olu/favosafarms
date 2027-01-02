import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../components/PageBanner";
import ProductHeroSlider from "../../components/ProductHeroSlider";
import { ProductWhyChoose } from "../../components/ProductWhyChoose";
import ProductSortGrid from "../../components/ProductSortGrid";
import {
  defaultCmsProducts,
  formatPhoneForLink,
  formatWhatsappNumber,
  getBusinessSettings,
  getProductOfferInventory,
  getProducts,
  getProductViewCounts,
  getSitePageContent,
  getStaticSeoPage,
} from "../../lib/cms";
import { pageSeoToMetadata, staticPagePath } from "../../lib/pageSeo";
import { PRODUCT_OFFERS } from "../../lib/productOffers";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getStaticSeoPage("products");
  return pageSeoToMetadata(seo, staticPagePath(seo));
}

export const dynamic = "force-dynamic";

const activeProductSlugs = ["broilers", "turkey", "dogs", "catfish"] as const;
const showcaseProductSlugs = [
  "broilers",
  "layers",
  "catfish",
  "quail",
  "pigs",
  "turkey",
  "dogs",
] as const;
export default async function ProductsPage() {
  const [{ products }, business, { fields: copy }, inventoryData] = await Promise.all([
    getProducts(),
    getBusinessSettings(),
    getSitePageContent("products"),
    getProductOfferInventory(PRODUCT_OFFERS.map((offer) => offer.id)),
  ]);

  const whatsappPhone = formatWhatsappNumber(business.whatsapp_phone);
  const phoneHref = "tel:+2347068163888";
   const available = activeProductSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter(
       (product): product is (typeof products)[number] =>
         product !== undefined &&
        !product.is_coming_soon &&
        !/coming soon|unavailable|not available/i.test(product.availability),
    );
  const coming = products.filter(
    (product) => !activeProductSlugs.includes(product.slug as (typeof activeProductSlugs)[number]),
  );
  const productViewCounts = await getProductViewCounts(available.map((product) => product.slug));
  const availableProductsBySlug = new Map(available.map((product) => [product.slug, product]));
  const sortableProducts = PRODUCT_OFFERS.flatMap((offer) => {
    const product = availableProductsBySlug.get(offer.productSlug);
    return product
      ? [{
          ...offer,
          product,
          viewCount: productViewCounts[product.slug] ?? 0,
          stockQuantity: inventoryData.stockByOfferId[offer.id] ?? null,
        }]
      : [];
  });
    const showcaseProducts = showcaseProductSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter(
      (product): product is (typeof products)[number] =>
        product !== undefined,
    );
  const broilerProduct = products.find((product) => product.slug === "broilers");
  const whyChooseItems =
    broilerProduct?.why_choose.length
      ? broilerProduct.why_choose
      : defaultCmsProducts.find((product) => product.slug === "broilers")?.why_choose ?? [];

  return (
    <main id="top" className="products-page">
      <section aria-label="Products" className="pd-hero-split products-showcase-hero">
        <div className="products-mobile-hero">
          <PageBanner
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
            description={copy.hero_description}
            image={copy.hero_image}
            title={copy.hero_title}
            variant="about"
          />
        </div>
        <div className="wrap products-showcase-slider">
          <h1 className="products-showcase-title">Products</h1>
          {showcaseProducts.length > 0 && (
            <ProductHeroSlider
              phoneHref={phoneHref}
              products={showcaseProducts}
              whatsappPhone={whatsappPhone}
            />
          )}
        </div>
      </section>

      {whyChooseItems.length > 0 && (
        <ProductWhyChoose items={whyChooseItems} title="Why Choose Us" />
      )}

      {/* Available products */}
      <section className="plist-section">
        <div className="wrap">
          <div className="plist-label">{copy.products_label}</div>
          <p className="plist-intro">
            {copy.products_intro}
          </p>
          <p className="plist-availability-note">{copy.availability_note}</p>
          <ProductSortGrid
            products={sortableProducts}
            whatsappPhone={whatsappPhone}
            orderButtonLabel={copy.order_button}
            detailsButtonLabel={copy.details_button}
          />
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
                  <span aria-disabled="true" className="plist-coming-cta">
                    {copy.register_interest}
                  </span>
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

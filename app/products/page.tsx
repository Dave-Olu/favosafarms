import type { Metadata } from "next";
import Link from "next/link";
import ProductHeroSlider from "../../components/ProductHeroSlider";
import { ProductWhyChoose } from "../../components/ProductWhyChoose";
import ProductSortGrid from "../../components/ProductSortGrid";
import {
  defaultCmsProducts,
  formatPhoneForLink,
  formatWhatsappNumber,
  getBusinessSettings,
  getProducts,
  getProductViewCounts,
  getSitePageContent,
  getStaticSeoPage,
} from "../../lib/cms";
import { pageSeoToMetadata, staticPagePath } from "../../lib/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getStaticSeoPage("products");
  return pageSeoToMetadata(seo, staticPagePath(seo));
}

export const dynamic = "force-dynamic";

const activeProductSlugs = ["broilers", "turkey", "dogs", "catfish"] as const;
const productCardOffers = [
  {
    id: "live-broiler",
    productSlug: "broilers",
    displayName: "Live Broiler",
    unitPricePerKg: 6000,
    quantityUnit: "bird",
    weights: [
      { label: "2–2.5 kg", minKg: 2, maxKg: 2.5 },
      { label: "2.5–3 kg", minKg: 2.5, maxKg: 3 },
      { label: "3–3.5 kg", minKg: 3, maxKg: 3.5 },
    ],
  },
  {
    id: "processed-chicken",
    productSlug: "broilers",
    displayName: "Processed Chicken",
    unitPricePerKg: 7000,
    quantityUnit: "bird",
    weights: [
      { label: "2–2.5 kg", minKg: 2, maxKg: 2.5 },
      { label: "2.5–3 kg", minKg: 2.5, maxKg: 3 },
      { label: "3–3.5 kg", minKg: 3, maxKg: 3.5 },
    ],
  },
  {
    id: "chicken-wings",
    productSlug: "broilers",
    displayName: "Chicken Wings",
    unitPricePerKg: 7500,
    quantityUnit: "item",
    image: "/Images/chicken-wings.png",
  },
  {
    id: "chicken-breast",
    productSlug: "broilers",
    displayName: "Chicken Breast",
    unitPricePerKg: 8000,
    quantityUnit: "item",
    image: "/Images/chicken-breast.png",
  },
  {
    id: "chicken-laps",
    productSlug: "broilers",
    displayName: "Chicken Laps",
    unitPricePerKg: 8000,
    quantityUnit: "item",
    image: "/Images/chicken-laps.png",
  },
  {
    id: "live-catfish",
    productSlug: "catfish",
    displayName: "Live Catfish",
    weights: [{ label: "500 g" }, { label: "1 kg" }, { label: "1.5–2 kg" }],
  },
  {
    id: "dried-catfish",
    productSlug: "catfish",
    displayName: "Dried Catfish",
    weights: [{ label: "500 g" }, { label: "1 kg" }],
  },
  {
    id: "rottweiler-puppies",
    productSlug: "dogs",
    displayName: "Rottweiler Puppies",
    priceOptions: [
      { label: "Breed standard", unitPrice: 400000 },
      { label: "Pedigree", unitPrice: 800000 },
    ],
    quantityUnit: "puppy",
    image: "/Images/dog-rottweiler.png",
  },
  {
    id: "boerboel-puppies",
    productSlug: "dogs",
    displayName: "Boerboel Puppies",
    priceOptions: [
      { label: "Breed standard", unitPrice: 400000 },
      { label: "Pedigree", unitPrice: 800000 },
    ],
    quantityUnit: "puppy",
  },
] as const;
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
  const [{ products }, business, { fields: copy }] = await Promise.all([
    getProducts(),
    getBusinessSettings(),
    getSitePageContent("products"),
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
  const productsBySlug = new Map(products.map((product) => [product.slug, product]));
  const sortableProducts = productCardOffers.flatMap((offer) => {
    const product = productsBySlug.get(offer.productSlug);
    return product
      ? [{ ...offer, product, viewCount: productViewCounts[product.slug] ?? 0 }]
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
        <div className="wrap">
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

import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import ProductCarousel from "../components/ProductCarousel";
import OrderNowButton from "../components/OrderNowButton";
import {
  formatWhatsappNumber,
  getBusinessSettings,
  getProducts,
  getSitePageContent,
  getStaticSeoPage,
} from "../lib/cms";
import { articles as defaultArticles } from "../lib/content";
import { pageSeoToMetadata, staticPagePath } from "../lib/pageSeo";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getStaticSeoPage("home");
  return pageSeoToMetadata(seo, staticPagePath(seo));
}

const perks = [
  {
    icon: "shield",
    title: "Healthy & Safe",
    description: "We don't cut corners on what matters most.",
  },
  {
    icon: "leaf",
    title: "Ethical Farming",
    description: "Responsible practices from start to finish.",
  },
  {
    icon: "farmer",
    title: "Farmer Education",
    description: "We train and empower willing farmers.",
  },
  {
    icon: "heart",
    title: "Family Focused",
    description: "Producing what we are proud to feed our families.",
  },
] as const;

type PromoIconName = (typeof perks)[number]["icon"];

function PromoIcon({ name }: { name: PromoIconName }) {
  const paths = {
    shield: (
      <>
        <path d="M12 2.5 20 5v6.1c0 5.1-3.4 8.7-8 10.4-4.6-1.7-8-5.3-8-10.4V5l8-2.5Z" />
        <path d="m8.5 11.8 2.3 2.3 4.8-5" />
      </>
    ),
    leaf: (
      <>
        <path d="M20.5 3.5C11 3.3 5.1 5.4 4 11.1c-.8 4 2.7 6.8 6.2 5.3 5-2.1 7-7.7 10.3-12.9Z" />
        <path d="M3.5 21c2.7-5.3 6.2-8.1 11.2-10.7" />
      </>
    ),
    farmer: (
      <>
        <circle cx="12" cy="7" r="3" />
        <path d="M6.5 20v-2.1a5.5 5.5 0 0 1 11 0V20M4 20h16M7.2 3.5 12 2l4.8 1.5" />
      </>
    ),
    heart: (
      <path d="M20.8 8.8c0 5.3-8.8 10.4-8.8 10.4S3.2 14.1 3.2 8.8a4.5 4.5 0 0 1 8.8-1.2 4.5 4.5 0 0 1 8.8 1.2Z" />
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className="promo-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    >
      {paths[name]}
    </svg>
  );
}

const services = [
  {
    name: "Farm Setup",
    description: "End-to-end support in establishing and equipping poultry, fish, and integrated farms.",
    icon: "farm",
  },
  {
    name: "Consultancy",
    description: "Professional farm management advice to improve productivity, profitability, and sustainability.",
    icon: "consultancy",
  },
  {
    name: "Training",
    description: "Hands-on agricultural training for aspiring farmers, students, and farm professionals.",
    icon: "training",
  },
  {
    name: "Farm Audit",
    description: "Comprehensive farm assessment to identify operational gaps, reduce losses, and improve performance.",
    icon: "audit",
  },
] as const;

type ServiceIconName = (typeof services)[number]["icon"];

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const paths: Record<ServiceIconName, React.ReactNode> = {
    farm: <><path d="M3 20 12 4l9 16v2H3v-2Z" /><path d="M8 22v-9h8v9" /><path d="M10 16h4" /></>,
    consultancy: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /><path d="M8 9h.01M12 9h.01M16 9h.01" /></>,
    training: <><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" /></>,
    audit: <><rect x="8" y="2" width="8" height="4" rx="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="m9 14 2 2 4-4" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className="service-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const articleImages: Record<string, string> = {
  "poultry-feed-and-growth": "/Images/feed-homepage.png",
  "planning-a-catfish-farm": "/Images/catfish-pond-current.png",
  "safe-food-handling": "/Images/antibiotics-withdrawal.png",
};

const articleTeasers: Record<string, string> = {
  "poultry-feed-and-growth": "Better feed supports healthy birds and stronger returns.",
  "planning-a-catfish-farm": "Plan ahead for healthy fish and reliable harvests.",
  "safe-food-handling": "Simple habits help keep food safe from farm to kitchen.",
};

export default async function HomePage() {
  const [business, { products }, { fields: copy }] = await Promise.all([
    getBusinessSettings(),
    getProducts(),
    getSitePageContent("home"),
  ]);
  const whatsappPhone = formatWhatsappNumber(business.whatsapp_phone);
  const carouselItems = products
    .filter(
      (product) =>
        product.show_on_home &&
        !product.is_coming_soon &&
        !/coming\s*soon|unavailable|not\s+(?:currently\s+)?available/i.test(product.availability),
    )
    .sort((a, b) => a.display_order - b.display_order)
    .map((p) => ({
      slug: p.slug,
      name: p.name,
      description: p.summary || p.description,
      image: p.slug === "dogs" ? (p.gallery_images[0]?.src ?? p.image) : p.image,
      icon: p.icon,
    }));
  const homeArticles = defaultArticles.map((article, index) => {
    const number = index + 1;
    return {
      ...article,
      category: copy[`article_${number}_category`] || article.category,
      title: copy[`article_${number}_title`] || article.title,
      image: copy[`article_${number}_image`] || articleImages[article.slug],
      teaser: copy[`article_${number}_teaser`] || articleTeasers[article.slug],
    };
  });

  return (
    <main className="page-home">
      <section className="home-hero-shell">
        {copy.hero_image && (
          <Image
            alt=""
            className="home-hero-image"
            fill
            priority
            sizes="100vw"
            src={copy.hero_image}
            unoptimized={copy.hero_image.startsWith("http")}
          />
        )}
        <div className="hero-content wrap">
          <div className="hero-copy">
            <p className="hero-kicker">{copy.hero_kicker}</p>
            <h1>{copy.hero_title} <span>{copy.hero_highlight}</span></h1>
            <p className="hero-subtitle">{copy.hero_description}</p>
            <div className="hero-actions">
              <OrderNowButton
                className="hero-btn-primary"
                whatsappPhone={whatsappPhone}
              >
                {copy.hero_order_icon_image ? (
                  <Image
                    alt=""
                    className="home-cms-icon"
                    height={20}
                    src={copy.hero_order_icon_image}
                    unoptimized={copy.hero_order_icon_image.startsWith("http")}
                    width={20}
                  />
                ) : (
                  <svg aria-hidden="true" className="hero-button-icon" viewBox="0 0 24 24" fill="none">
                    <path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9A8.4 8.4 0 1 1 20.5 11.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M8.4 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1.1.6-1.8.5-1-.1-2.3-.7-3.7-1.9-1.2-1-2.1-2.4-2.3-3.5-.2-.8 0-1.5.5-2.1Z" fill="currentColor" />
                  </svg>
                )}
                {copy.hero_order_button}
              </OrderNowButton>
              <a className="hero-btn-outline" href="/book-consultation">
                {copy.hero_consultation_icon_image ? (
                  <Image
                    alt=""
                    className="home-cms-icon"
                    height={20}
                    src={copy.hero_consultation_icon_image}
                    unoptimized={copy.hero_consultation_icon_image.startsWith("http")}
                    width={20}
                  />
                ) : (
                  <svg aria-hidden="true" className="hero-button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3.5" y="5" width="17" height="16" rx="2" />
                    <path d="M7.5 3.5v3M16.5 3.5v3M3.5 9.5h17M8 13h2m4 0h2m-8 4h2m4 0h2" />
                  </svg>
                )}
                {copy.hero_consultation_button}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="promo-strip-wrap">
        <div className="promo-strip wrap">
          {perks.map((perk, index) => (
            <div className="promo-item" key={perk.title}>
              <div className="promo-icon-circle">
                {copy[`perk_${index + 1}_image`] ? (
                  <Image
                    alt=""
                    className="home-cms-icon"
                    height={24}
                    src={copy[`perk_${index + 1}_image`]}
                    unoptimized={copy[`perk_${index + 1}_image`].startsWith("http")}
                    width={24}
                  />
                ) : (
                  <PromoIcon name={perk.icon} />
                )}
              </div>
              <div className="promo-copy">
                <h3>{copy[`perk_${index + 1}_title`]}</h3>
                <p>{copy[`perk_${index + 1}_description`]}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="products-section wrap">
        <div className="section-heading centered">
          <p>{copy.products_eyebrow}</p>
          <h2>{copy.products_title}</h2>
        </div>

        <ProductCarousel items={carouselItems} />
      </section>

      <section className="services-section">
        <div className="services-inner wrap">
          <div className="section-heading centered">
            <p>{copy.services_eyebrow}</p>
            <h2>{copy.services_title}</h2>
          </div>

          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.name}>
                <div className="service-icon-circle">
                  {copy[`service_${index + 1}_image`] ? (
                    <Image
                      alt=""
                      className="home-cms-icon"
                      height={28}
                      src={copy[`service_${index + 1}_image`]}
                      unoptimized={copy[`service_${index + 1}_image`].startsWith("http")}
                      width={28}
                    />
                  ) : (
                    <ServiceIcon name={service.icon} />
                  )}
                </div>
                <h3>{copy[`service_${index + 1}_title`]}</h3>
                <p>{copy[`service_${index + 1}_description`]}</p>
              </article>
            ))}          </div>

          <div className="cta-inline-wrap">
            <a className="home-explore-btn" href="/services">
              {copy.services_link}
            </a>
          </div>
        </div>
      </section>

      <section className="knowledge-section wrap">
        <div className="section-heading centered">
          <p>{copy.knowledge_eyebrow}</p>
          <h2>{copy.knowledge_title}</h2>
        </div>

        <div className="knowledge-grid">
          {homeArticles.map((article, index) => (
            <article
              className={`knowledge-card${article.slug === "safe-food-handling" ? " knowledge-card--antibiotics" : ""}`}
              key={article.slug}
            >
              <div className="knowledge-image-wrap">
                <img
                  alt=""
                  className="knowledge-image"
                  src={article.image}
                />
                <span className="knowledge-tag">{article.category}</span>
              </div>
              <div className="knowledge-body">
                <h3>{article.title}</h3>
                <p>{copy[`article_${index + 1}_teaser`] || article.teaser}</p>
                <Link className="read-more" href={`/knowledge-hub/${article.slug}`}>
                  {copy.article_read_more_button} →
                </Link>
              </div>
            </article>
          ))}
          <article className="knowledge-card hub-card">
            <div className="hub-content">
              {copy.knowledge_hub_image ? (
                <Image
                  alt=""
                  className="home-cms-icon"
                  height={40}
                  src={copy.knowledge_hub_image}
                  unoptimized={copy.knowledge_hub_image.startsWith("http")}
                  width={40}
                />
              ) : (
                <svg
                  aria-hidden="true"
                  className="hub-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.6"
                >
                  <path d="M12 7v14m0-14C9.8 5.1 6.6 4.4 3 5v14c3.6-.6 6.8.1 9 2m0-14c2.2-1.9 5.4-2.6 9-2v14c-3.6-.6-6.8.1-9 2" />
                </svg>
              )}
              <p>{copy.hub_description}</p>
              <Link className="hub-link" href="/knowledge-hub">
                {copy.hub_link}
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="work-together-wrap">
        <div className="work-together wrap">
          <div className="work-copy">
            <div className="work-icon" aria-hidden="true">
              {copy.work_together_image ? (
                <Image
                  alt=""
                  className="home-cms-icon"
                  height={48}
                  src={copy.work_together_image}
                  unoptimized={copy.work_together_image.startsWith("http")}
                  width={48}
                />
              ) : (
                <svg viewBox="0 0 48 48" fill="none">
                  <circle cx="24" cy="15" r="7" />
                  <path d="M10 40v-4a14 14 0 0 1 28 0v4H10Z" />
                  <path d="M9 16a6 6 0 0 0 0 12m30-12a6 6 0 0 1 0 12M4 39v-3a9 9 0 0 1 4-7m36 10v-3a9 9 0 0 0-4-7" />
                </svg>
              )}
            </div>
            <div>
              <h2>{copy.work_title}</h2>
              <p>{copy.work_description}</p>
            </div>
          </div>

          <div className="work-actions">
            <a className="work-btn-outline" href="/book-consultation">
              {copy.work_consultation_icon_image ? (
                <Image
                  alt=""
                  className="home-cms-icon"
                  height={20}
                  src={copy.work_consultation_icon_image}
                  unoptimized={copy.work_consultation_icon_image.startsWith("http")}
                  width={20}
                />
              ) : (
                <svg aria-hidden="true" className="hero-button-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3.5" y="5" width="17" height="16" rx="2" />
                  <path d="M7.5 3v4M16.5 3v4M3.5 10h17M8 14h3v3H8z" />
                </svg>
              )}
              {copy.work_consultation_label}
            </a>
            <a className="work-btn-wa" href={`https://wa.me/${whatsappPhone}`} rel="noopener noreferrer" target="_blank">
              {copy.work_whatsapp_icon_image ? (
                <Image
                  alt=""
                  className="home-cms-icon"
                  height={20}
                  src={copy.work_whatsapp_icon_image}
                  unoptimized={copy.work_whatsapp_icon_image.startsWith("http")}
                  width={20}
                />
              ) : (
                <svg aria-hidden="true" className="hero-button-icon" viewBox="0 0 24 24" fill="none">
                  <path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9A8.4 8.4 0 1 1 20.5 11.8Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8.4 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1.1.6-1.8.5-1-.1-2.3-.7-3.7-1.9-1.2-1-2.1-2.4-2.3-3.5-.2-.8 0-1.5.5-2.1Z" fill="currentColor" />
                </svg>
              )}
              {copy.work_whatsapp_label}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

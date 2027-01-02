import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "../../components/PageBanner";
import { customerReviews } from "../../lib/content";
import {
  getPublishedCustomerFeedback,
  getSitePageContent,
  getStaticSeoPage,
} from "../../lib/cms";
import { pageSeoToMetadata, staticPagePath } from "../../lib/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getStaticSeoPage("success-stories");
  return pageSeoToMetadata(seo, staticPagePath(seo));
}

export const dynamic = "force-dynamic";

export default async function SuccessStoriesPage() {
  const [publishedFeedback, { fields: copy }] = await Promise.all([
    getPublishedCustomerFeedback(),
    getSitePageContent("success-stories"),
  ]);
  const reviews = [...customerReviews, ...publishedFeedback];

  return (
    <main id="top">
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Success Stories" }]}
        description="We value the relationships we build with households, restaurants and farmers in our community."
        image={copy.hero_image}
        title="Trusted by our community"
        variant="about"
      />
      <section className="page-content">
        <div className="wrap">
          <div className="page-intro">
            <p className="eyebrow">Customer feedback</p>
            <h2>What customers have shared</h2>
            <p>
              The feedback below reflects customers&apos; experiences with our
              products and consultation services.
            </p>
          </div>
          <div className="story-grid">
            {reviews.map((item, index) => (
              <article className="story-card" key={`${item.name}-${index}`}>
                <blockquote>{item.quote}</blockquote>
                <cite>
                  <strong>{item.name}</strong>
                  <br />
                  {item.context}
                </cite>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="success-stories-followup">
        <div className="wrap split-section">
          <div className="content-copy">
            <p className="eyebrow">Farm projects and case studies</p>
            <h2>Every farm has its own story</h2>
            <p>
              Farm results depend on local conditions, resources and decisions.
              We do not publish project details without permission. If you are
              planning or improving a farm, our team can discuss your goals and
              the kind of support available.
            </p>
            <Link className="text-link" href="/book-consultation">
              Talk with our team
            </Link>
          </div>
          <div className="info-panel">
            <h2>Have a Favosa Farms experience to share?</h2>
            <p>
              We welcome feedback from customers and farmers. Send us a message
              and let us know if we may share your story.
            </p>
            <Link className="text-link" href="/contact">
              Share your feedback
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

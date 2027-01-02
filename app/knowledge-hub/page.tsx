import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "../../components/PageBanner";
import {
  getKnowledgeArticles,
  getSitePageContent,
  getStaticSeoPage,
} from "../../lib/cms";
import { pageSeoToMetadata, staticPagePath } from "../../lib/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getStaticSeoPage("knowledge-hub");
  return pageSeoToMetadata(seo, staticPagePath(seo));
}

export const dynamic = "force-dynamic";

export default async function KnowledgeHubPage() {
  const [articles, { fields: copy }] = await Promise.all([
    getKnowledgeArticles(),
    getSitePageContent("knowledge-hub"),
  ]);

  return (
    <main id="top" className="knowledge-hub-page">
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Knowledge Hub" }]}
        description="Useful ideas and practical reading for farmers, food businesses and families."
        image={copy.hero_image}
        title="Learn, apply and grow"
        variant="about"
      />
      <section className="page-content">
        <div className="wrap">
          <div className="page-intro">
            <p className="eyebrow">Articles and guides</p>
            <h2>Knowledge for healthier farms and food</h2>
            <p>
              Explore introductory resources from Favosa Farms. For advice
              specific to your farm, conditions or food business, speak with a
              qualified local professional.
            </p>
          </div>
          <div className="article-grid">
            {articles.map((article) => (
              <article className="article-card" key={article.slug}>
                <div className="article-card-image">
                  <Image
                    alt=""
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                    src={article.image}
                    unoptimized={article.image.startsWith("http")}
                  />
                </div>
                <div className="article-card-copy">
                  <p className="eyebrow">{article.category}</p>
                  <h2>{article.title}</h2>
                  <p>{article.excerpt}</p>
                  <Link
                    className="text-link"
                    href={`/knowledge-hub/${article.slug}`}
                  >
                    Read article
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

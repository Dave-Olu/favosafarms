import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageBanner from "../../../components/PageBanner";
import { getKnowledgeArticleBySlug } from "../../../lib/cms";
import { pageSeoToMetadata } from "../../../lib/pageSeo";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getKnowledgeArticleBySlug(slug);

  return article
    ? pageSeoToMetadata(article, `/knowledge-hub/${article.slug}`)
    : {};
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await getKnowledgeArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main id="top">
      <PageBanner
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Knowledge Hub", href: "/knowledge-hub" },
          { label: article.title },
        ]}
        description={article.excerpt}
        image={article.image}
        title={article.title}
        variant="about"
      />
      <article className="page-content">
        <div className="wrap article-body">
          {article.body.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => (
            <p key={`${index}-${paragraph}`}>{paragraph}</p>
          ))}
          <p className="article-back">
            <Link className="text-link" href="/knowledge-hub">
              Back to the knowledge hub
            </Link>
          </p>
        </div>
      </article>
    </main>
  );
}

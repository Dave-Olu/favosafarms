import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutPage from "../about/page";
import ConsultationPage from "../book-consultation/page";
import ContactPage from "../contact/page";
import FaqPage from "../faq/page";
import GalleryPage from "../gallery/page";
import KnowledgeHubPage from "../knowledge-hub/page";
import HomePage from "../page";
import ProductsPage from "../products/page";
import ServicesPage from "../services/page";
import SuccessStoriesPage from "../success-stories/page";
import { getStaticSeoPageBySlug } from "../../lib/cms";
import { pageSeoToMetadata, staticPagePath } from "../../lib/pageSeo";

type CustomPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: CustomPageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = await getStaticSeoPageBySlug(slug);
  return page ? pageSeoToMetadata(page, staticPagePath(page)) : {};
}

export default async function CustomSlugPage({ params }: CustomPageProps) {
  const { slug } = await params;
  const page = await getStaticSeoPageBySlug(slug);
  if (!page) notFound();

  switch (page.page_key) {
    case "home":
      return <HomePage />;
    case "about":
      return <AboutPage />;
    case "products":
      return <ProductsPage />;
    case "gallery":
      return <GalleryPage />;
    case "contact":
      return <ContactPage />;
    case "services":
      return <ServicesPage />;
    case "faq":
      return <FaqPage />;
    case "consultation":
      return <ConsultationPage />;
    case "knowledge-hub":
      return <KnowledgeHubPage />;
    case "success-stories":
      return <SuccessStoriesPage />;
  }
}

import type { Metadata } from "next";
import PageBanner from "../../components/PageBanner";
import {
  getGalleryItems,
  getSitePageContent,
  getStaticSeoPage,
  type GalleryDisplayItem,
} from "../../lib/cms";
import { pageSeoToMetadata, staticPagePath } from "../../lib/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getStaticSeoPage("gallery");
  return pageSeoToMetadata(seo, staticPagePath(seo));
}

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const [{ items }, { fields: copy }] = await Promise.all([
    getGalleryItems(),
    getSitePageContent("gallery"),
  ]);
  const farmImageSections = [
    { id: "recent", title: copy.section_recent },
    { id: "farm", title: copy.section_farm },
    { id: "poultry", title: copy.section_poultry },
    { id: "catfish", title: copy.section_catfish },
    { id: "products", title: copy.section_products },
    { id: "dogs", title: copy.section_dogs },
  ];

  const knownSectionIds = new Set(farmImageSections.map((s) => s.id));

  const gallerySections: { title: string; items: GalleryDisplayItem[] }[] = farmImageSections
    .map((section) => ({
      title: section.title,
      items: items.filter((item) =>
        section.id === "recent"
          ? !item.section || item.section === "recent" || !knownSectionIds.has(item.section)
          : item.section === section.id,
      ),
    }))
    .filter((section) => section.items.length > 0);
  const heroDescription = `${copy.hero_description} Explore our poultry and fish farms, meet the people behind the work, and see the care and responsible practices that guide each day at Favosa Farms.`;

  return (
    <main id="top" className="gallery-page">
      <PageBanner
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
        description={heroDescription}
        image={copy.hero_image}
        title={copy.hero_title}
        variant="about"
      />
      <section className="farm-gallery-section">
        <div className="wrap">
          {gallerySections.length ? (
            gallerySections.map((section) => (
              <section aria-label={section.title} className="farm-gallery-group" key={section.title}>
                <h2 className="farm-gallery-heading">{section.title}</h2>
                <div className="farm-gallery-grid">
                  {section.items.map((item) => (
                    <figure className="farm-gallery-item" key={item.id}>
                      {item.media_type === "video" ? (
                        <video controls preload="metadata" src={item.url}>
                          Your browser does not support video playback.
                        </video>
                      ) : (
                        <div
                          aria-label={item.alt_text}
                          className={`farm-gallery-image${item.storage_path.toLowerCase().endsWith("turkey.png") ? " turkey-image-crop" : ""}`}
                          role="img"
                          style={{ backgroundImage: `url("${item.url}")` }}
                        />
                      )}
                      {item.caption ? <figcaption>{item.caption}</figcaption> : null}
                    </figure>
                  ))}
                </div>
              </section>
            ))
          ) : (
            <p className="farm-gallery-empty">
              {copy.empty_message}
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

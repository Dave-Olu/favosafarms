import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumb from "../../components/Breadcrumb";
import { getAboutContent, getAboutMetrics, getStaticSeoPage } from "../../lib/cms";
import { pageSeoToMetadata, staticPagePath } from "../../lib/pageSeo";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getStaticSeoPage("about");
  return pageSeoToMetadata(seo, staticPagePath(seo));
}

export const dynamic = "force-dynamic";

function AboutIcon({ name }: { name: string }) {
  if (name === "shield") {
    return (
      <svg aria-hidden="true" className="about-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (name === "rosette") {
    return (
      <svg aria-hidden="true" className="about-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    );
  }
  if (name === "graduation") {
    return (
      <svg aria-hidden="true" className="about-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
      </svg>
    );
  }
  if (name === "leaf") {
    return (
      <svg aria-hidden="true" className="about-card-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
      </svg>
    );
  }
  if (name === "chicken") {
    return (
      <svg aria-hidden="true" className="about-stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7.2 13.2a5.1 5.1 0 0 1 9.6 2.4c0 2.1-1.7 3.8-3.8 3.8H9.4a3.4 3.4 0 0 1-2.2-6.2Z" />
        <circle cx="15.3" cy="9.4" r="2.8" />
        <path d="m18 9.1 3 .9-2.8 1.3M14.1 6.7l-.8-2.2 2.2.8M10 19.4v1.8m4.4-1.8v1.8" />
      </svg>
    );
  }
  if (name === "fish") {
    return (
      <svg aria-hidden="true" className="about-stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 12s4-5.5 10-5.5S21 12 21 12s-2 5.5-8 5.5S3 12 3 12Z" />
        <path d="m3 12-2.2-3v6L3 12Zm7-2h.1m4.8 0c.8 0 1.4.6 1.4 1.4s-.6 1.4-1.4 1.4-1.4-.6-1.4-1.4.6-1.4 1.4-1.4Z" />
      </svg>
    );
  }
  if (name === "farm") {
    return (
      <svg aria-hidden="true" className="about-stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 20 12 4l9 16v2H3v-2Z" />
        <path d="M8 22v-9h8v9" />
        <path d="M10 16h4" />
      </svg>
    );
  }
  if (name === "heart") {
    return (
      <svg aria-hidden="true" className="about-stat-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    );
  }
  return null;
}

export default async function AboutPage() {
  const [{ content: about }, impactStats] = await Promise.all([
    getAboutContent(),
    getAboutMetrics(),
  ]);

  const heroSubtitleLines = about.hero_subtitle.split("\n").filter(Boolean);

  return (
    <main id="top" className="about-page">
      {/* 1. HERO SECTION */}
      <section aria-labelledby="about-hero-title" className="about-hero">
        {about.hero_image && (
          <Image
            alt=""
            className="about-hero-image"
            fill
            priority
            sizes="100vw"
            src={about.hero_image}
            unoptimized={about.hero_image.startsWith("http")}
          />
        )}
        <div aria-hidden="true" className="about-hero-shade" />
        <div className="wrap about-hero-inner">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "About Us" }]}
            variant="dark"
          />
          <div className="about-hero-copy">
            <h1 id="about-hero-title">{about.hero_title}</h1>
            <h2>
              {heroSubtitleLines.map((line, idx) => (
                <span key={`${line}-${idx}`}>
                  {line}
                  {idx < heroSubtitleLines.length - 1 && <br />}
                </span>
              ))}
            </h2>
            <p>{about.hero_description}</p>
            <Link className="about-hero-cta" href="#our-story">
              {about.hero_cta_label} <span aria-hidden="true">↓</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-label="About Favosa Farms" className="about-intro-section">
        <div className="wrap">
          {about.intro_paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* 2. OUR STORY SECTION */}
      <section aria-labelledby="our-story-title" className="about-story-section" id="our-story">
        <div className="wrap">
          <div className="about-story-header">
            <p className="about-section-label">
              <span aria-hidden="true">◆</span> {about.story_label}
            </p>
            <h2 id="our-story-title">{about.story_title}</h2>
          </div>
          <div className="about-story">
            <div className="about-story-copy">
            <div className="about-story-prose">
              {about.story_paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            </div>
            {about.story_images.length > 0 && (
              <div aria-label="Life and work at Favosa Farms" className="about-story-gallery">
                {about.story_images.map((photo, index) => (
                  <figure className="about-story-photo" key={`${photo.src}-${index}`}>
                    <Image
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 760px) 100vw, 24vw"
                      src={photo.src}
                      unoptimized={photo.src.startsWith("http")}
                    />
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION, VALUES & VISION SECTION */}
      <section aria-label="Our Mission, Values and Vision" className="about-mv-section">
        <div className="wrap about-mv-grid">
          <div className="about-mission-card">
            <p className="about-section-label">
              <span aria-hidden="true">◆</span> {about.mission_label}
            </p>
            <h2 className="about-block-title">{about.mission_title}</h2>
            <ul className="about-mission-list">
              {about.mission_points.map((point, index) => (
                <li key={`${point}-${index}`}>
                  <span aria-hidden="true" className="about-check-icon">
                    <svg viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-values-card">
            <p className="about-section-label">
              <span aria-hidden="true">◆</span> {about.values_label}
            </p>
            <div className="about-values-grid">
              {about.values_items.map((v, idx) => (
                <article className="about-value-item" key={`${v.title}-${idx}`}>
                  <div className="about-value-icon-circle">
                    <AboutIcon name={v.icon} />
                  </div>
                  <h3>{v.title}</h3>
                  <p>{v.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="about-vision-card">
            <p className="about-section-label">
              <span aria-hidden="true">◆</span> {about.vision_label}
            </p>
            <h2 className="about-block-title">{about.vision_title}</h2>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-commitment-title"
        className="about-commitment-section"
      >
        <div className="wrap">
          <div className="about-commitment-heading">
            <p className="about-section-label">
              <span aria-hidden="true">◆</span> {about.commitment_title}
            </p>
            <h2 id="about-commitment-title">{about.commitment_subtitle}</h2>
            {about.commitment_intro_paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <div className="about-commitment-grid">
            {about.commitment_items.map((item, index) => (
              <article className="about-commitment-item" key={`${item.title}-${index}`}>
                <div className="about-value-icon-circle">
                  <AboutIcon name={item.icon} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
          <div className="about-commitment-closing">
            {about.commitment_closing_paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-promise-title" className="about-promise-section">
        <div className="wrap">
          <div className="about-promise-header">
            <p className="about-promise-label">Our commitment to you</p>
            <h2 id="about-promise-title">{about.promise_title}</h2>
            <p>{about.promise_intro}</p>
          </div>
          <ul>
            {about.promise_points.map((point, index) => (
              <li key={`${point}-${index}`}>{point}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. MEET THE FOUNDER SECTION */}
      <section aria-label="Meet the Founder" className="about-vf-section">
        <div className="wrap about-vf-grid">
          <div className="about-founder-card">
            <p className="about-section-label">
              <span aria-hidden="true">◆</span> {about.founder_label}
            </p>
            <h3 className="about-block-title">{about.founder_name}</h3>
            <div className="about-founder-inner">
              <div className="about-founder-copy">
                {about.founder_paragraphs.map((p, index) => (
                  <p key={index}>{p}</p>
                ))}
              </div>
              {about.founder_image && (
                <div className="about-founder-photo">
                  <Image
                    alt={about.founder_image_alt || about.founder_name}
                    fill
                    sizes="(max-width: 760px) 100vw, 320px"
                    src={about.founder_image}
                    unoptimized={about.founder_image.startsWith("http")}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR IMPACT SO FAR SECTION */}
      <section aria-label="Our Impact Metrics" className="about-impact-section">
        <div className="wrap">
          <div className="about-impact-header">
            <p className="about-impact-label">
              <span aria-hidden="true">◆</span> {about.impact_label} <span aria-hidden="true">◆</span>
            </p>
          </div>
          <div className="about-impact-grid">
            {impactStats.map((item) => (
              <div className="about-impact-item" key={item.id}>
                <div className="about-impact-icon-circle">
                  <AboutIcon name={item.icon} />
                </div>
                <div className="about-impact-stat">{item.value}</div>
                <div className="about-impact-text">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR FARM GALLERY SECTION */}
      {about.farm_photos.length > 0 && (
        <section aria-labelledby="our-farm-title" className="about-farm-section">
          <div className="wrap">
            <div className="about-farm-header">
              <h2 id="our-farm-title">{about.farm_title}</h2>
              <span aria-hidden="true" className="about-farm-leaf">🍃</span>
            </div>

            <div aria-label="Farm photo gallery" className="about-farm-grid">
              {about.farm_photos.map((photo, index) => (
                <figure className="about-farm-tile" key={`${photo.src}-${index}`}>
                  <Image
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 20vw"
                    src={photo.src}
                    unoptimized={photo.src.startsWith("http")}
                  />
                </figure>
              ))}
            </div>

            <div className="about-farm-cta-wrap">
              <Link className="about-farm-cta" href={about.farm_cta_href || "/gallery"}>
                {about.farm_cta_label}
              </Link>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

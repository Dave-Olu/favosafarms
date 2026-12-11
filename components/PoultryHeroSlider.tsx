"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CmsProduct } from "../lib/cms";

type PoultryHeroSliderProps = {
  currentSlug: string;
  products: CmsProduct[];
  whatsappPhone: string;
  phoneHref: string;
};

function isUnavailable(product: CmsProduct) {
  return (
    product.is_coming_soon ||
    /coming soon|unavailable|not available/i.test(product.availability)
  );
}

export default function PoultryHeroSlider({
  currentSlug,
  products,
  whatsappPhone,
  phoneHref,
}: PoultryHeroSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(
    Math.max(
      0,
      products.findIndex((product) => product.slug === currentSlug),
    ),
  );

  useEffect(() => {
    const slider = sliderRef.current;
    const currentSlide = slider?.querySelector<HTMLElement>(
      '.pd-poultry-slide[aria-current="page"]',
    );

    if (slider && currentSlide) {
      slider.scrollTo({ left: currentSlide.offsetLeft, behavior: "auto" });
      setActiveIndex(
        products.findIndex((product) => product.slug === currentSlug),
      );
    }
  }, [currentSlug, products]);

  useEffect(() => {
    if (paused || products.length < 2) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      const slider = sliderRef.current;
      const slide = slider?.querySelector<HTMLElement>(".pd-poultry-slide");

      if (!slider || !slide) return;

      const gap =
        Number.parseFloat(window.getComputedStyle(slider).columnGap) || 0;
      const slideWidth = slide.offsetWidth + gap;
      const nextPosition = slider.scrollLeft + slideWidth;
      const maxPosition = slider.scrollWidth - slider.clientWidth;

      slider.scrollTo({
        left: nextPosition > maxPosition + 1 ? 0 : nextPosition,
        behavior: "smooth",
      });
      setActiveIndex((index) => (index + 1) % products.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [paused, products.length]);

  function pause() {
    setPaused(true);
  }

  function resume() {
    setPaused(false);
  }

  return (
    <div
      className="pd-poultry-slider"
      onBlur={resume}
      onFocus={pause}
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <div
        aria-label="Poultry products"
        className="pd-poultry-track"
        ref={sliderRef}
      >
        {products.map((product, index) => {
          const unavailable = isUnavailable(product);

          return (
          <article
            aria-current={product.slug === currentSlug ? "page" : undefined}
            className={`pd-poultry-slide${index === activeIndex ? " is-active" : ""}`}
            key={product.slug}
          >
            <div className="pd-poultry-copy">
              <Breadcrumbs product={product} />
              <h1 className="pd-hero-title">{product.name}</h1>
              <p className="pd-hero-tagline">{product.tagline}</p>
              <p className="pd-hero-desc">{product.description}</p>
              <div className="pd-hero-actions">
                {unavailable ? (
                  <a
                    className="pd-btn-wa"
                    href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
                      `Hello Favosa Farms, I would like to enquire about ${product.name}.`,
                    )}`}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    Register Interest
                  </a>
                ) : (
                  <>
                    <a
                      className="pd-btn-wa"
                      href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
                        `Hello Favosa Farms, I would like to enquire about ${product.name}.`,
                      )}`}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      ORDER NOW
                    </a>
                    <Link className="pd-btn-outline" href="/products">
                      MORE PRODUCTS
                    </Link>
                  </>
                )}
                <a className="pd-btn-outline" href={phoneHref}>
                  CALL US
                </a>
              </div>
            </div>
            <div className="pd-poultry-media">
              <div className="pd-poultry-image">
                {product.image ? (
                  <Image
                    alt={product.name}
                    fill
                    sizes="(max-width: 980px) 85vw, 520px"
                    src={product.image}
                    unoptimized={product.image.startsWith("http")}
                  />
                ) : (
                  <span>{product.name}</span>
                )}
                {unavailable && (
                  <span className="pd-poultry-badge">Coming Soon</span>
                )}
              </div>
              {!unavailable && (
                <div className="pd-poultry-trust">
                  {(product.trust_highlights.length > 0
                    ? product.trust_highlights
                    : ["Healthy Products", "Responsible Care", "Quality Focus"]
                  ).slice(0, 5).map((highlight) => (
                    <span key={highlight}>✓ {highlight}</span>
                  ))}
                </div>
              )}
            </div>
          </article>
          );
        })}
      </div>
    </div>
  );
}

function Breadcrumbs({ product }: { product: CmsProduct }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumb breadcrumb--dark">
      <ol className="breadcrumb-list">
        <li className="breadcrumb-item">
          <Link href="/">Home</Link>
          <span aria-hidden="true" className="breadcrumb-sep">/</span>
        </li>
        <li className="breadcrumb-item">
          <Link href="/products">Products</Link>
          <span aria-hidden="true" className="breadcrumb-sep">/</span>
        </li>
        <li className="breadcrumb-item">
          <span aria-current="page">{product.name}</span>
        </li>
      </ol>
    </nav>
  );
}

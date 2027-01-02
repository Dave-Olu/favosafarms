"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CmsProduct } from "../lib/cms";
import Breadcrumb from "./Breadcrumb";

type ProductHeroSliderProps = {
  products: CmsProduct[];
  whatsappPhone: string;
  phoneHref: string;
};

function isUnavailable(product: CmsProduct) {
  return (
    ["pigs", "layers", "quail"].includes(product.slug) ||
    product.is_coming_soon ||
    /coming soon|unavailable|not available/i.test(product.availability)
  );
}

export default function ProductHeroSlider({
  products,
  whatsappPhone,
  phoneHref,
}: ProductHeroSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (paused || products.length < 2) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    const interval = window.setInterval(() => {
      const slider = sliderRef.current;
      const slide =
        slider?.querySelector<HTMLElement>(".pd-product-slide");

      if (!slider || !slide) return;

      const gap =
        Number.parseFloat(window.getComputedStyle(slider).columnGap) || 0;
      const slideWidth = slide.offsetWidth + gap;
      const nextPosition = slider.scrollLeft + slideWidth;
      const maxPosition = slider.scrollWidth - slider.clientWidth;
      const nextIndex =
        nextPosition > maxPosition + 1
          ? 0
          : (activeIndex + 1) % products.length;

      slider.scrollTo({
        left: nextIndex * slideWidth,
        behavior: "smooth",
      });

      setActiveIndex(nextIndex);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [activeIndex, paused, products.length]);

  function goToSlide(index: number) {
    const slider = sliderRef.current;
    const slide =
      slider?.querySelector<HTMLElement>(".pd-product-slide");

    if (!slider || !slide) return;

    const gap =
      Number.parseFloat(window.getComputedStyle(slider).columnGap) || 0;

    slider.scrollTo({
      left: index * (slide.offsetWidth + gap),
      behavior: "smooth",
    });

    setActiveIndex(index);
  }

  function syncActiveSlide() {
    const slider = sliderRef.current;
    const slide =
      slider?.querySelector<HTMLElement>(".pd-product-slide");

    if (!slider || !slide) return;

    const gap =
      Number.parseFloat(window.getComputedStyle(slider).columnGap) || 0;
    const slideWidth = slide.offsetWidth + gap;

    const currentIndex = Math.round(slider.scrollLeft / slideWidth);

    setActiveIndex(
      Math.max(0, Math.min(currentIndex, products.length - 1)),
    );
  }

  function pause() {
    setPaused(true);
  }

  function resume() {
    setPaused(false);
  }

  return (
    <div
      aria-label="All business products"
      aria-roledescription="carousel"
      className="pd-product-slider"
      onBlur={resume}
      onFocus={pause}
      onMouseEnter={pause}
      onMouseLeave={resume}
      role="region"
    >
      <div
        className="pd-product-track"
        onScroll={syncActiveSlide}
        ref={sliderRef}
      >
        {products.map((product, index) => {
          const unavailable = isUnavailable(product);

          return (
            <article
              aria-label={`${product.name}, ${index + 1} of ${products.length}`}
              aria-roledescription="slide"
              className={`pd-product-slide${
                index === activeIndex ? " is-active" : ""
              }`}
              key={product.slug}
              role="group"
            >
              <div className="pd-product-copy">
                <Breadcrumb
                  items={[
                    { label: "Home", href: "/" },
                    { label: "Products", href: "/products" },
                    { label: product.name },
                  ]}
                  variant="dark"
                />

                <h2 className="pd-hero-title">{product.name}</h2>
                <p className="pd-hero-tagline">{product.tagline}</p>
                <p className="pd-hero-desc">{product.description}</p>

                <div className="pd-hero-actions">
                  {unavailable ? (
                    <span
                      aria-disabled="true"
                      className="pd-btn-wa pd-btn-disabled"
                    >
                      Coming Soon
                    </span>
                  ) : (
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
                  )}

                  {!unavailable && (
                    <Link
                      className="pd-btn-outline"
                      href={`/products/${product.slug}`}
                    >
                      VIEW DETAILS
                    </Link>
                  )}

                  <a className="pd-btn-outline" href={phoneHref}>
                    CALL US
                  </a>
                </div>
              </div>

              <div className="pd-product-media">
                <div className="pd-product-image">
                  {product.image ? (
                    <Image
                      alt={product.name}
                      fill
                      sizes="(max-width: 980px) 85vw, 520px"
                      src={product.image}
                      className={product.slug === "turkey" ? "turkey-image-crop" : undefined}
                      unoptimized={product.image.startsWith("http")}
                    />
                  ) : (
                    <span>{product.name}</span>
                  )}

                  {unavailable && (
                    <span className="pd-product-badge">
                      Coming Soon
                    </span>
                  )}
                </div>

                {!unavailable && (
                  <div className="pd-product-trust">
                    {(product.trust_highlights.length > 0
                      ? product.trust_highlights
                      : [
                          "Healthy Products",
                          "Responsible Care",
                          "Quality Focus",
                        ]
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

      {products.length > 1 && (
        <div
          aria-label="Choose a product slide"
          className="pd-carousel-dots"
          role="group"
        >
          {products.map((product, index) => (
            <button
              aria-label={`Show ${product.name}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`pd-carousel-dot${
                index === activeIndex ? " is-active" : ""
              }`}
              key={product.slug}
              onClick={() => goToSlide(index)}
              type="button"
            />
          ))}
        </div>
      )}
    </div>
  );
}
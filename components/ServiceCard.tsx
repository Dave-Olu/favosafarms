"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ServiceCardProps = {
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  details: string[];
  icon: React.ReactNode;
};

export default function ServiceCard({
  slug,
  title,
  shortDescription,
  fullDescription,
  details,
  icon,
}: ServiceCardProps) {
  const [expanded, setExpanded] = useState(false);
  
useEffect(() => {
  const syncExpandedToHash = () => {
    setExpanded(window.location.hash === `#${slug}`);
  };

  syncExpandedToHash();
  window.addEventListener("hashchange", syncExpandedToHash);

  return () => window.removeEventListener("hashchange", syncExpandedToHash);
}, [slug]);

  return (
    <article className="svc-card" id={slug}>
      <div className="svc-icon-circle">{icon}</div>

      <h2>{title}</h2>

      <p className="svc-card-desc">
        {expanded ? fullDescription : shortDescription}
      </p>

      <button
        className="svc-toggle-btn"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        type="button"
      >
        {expanded ? "Show less ↑" : "Read more ↓"}
      </button>

      {expanded && (
        <ul className="svc-detail-list">
          {details.map((d) => (
            <li key={d}>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="svc-check"
              >
                <path d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0Zm3.54 5.46-4.25 4.25-1.83-1.83a.75.75 0 0 0-1.06 1.06l2.36 2.36a.75.75 0 0 0 1.06 0l4.78-4.78a.75.75 0 1 0-1.06-1.06Z" />
              </svg>
              {d}
            </li>
          ))}
        </ul>
      )}

      <div className="svc-card-footer">
        <Link href="/book-consultation" className="svc-card-cta">
          Book This Service →
        </Link>
      </div>
    </article>
  );
}

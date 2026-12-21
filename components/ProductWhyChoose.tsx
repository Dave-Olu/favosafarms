import { formatInlineText, formatTextBlocks } from "../lib/richText";

type WhyChooseItem = { title: string; description: string };

function IconShieldCheck() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function IconLeaf() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 17 4.5s-.5 1.5-1.6 7.2A7 7 0 0 1 11 20Z" />
      <path d="M11 20v-7" />
    </svg>
  );
}

function IconCleanBarn() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 21h18M5 21V9l7-5 7 5v12M9 21v-6h6v6" />
    </svg>
  );
}

function IconFarmer() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="4" />
      <path d="M5.5 21v-2a6.5 6.5 0 0 1 13 0v2" />
      <path d="m15 11 2 2 4-4" />
    </svg>
  );
}

export function IconHeart() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function IconMedal() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="m8.2 13.8-3.2 7.2 7-3 7 3-3.2-7.2" />
    </svg>
  );
}

function IconFamily() {
  return (
    <svg aria-hidden="true" className="pd-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

export function getWhyIcon(title: string) {
  const normalizedTitle = title.toLowerCase();
  if (normalizedTitle.includes("safe") || normalizedTitle.includes("healthy")) {
    return <IconShieldCheck />;
  }
  if (normalizedTitle.includes("feed") || normalizedTitle.includes("nutrition")) {
    return <IconLeaf />;
  }
  if (normalizedTitle.includes("clean") || normalizedTitle.includes("hygienic")) {
    return <IconCleanBarn />;
  }
  if (
    normalizedTitle.includes("care") ||
    normalizedTitle.includes("expert") ||
    normalizedTitle.includes("manage")
  ) {
    return <IconFarmer />;
  }
  if (normalizedTitle.includes("quality") || normalizedTitle.includes("premium")) {
    return <IconMedal />;
  }
  if (normalizedTitle.includes("family") || normalizedTitle.includes("people")) {
    return <IconFamily />;
  }
  return <IconShieldCheck />;
}

export function ProductLeafAccent() {
  return (
    <div className="section-leaf-accent" aria-hidden="true">
      <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
        <path d="M12 2C6.5 2 2 6.5 2 12c3.5 0 7-1.5 9-4.5 2 3 5.5 4.5 9 4.5 0-5.5-4.5-10-10-10Z" fill="#16964F" />
        <path d="M12 2v10" stroke="#0B3D28" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function ProductWhyChoose({
  items,
  title,
}: {
  items: WhyChooseItem[];
  title: string;
}) {
  return (
    <section className="pd-why-section">
      <div className="wrap">
        <h2 className="pd-section-label">{title}</h2>
        <ProductLeafAccent />
        <div className="pd-why-grid">
          {items.map((item) => (
            <div className="pd-why-card" key={item.title}>
              <div className="pd-why-icon-circle" aria-hidden="true">
                {getWhyIcon(item.title)}
              </div>
              <h3>{formatInlineText(item.title)}</h3>
              <div className="pd-why-description">
                {formatTextBlocks(item.description)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

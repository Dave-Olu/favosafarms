import Link from "next/link";

export type BreadcrumbItem = {
  label: string;
  href?: string; // omit for the current page
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
  /** "light" = white text for dark/image backgrounds (default)
   *  "dark"  = dark text for white/light backgrounds */
  variant?: "light" | "dark";
};

export default function Breadcrumb({ items, variant = "light" }: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`breadcrumb breadcrumb--${variant}`}
    >
      <ol className="breadcrumb-list">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="breadcrumb-item">
              {item.href && !isLast ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast && (
                <span className="breadcrumb-sep" aria-hidden="true">›</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

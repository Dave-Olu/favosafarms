import Link from "next/link";
import Image from "next/image";
import {
  formatBusinessAddress,
  formatPhoneForLink,
  type BusinessSettings,
  type CmsProduct,
} from "../lib/cms";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Learn", href: "/knowledge-hub" },
  { label: "Contact Us", href: "/contact" },
];

const serviceLinks = [
  { label: "Farm Setup", href: "/services#farm-setup" },
  { label: "Consultancy", href: "/services#consultancy" },
  { label: "Training", href: "/services#training" },
  { label: "Farm Audit", href: "/services#farm-audit" },
];

type FooterIconName =
  | "facebook"
  | "instagram"
  | "tiktok"
  | "phone"
  | "whatsapp"
  | "email"
  | "location";

function isUnavailable(product: CmsProduct) {
  return (
    ["layers", "quail", "pigs"].includes(product.slug) ||
    product.is_coming_soon ||
    /coming soon|unavailable|not available/i.test(product.availability)
  );
}

function FooterIcon({ name }: { name: FooterIconName }) {
  const icons = {
    facebook: (
      <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.5v3h2.6v8h3.4Z" fill="currentColor" stroke="none" />
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
      </>
    ),
    tiktok: (
      <path d="M14 4v9.2a4.2 4.2 0 1 1-3.2-4.1M14 4c.5 2.8 2.4 4.5 5 4.8" strokeWidth="2" />
    ),
    phone: (
      <path d="M7.2 3.5h2.5l1.2 4-1.8 1.8a15 15 0 0 0 5.6 5.6l1.8-1.8 4 1.2v2.5c0 1.2-1 2.2-2.2 2.2A16.3 16.3 0 0 1 5 5.7c0-1.2 1-2.2 2.2-2.2Z" />
    ),
    whatsapp: (
      <>
        <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3.5 20l1.2-4.5a8.2 8.2 0 1 1 15.5-3.8Z" />
        <path d="M9 8.2c.3-.6.6-.6 1-.6h.5c.2 0 .4.1.5.5l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .6.4.7 1.2 1.5 2 1.9.3.2.5.2.7-.1l.7-.8c.2-.2.4-.3.7-.2l1.7.8c.3.2.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1 .6-1.6.5-1-.2-2.4-.8-3.8-2.1-1.2-1.1-2-2.5-2.2-3.4-.2-.8 0-1.6.3-2.1Z" fill="currentColor" stroke="none" />
      </>
    ),
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    location: (
      <>
        <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
  };

  return (
    <svg
      aria-hidden="true"
      className={`footer-icon footer-icon-${name}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
    >
      {icons[name]}
    </svg>
  );
}

export default function Footer({
  business,
  products,
}: {
  business: BusinessSettings;
  products: CmsProduct[];
}) {
  const formattedAddress = formatBusinessAddress(business);
  const footerPrimary = "07068163888";
  const footerSecondary = "08073228022";

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="footer-logo">
              <Image
                alt=""
                className="logo-b"
                height={50}
                src="/Images/Favosa-logo.jpeg"
                width={50}
              />
              Favosa Farms
            </Link>
            <p>Home for healthy farm produce.</p>
            <div className="socials" aria-label="Social media">
              <a
                aria-label="Facebook"
                href="https://www.facebook.com/share/1BqQjKA3nL/"
                rel="noopener noreferrer"
                target="_blank"
              >
                <FooterIcon name="facebook" />
              </a>
              <a
                aria-label="Instagram"
                href="https://www.instagram.com/favosafarms"
                rel="noopener noreferrer"
                target="_blank"
              >
                <FooterIcon name="instagram" />
              </a>
              <a
                aria-label="TikTok"
                href="https://www.tiktok.com/@favosafarms"
                rel="noopener noreferrer"
                target="_blank"
              >
                <FooterIcon name="tiktok" />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h2>Quick links</h2>
            {quickLinks.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </div>

                    <div className="footer-col footer-products">
            <h2>Products</h2>

            {(() => {
              const footerProducts = products.filter(
                (product) =>
                  !["quail-eggs", "eggs"].includes(product.slug),
              );

              const leftColumn = footerProducts.slice(0, 4);
              const rightColumn = footerProducts.slice(4);

              return (
                <div className="footer-products-columns">
                  {[leftColumn, rightColumn].map((column, columnIndex) => (
                    <div
                      className="footer-products-column"
                      key={`footer-products-column-${columnIndex}`}
                    >
                      {column.map((product) => {
                        const unavailable = isUnavailable(product);
                        const label =
                          product.slug === "turkey"
                            ? "Turkeys"
                            : product.name;

                        return unavailable ? (
                          <span
                            aria-disabled="true"
                            className="footer-product-unavailable"
                            key={product.slug}
                          >
                            {label}
                            {product.is_coming_soon && (
                              <span className="footer-soon-tag">
                                Coming Soon
                              </span>
                            )}
                          </span>
                        ) : (
                          <Link
                            className="footer-product-link"
                            href={`/products/${product.slug}`}
                            key={product.slug}
                          >
                            {label}
                          </Link>
                        );
                      })}
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
          
          <div className="footer-col">
            <h2>Services</h2>
           {serviceLinks.map((link) => (
          <a href={link.href} key={link.label}>
          {link.label}
          </a>
      ))}
          </div>

          <div className="footer-col footer-contact">
            <h2>Contact</h2>
            <a className="footer-contact-link" href="tel:+2347068163888">
              <FooterIcon name="phone" />
              <span>{footerPrimary}</span>
            </a>
            <a className="footer-contact-link" href="tel:+2348073228022">
              <FooterIcon name="whatsapp" />
              <span>{footerSecondary}</span>
            </a>
            <a className="footer-contact-link" href={`mailto:${business.email}`}>
              <FooterIcon name="email" />
              <span>{business.email}</span>
            </a>
            <a
              className="footer-contact-link"
              href={`https://maps.google.com/?q=${encodeURIComponent(formattedAddress)}`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <FooterIcon name="location" />
              <span>{formattedAddress}.</span>
            </a>
          </div>
        </div>
        <div className="footer-question-section">
          <p>Questions about products or farm services? Our team is happy to help.</p>
          <Link className="footer-contact-cta" href="/contact">
            Contact the farm
            <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Favosa Farms. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}

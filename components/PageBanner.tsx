import Image from "next/image";
import Breadcrumb, { type BreadcrumbItem } from "./Breadcrumb";

type PageBannerProps = {
  breadcrumbs?: BreadcrumbItem[];
  description: string;
  image?: string;
  title: string;
  variant?: "default" | "about";
};

export default function PageBanner({
  breadcrumbs,
  description,
  image,
  title,
  variant = "default",
}: PageBannerProps) {
  return (
    <header className={`page-banner${variant === "about" ? " page-banner--about" : ""}`}>
      {image ? (
        <Image
          alt=""
          className="page-banner-image"
          fill
          priority
          sizes="100vw"
          src={image}
          unoptimized={image.startsWith("http")}
        />
      ) : null}
      <div className="page-banner-shade" />
      <div className="wrap page-banner-content">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <Breadcrumb items={breadcrumbs} variant="light" />
        )}
        <h1>{title}</h1>
        <p className="page-banner-description">{description}</p>
      </div>
    </header>
  );
}

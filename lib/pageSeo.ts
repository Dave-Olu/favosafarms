import type { Metadata } from "next";

export type StaticSeoPageKey =
  | "home"
  | "about"
  | "products"
  | "gallery"
  | "contact"
  | "services"
  | "faq"
  | "consultation"
  | "knowledge-hub"
  | "success-stories";

export type PageSeoFields = {
  seo_title: string;
  meta_description: string;
  og_title: string;
  og_description: string;
};

export type StaticSeoPage = PageSeoFields & {
  page_key: StaticSeoPageKey;
  label: string;
  route_path: string;
  slug: string;
};

export const DEFAULT_STATIC_SEO_PAGES: StaticSeoPage[] = [
  {
    page_key: "home",
    label: "Home",
    route_path: "/",
    slug: "",
    seo_title: "Favosa Farms | Healthy Protein, Ethically Farmed",
    meta_description:
      "Shop healthy poultry, fresh fish and trusted farm services from Favosa Farms in Yenagoa, Bayelsa State.",
    og_title: "Favosa Farms | Healthy Protein, Ethically Farmed",
    og_description:
      "Healthy poultry, fresh fish and trusted farm services in Yenagoa, Bayelsa State.",
  },
  {
    page_key: "about",
    label: "About Us",
    route_path: "/about",
    slug: "about",
    seo_title: "About Favosa Farms | Our Story and Mission",
    meta_description:
      "Learn about Favosa Farms, our commitment to healthy food, ethical farming practices, farmer education and our founder Favour Osagie.",
    og_title: "About Favosa Farms",
    og_description:
      "Discover the story, mission and values behind Favosa Farms.",
  },
  {
    page_key: "products",
    label: "Products",
    route_path: "/products",
    slug: "products",
    seo_title: "Nourishing Lives, Naturally | Favosa Farms",
    meta_description:
      "Explore Favosa Farms broiler chicken, turkey, catfish, layer chickens, fresh eggs, dogs, pigs and quail. Contact us to confirm availability.",
    og_title: "Nourishing Lives, Naturally",
    og_description:
      "Farm products raised with care and a commitment to quality, responsible farming and healthy living.",
  },
  {
    page_key: "gallery",
    label: "Gallery",
    route_path: "/gallery",
    slug: "gallery",
    seo_title: "Farm Gallery | Favosa Farms",
    meta_description: "See photos and videos from daily life and work at Favosa Farms.",
    og_title: "Life at Favosa Farms",
    og_description: "A closer look at our farm, people, animals and products.",
  },
  {
    page_key: "contact",
    label: "Contact Us",
    route_path: "/contact",
    slug: "contact",
    seo_title: "Contact Favosa Farms",
    meta_description:
      "Contact Favosa Farms about products, deliveries, pet care or farm services in Yenagoa, Bayelsa State.",
    og_title: "Contact Favosa Farms",
    og_description:
      "Get in touch with Favosa Farms about products, deliveries and farm services.",
  },
  {
    page_key: "services",
    label: "Services",
    route_path: "/services",
    slug: "services",
    seo_title: "Farm Services | Favosa Farms",
    meta_description:
      "Farm setup, poultry and fish consultancy, training and farm audits from Favosa Farms.",
    og_title: "Farm Services from Favosa Farms",
    og_description:
      "Get practical farm setup, consultancy, training and audit support.",
  },
  {
    page_key: "faq",
    label: "FAQs",
    route_path: "/faq",
    slug: "faq",
    seo_title: "Frequently Asked Questions | Favosa Farms",
    meta_description:
      "Find answers about Favosa Farms products, orders, delivery, farm visits and agricultural services.",
    og_title: "Favosa Farms FAQs",
    og_description:
      "Find helpful answers about our products, orders, visits and services.",
  },
  {
    page_key: "consultation",
    label: "Book a Consultation",
    route_path: "/book-consultation",
    slug: "book-consultation",
    seo_title: "Book a Farm Consultation | Favosa Farms",
    meta_description:
      "Talk with Favosa Farms about poultry, fish farming, farm setup, training or farm audits.",
    og_title: "Book a Farm Consultation",
    og_description:
      "Get practical guidance for your farm plans from the Favosa Farms team.",
  },
  {
    page_key: "knowledge-hub",
    label: "Knowledge Hub",
    route_path: "/knowledge-hub",
    slug: "knowledge-hub",
    seo_title: "Knowledge Hub | Favosa Farms",
    meta_description:
      "Practical reading on poultry, fish farming and food safety from Favosa Farms.",
    og_title: "Favosa Farms Knowledge Hub",
    og_description:
      "Explore practical ideas for farmers, food businesses and families.",
  },
  {
    page_key: "success-stories",
    label: "Success Stories",
    route_path: "/success-stories",
    slug: "success-stories",
    seo_title: "Success Stories | Favosa Farms",
    meta_description:
      "Feedback from households and farmers who have worked with Favosa Farms.",
    og_title: "Favosa Farms Success Stories",
    og_description:
      "Read feedback from households and farmers in our community.",
  },
];

export function staticPagePath(page: StaticSeoPage): string {
  return page.slug ? `/${page.slug}` : "/";
}

export function pageSeoToMetadata(seo: PageSeoFields, canonicalPath: string): Metadata {
  const title = seo.seo_title.trim();
  const description = seo.meta_description.trim();
  const openGraphTitle = seo.og_title.trim() || title;
  const openGraphDescription = seo.og_description.trim() || description;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "website",
      title: openGraphTitle,
      description: openGraphDescription,
      url: canonicalPath,
    },
  };
}

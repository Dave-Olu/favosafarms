import {
  articles as fallbackArticles,
  products as fallbackProducts,
  type Article,
  type CustomerReview,
  type Product,
} from "./content";
import { faqs as fallbackFaqs } from "./faqs";
import { BUILT_IN_IMAGES } from "./farmAssets";
import { farmAddress } from "./farmAddress";
import {
  defaultSitePageContent,
  getSitePageFields,
  type SitePageFields,
  type SitePageSlug,
} from "./sitePageContent";
import { isSupabaseConfigured } from "./supabase/env";
import type { Database } from "./supabase/database.types";
import {
  createSupabasePublicClient,
  createSupabaseSessionClient,
} from "./supabase/server";

export { BUILT_IN_IMAGES };

export type Faq = {
  id: string;
  question: string;
  answer: string;
  display_order: number;
};

export type AboutMetric = {
  id: string;
  icon: string;
  value: string;
  label: string;
  display_order: number;
};

export type BusinessSettings = {
  phone_primary: string;
  phone_secondary: string;
  whatsapp_phone: string;
  email: string;
  street_address: string;
  address_locality: string;
  postal_code: string;
  address_region: string;
  address_country: string;
  weekday_hours: string;
  saturday_hours: string;
  sunday_hours: string;
};

export type ProductIcon = "chicken" | "fish" | "dog" | "turkey" | "egg" | "farm";

export type CmsProduct = {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  image: string;
  availability: string;
  is_coming_soon: boolean;
  show_on_home: boolean;
  icon: ProductIcon;
  benefits: string[];
  trust_highlights: string[];
  why_choose: { title: string; description: string }[];
  raising_process: { step: number; title: string; description: string; image?: string }[];
  gallery_images: { src: string; alt: string; crop?: "left" | "right" }[];
  order_options: string[];
  faqs: { question: string; answer: string }[];
  customer_review: CustomerReview | null;
  display_order: number;
};

export type KnowledgeArticle = Omit<Article, "paragraphs"> & {
  body: string;
  image: string;
  is_published: boolean;
  display_order: number;
};

export type AboutImageItem = {
  src: string;
  alt: string;
};

export type AboutValueItem = {
  icon: string;
  title: string;
  description: string;
};

export type AboutContent = {
  hero_image: string;
  hero_title: string;
  hero_subtitle: string;
  hero_description: string;
  hero_cta_label: string;
  story_label: string;
  story_title: string;
  story_paragraphs: string[];
  story_images: AboutImageItem[];
  mission_label: string;
  mission_title: string;
  mission_points: string[];
  values_label: string;
  values_items: AboutValueItem[];
  vision_label: string;
  vision_title: string;
  vision_image: string;
  vision_image_alt: string;
  founder_label: string;
  founder_name: string;
  founder_paragraphs: string[];
  founder_image: string;
  founder_image_alt: string;
  impact_label: string;
  farm_title: string;
  farm_cta_label: string;
  farm_cta_href: string;
  farm_photos: AboutImageItem[];
};

export type GalleryDisplayItem = {
  id: string;
  storage_path: string;
  media_type: "image" | "video";
  alt_text: string;
  caption: string;
  section: string;
  display_order: number;
  url: string;
};

export type SitePageContent = {
  fields: SitePageFields;
};

export const defaultSettings: BusinessSettings = {
  phone_primary: "+234 813 456 7890",
  phone_secondary: "+234 813 456 7891",
  whatsapp_phone: "2348073228022",
  email: "info@favosafarms.com",
  street_address: farmAddress.streetAddress,
  address_locality: farmAddress.addressLocality,
  postal_code: farmAddress.postalCode,
  address_region: farmAddress.addressRegion,
  address_country: farmAddress.addressCountry,
  weekday_hours: "8:00 am – 6:00 pm",
  saturday_hours: "8:00 am – 6:00 pm",
  sunday_hours: "Closed",
};

const defaultMetrics: AboutMetric[] = [
  { id: "broilers", icon: "chicken", value: "50,000+", label: "Broilers Raised", display_order: 0 },
  { id: "catfish", icon: "fish", value: "20,000+", label: "Catfish Produced", display_order: 1 },
  { id: "farmers", icon: "graduation", value: "300+", label: "Farmers Trained", display_order: 2 },
  { id: "farms", icon: "farm", value: "150+", label: "Farms Supported", display_order: 3 },
  { id: "families", icon: "heart", value: "Thousands", label: "Families Served", display_order: 4 },
];

export const defaultAboutContent: AboutContent = {
  hero_image: "/Images/hero-farm-aerial-no-text.png",
  hero_title: "About Favosa Farms",
  hero_subtitle: "Our story. Our mission.\nOur commitment to healthy living.",
  hero_description:
    "Favosa Farms was born out of a passion for producing healthy protein, building knowledge and raising a new generation of responsible farmers.",
  hero_cta_label: "Our story",
  story_label: "Our story",
  story_title: "From a passion to a purpose",
  story_paragraphs: [
    "Our journey started with a simple belief - families deserve access to healthy, safe and responsibly produced protein.",
    "After years of experience in agriculture, and seeing the gaps in our food system, we made a decision to raise the standard.",
    "Today, Favosa Farms is more than a farm. It is a movement for healthier food, empowered farmers and a stronger future.",
  ],
  story_images: [
    {
      src: "/Images/story-broiler-man.png",
      alt: "Favosa Farms team member holding a healthy broiler in the poultry house",
    },
    {
      src: "/Images/story-fish-ponds.png",
      alt: "Catfish production ponds at the farm",
    },
    {
      src: "/Images/story-man-with-dog.png",
      alt: "Favosa Farms team member caring for a trained dog",
    },
  ],
  mission_label: "Our mission",
  mission_title: "To produce healthy protein and empower people through agriculture.",
  mission_points: [
    "We are committed to ethical farming practices.",
    "We prioritize animal health and welfare.",
    "We promote education, training and innovation.",
    "We build long-term relationships based on trust.",
  ],
  values_label: "Our values",
  values_items: [
    { icon: "shield", title: "Integrity", description: "We do what is right, always." },
    { icon: "rosette", title: "Quality", description: "We never compromise on quality." },
    { icon: "graduation", title: "Education", description: "We teach, learn and empower." },
    { icon: "leaf", title: "Sustainability", description: "We care for our land, animals and future." },
  ],
  vision_label: "Our vision",
  vision_title:
    "A future where every family has access to healthy protein and every farmer thrives.",
  vision_image: "/Images/vision-farm-sign.png",
  vision_image_alt: "Favosa Farms entrance signboard set amidst lush green trees",
  founder_label: "Meet the founder",
  founder_name: "Favour Osagie",
  founder_paragraphs: [
    "A farmer, educator and animal lover with a deep passion for agriculture and rural development.",
    "He believes that the transformation of our food system begins with healthy practices, continuous learning and a heart for impact.",
    "Through Favosa Farms, he is committed to raising healthy animals, empowering farmers and building a legacy of excellence.",
  ],
  founder_image: "/Images/founder-portrait.png",
  founder_image_alt: "King Enienimfon Etuk, Founder of Favosa Farms",
  impact_label: "Our impact so far",
  farm_title: "Our Farm",
  farm_cta_label: "View more photos & videos",
  farm_cta_href: "/gallery",
  farm_photos: [
    {
      src: "/Images/gallery-broiler-house.png",
      alt: "Modern ventilated broiler poultry house with clean automated feeding line",
    },
    {
      src: "/Images/gallery-ponds-aerial.png",
      alt: "Aerial layout of freshwater catfish production ponds",
    },
    {
      src: "/Images/09-gallery-dogs-kennel.png",
      alt: "Healthy Rottweilers in well-ventilated farm kennel section",
    },
    {
      src: "/Images/chicks.png",
      alt: "Vibrant day-old broiler chicks under brooding warmth",
    },
    {
      src: "/Images/hero-farm-aerial-no-text.png",
      alt: "Panoramic aerial perspective of Favosa Farms facilities and vegetation",
    },
  ],
};

export const defaultGalleryImages: Omit<GalleryDisplayItem, "url">[] = [
  { id: "farm-0", section: "farm", storage_path: "/Images/hero-farm-aerial.png", media_type: "image", alt_text: "Aerial view of Favosa Farms", caption: "The Favosa Farms landscape", display_order: 0 },
  { id: "farm-1", section: "farm", storage_path: "/Images/hero-farm-aerial-no-text.png", media_type: "image", alt_text: "Aerial view of the farm", caption: "", display_order: 1 },
  { id: "farm-2", section: "farm", storage_path: "/Images/vision-farm-sign.png", media_type: "image", alt_text: "Favosa Farms vision sign", caption: "Our vision", display_order: 2 },
  { id: "farm-3", section: "farm", storage_path: "/Images/founder-portrait.png", media_type: "image", alt_text: "Favosa Farms founder", caption: "Meet the founder", display_order: 3 },
  { id: "farm-4", section: "farm", storage_path: "/Images/man-doing-household-tasks-optimized.jpg", media_type: "image", alt_text: "Life at Favosa Farms", caption: "", display_order: 4 },
  { id: "poultry-0", section: "poultry", storage_path: "/Images/gallery-broiler-house.png", media_type: "image", alt_text: "Broiler house at the farm", caption: "Broiler production", display_order: 5 },
  { id: "poultry-1", section: "poultry", storage_path: "/Images/story-broiler-man.png", media_type: "image", alt_text: "Farmer caring for broilers", caption: "Daily poultry care", display_order: 6 },
  { id: "poultry-2", section: "poultry", storage_path: "/Images/broilers.png", media_type: "image", alt_text: "Healthy broiler birds", caption: "Broilers", display_order: 7 },
  { id: "poultry-3", section: "poultry", storage_path: "/Images/chicks.png", media_type: "image", alt_text: "Farm chicks", caption: "Day-old chicks", display_order: 8 },
  { id: "poultry-4", section: "poultry", storage_path: "/Images/feed-grain.png", media_type: "image", alt_text: "Quality poultry feed grain", caption: "Quality feed", display_order: 9 },
  { id: "poultry-5", section: "poultry", storage_path: "/Images/White-birds-optimized.jpg", media_type: "image", alt_text: "Healthy farm birds", caption: "Healthy birds", display_order: 10 },
  { id: "catfish-0", section: "catfish", storage_path: "/Images/catfish-farm-pond.png", media_type: "image", alt_text: "Catfish production pond", caption: "Catfish ponds", display_order: 11 },
  { id: "catfish-1", section: "catfish", storage_path: "/Images/gallery-ponds-aerial.png", media_type: "image", alt_text: "Aerial view of farm ponds", caption: "Pond overview", display_order: 12 },
  { id: "catfish-2", section: "catfish", storage_path: "/Images/story-fish-ponds.png", media_type: "image", alt_text: "Fish ponds at Favosa Farms", caption: "Fish farming", display_order: 13 },
  { id: "catfish-3", section: "catfish", storage_path: "/Images/catfish.png", media_type: "image", alt_text: "Fresh catfish", caption: "Fresh catfish", display_order: 14 },
  { id: "products-0", section: "products", storage_path: "/Images/eggs-optimized.jpg", media_type: "image", alt_text: "Fresh Favosa Farms eggs", caption: "Fresh eggs", display_order: 15 },
  { id: "products-1", section: "products", storage_path: "/Images/turkey.png", media_type: "image", alt_text: "Farm turkey", caption: "Turkey", display_order: 16 },
  { id: "dogs-0", section: "dogs", storage_path: "/Images/dog-sit-optimized.jpg", media_type: "image", alt_text: "Favosa Farms dog", caption: "Dogs", display_order: 17 },
  { id: "dogs-1", section: "dogs", storage_path: "/Images/dog-rottweiler.png", media_type: "image", alt_text: "Rottweiler dog", caption: "Dog breeding", display_order: 18 },
  { id: "dogs-2", section: "dogs", storage_path: "/Images/09-gallery-dogs-kennel.png", media_type: "image", alt_text: "Dogs and kennel at the farm", caption: "Kennel", display_order: 19 },
  { id: "dogs-3", section: "dogs", storage_path: "/Images/story-man-with-dog.png", media_type: "image", alt_text: "Farmer with a dog", caption: "Farm companions", display_order: 20 },
];

function inferProductIcon(slug: string): ProductIcon {
  if (slug === "broilers" || slug === "layers") return "chicken";
  if (slug === "catfish") return "fish";
  if (slug === "dogs") return "dog";
  if (slug === "turkey") return "turkey";
  if (slug === "eggs" || slug === "quail") return "egg";
  return "farm";
}

function mapFallbackProduct(p: Product, index: number): CmsProduct {
  const isSoon = p.availability.toLowerCase().includes("coming soon");
  const featuredOnHome = ["broilers", "catfish", "dogs"].includes(p.slug);
  return {
    id: `fallback-${p.slug}`,
    slug: p.slug,
    name: p.name,
    tagline: p.tagline,
    summary: p.summary,
    description: p.description,
    image: p.image ?? "",
    availability: p.availability,
    is_coming_soon: isSoon,
    show_on_home: featuredOnHome,
    icon: inferProductIcon(p.slug),
    benefits: p.benefits ?? [],
    trust_highlights: p.trustHighlights ?? [],
    why_choose: p.whyChoose ?? [],
    raising_process: p.raisingProcess ?? [],
    gallery_images: p.galleryImages ?? [],
    order_options: p.orderOptions ?? [],
    faqs: p.faqs ?? [],
    customer_review: p.customerReview ?? null,
    display_order: index,
  };
}

export const defaultCmsProducts: CmsProduct[] = fallbackProducts.map(mapFallbackProduct);

function asStringArray(value: unknown, fallback: string[] = []): string[] {
  if (!Array.isArray(value)) return fallback;
  return value.filter((item): item is string => typeof item === "string");
}

function asObjectArray<T>(value: unknown, fallback: T[] = []): T[] {
  if (!Array.isArray(value)) return fallback;
  return value as T[];
}

function isSupabaseFetchFailure(error: { message: string }, content: string) {
  if (!/fetch failed/i.test(error.message)) return false;

  console.warn(
    `Could not reach Supabase for ${content}; using built-in defaults.`,
    error.message,
  );
  return true;
}

function isMissingRelationError(error: { code?: string; message: string }) {
  return (
    error.code === "42P01" ||
    error.code === "PGRST205" ||
    error.code === "42703" ||
    /does not exist|schema cache|Could not find the table/i.test(error.message)
  );
}

function isMissingColumnError(error: { code?: string; message: string }) {
  return (
    error.code === "42703" ||
    error.code === "PGRST204" ||
    /column .* does not exist/i.test(error.message)
  );
}

export function formatPhoneForLink(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}

export function formatWhatsappNumber(phone: string) {
  return phone.replace(/\D/g, "");
}

export function formatBusinessAddress(settings: BusinessSettings) {
  return [
    settings.street_address,
    `${settings.address_locality} ${settings.postal_code}`,
    settings.address_region,
  ]
    .filter(Boolean)
    .join(", ");
}

export function resolveMediaUrl(pathOrUrl: string): string {
  if (!pathOrUrl) return "";
  if (pathOrUrl.startsWith("/") || pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  if (!isSupabaseConfigured()) return pathOrUrl;
  return createSupabasePublicClient().storage.from("gallery").getPublicUrl(pathOrUrl).data.publicUrl;
}

export async function getBusinessSettings(): Promise<BusinessSettings> {
  if (!isSupabaseConfigured()) return defaultSettings;

  const { data, error } = await createSupabasePublicClient()
    .from("business_settings")
    .select("*")
    .eq("id", true)
    .single();

  if (error && isSupabaseFetchFailure(error, "business settings")) {
    return defaultSettings;
  }
  if (error) throw new Error(`Could not load business settings: ${error.message}`);
  return data;
}

export async function getPublicFaqs(): Promise<Faq[]> {
  if (!isSupabaseConfigured()) {
    return fallbackFaqs.map((faq, display_order) => ({
      ...faq,
      id: `fallback-${display_order}`,
      display_order,
    }));
  }

  const { data, error } = await createSupabasePublicClient()
    .from("faqs")
    .select("id, question, answer, display_order")
    .order("display_order", { ascending: true });

  if (error && isSupabaseFetchFailure(error, "FAQs")) {
    return fallbackFaqs.map((faq, display_order) => ({
      ...faq,
      id: `fallback-${display_order}`,
      display_order,
    }));
  }
  if (error) throw new Error(`Could not load FAQs: ${error.message}`);
  return data;
}

export async function getAboutMetrics(): Promise<AboutMetric[]> {
  if (!isSupabaseConfigured()) return defaultMetrics;

  const { data, error } = await createSupabasePublicClient()
    .from("about_metrics")
    .select("id, icon, value, label, display_order")
    .order("display_order", { ascending: true });

  if (error && isSupabaseFetchFailure(error, "About metrics")) {
    return defaultMetrics;
  }
  if (error) throw new Error(`Could not load About metrics: ${error.message}`);
  return data;
}

export async function getProducts(): Promise<{ products: CmsProduct[]; tableReady: boolean }> {
  if (!isSupabaseConfigured()) {
    return { products: defaultCmsProducts, tableReady: false };
  }

  const { data, error } = await createSupabasePublicClient()
    .from("products")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    if (isMissingRelationError(error) || isSupabaseFetchFailure(error, "products")) {
      return { products: defaultCmsProducts, tableReady: false };
    }
    throw new Error(`Could not load products: ${error.message}`);
  }

  const mapped: CmsProduct[] = (data ?? []).map((row) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    tagline: row.tagline,
    summary: row.summary,
    description: row.description,
    image: row.image,
    availability: row.availability,
    is_coming_soon: row.is_coming_soon,
    show_on_home: row.show_on_home,
    icon: (["chicken", "fish", "dog", "turkey", "egg", "farm"].includes(row.icon)
      ? row.icon
      : "farm") as ProductIcon,
    benefits: asStringArray(row.benefits),
    trust_highlights: asStringArray(row.trust_highlights),
    why_choose: asObjectArray(row.why_choose),
    raising_process: asObjectArray(row.raising_process),
    gallery_images: asObjectArray(row.gallery_images),
    order_options: asStringArray(row.order_options),
    faqs: asObjectArray(row.faqs),
    customer_review:
      row.customer_review &&
      typeof row.customer_review === "object" &&
      !Array.isArray(row.customer_review)
        ? (row.customer_review as CustomerReview)
        : null,
    display_order: row.display_order,
  }));

  return { products: mapped, tableReady: true };
}

export async function getProductBySlug(slug: string): Promise<CmsProduct | null> {
  const { products } = await getProducts();
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getAboutContent(): Promise<{ content: AboutContent; tableReady: boolean }> {
  if (!isSupabaseConfigured()) {
    return { content: defaultAboutContent, tableReady: false };
  }

  const { data, error } = await createSupabasePublicClient()
    .from("about_content")
    .select("*")
    .eq("id", true)
    .maybeSingle();

  if (error) {
    if (isMissingRelationError(error) || isSupabaseFetchFailure(error, "about content")) {
      return { content: defaultAboutContent, tableReady: false };
    }
    throw new Error(`Could not load About content: ${error.message}`);
  }

  if (!data) {
    return { content: defaultAboutContent, tableReady: true };
  }

  return {
    tableReady: true,
    content: {
      hero_image: data.hero_image || defaultAboutContent.hero_image,
      hero_title: data.hero_title || defaultAboutContent.hero_title,
      hero_subtitle: data.hero_subtitle || defaultAboutContent.hero_subtitle,
      hero_description: data.hero_description || defaultAboutContent.hero_description,
      hero_cta_label: data.hero_cta_label || defaultAboutContent.hero_cta_label,
      story_label: data.story_label || defaultAboutContent.story_label,
      story_title: data.story_title || defaultAboutContent.story_title,
      story_paragraphs: asStringArray(data.story_paragraphs, defaultAboutContent.story_paragraphs),
      story_images: asObjectArray<AboutImageItem>(data.story_images, defaultAboutContent.story_images),
      mission_label: data.mission_label || defaultAboutContent.mission_label,
      mission_title: data.mission_title || defaultAboutContent.mission_title,
      mission_points: asStringArray(data.mission_points, defaultAboutContent.mission_points),
      values_label: data.values_label || defaultAboutContent.values_label,
      values_items: asObjectArray<AboutValueItem>(data.values_items, defaultAboutContent.values_items),
      vision_label: data.vision_label || defaultAboutContent.vision_label,
      vision_title: data.vision_title || defaultAboutContent.vision_title,
      vision_image: data.vision_image,
      vision_image_alt: data.vision_image_alt,
      founder_label: data.founder_label || defaultAboutContent.founder_label,
      founder_name: data.founder_name || defaultAboutContent.founder_name,
      founder_paragraphs: asStringArray(data.founder_paragraphs, defaultAboutContent.founder_paragraphs),
      founder_image: data.founder_image,
      founder_image_alt: data.founder_image_alt,
      impact_label: data.impact_label || defaultAboutContent.impact_label,
      farm_title: data.farm_title || defaultAboutContent.farm_title,
      farm_cta_label: data.farm_cta_label || defaultAboutContent.farm_cta_label,
      farm_cta_href: data.farm_cta_href || defaultAboutContent.farm_cta_href,
      farm_photos: asObjectArray<AboutImageItem>(data.farm_photos),
    },
  };
}

export async function getAllSitePageContent(): Promise<{
  content: Record<SitePageSlug, SitePageContent>;
  tableReady: boolean;
}> {
  const content = Object.fromEntries(
    Object.entries(defaultSitePageContent).map(([slug, fields]) => [
      slug,
      { fields: { ...fields } },
    ]),
  ) as Record<SitePageSlug, SitePageContent>;

  if (!isSupabaseConfigured()) {
    return { content, tableReady: false };
  }

  const { data, error } = await createSupabasePublicClient()
    .from("site_page_content")
    .select("slug, fields");

  if (error) {
    if (isMissingRelationError(error) || isSupabaseFetchFailure(error, "site page content")) {
      return { content, tableReady: false };
    }
    throw new Error(`Could not load site page content: ${error.message}`);
  }

  for (const row of data ?? []) {
    if (row.slug in defaultSitePageContent) {
      const slug = row.slug as SitePageSlug;
      content[slug] = { fields: getSitePageFields(slug, row.fields) };
    }
  }

  return { content, tableReady: true };
}

export async function getSitePageContent(slug: SitePageSlug): Promise<SitePageContent> {
  if (!isSupabaseConfigured()) {
    return { fields: getSitePageFields(slug) };
  }

  const { data, error } = await createSupabasePublicClient()
    .from("site_page_content")
    .select("fields")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    if (isMissingRelationError(error) || isSupabaseFetchFailure(error, `site page content (${slug})`)) {
      return { fields: getSitePageFields(slug) };
    }
    throw new Error(`Could not load ${slug} page content: ${error.message}`);
  }

  return { fields: getSitePageFields(slug, data?.fields) };
}

export async function getGalleryItems(): Promise<{ items: GalleryDisplayItem[]; hasSectionColumn: boolean }> {
  if (!isSupabaseConfigured()) {
    return {
      hasSectionColumn: false,
      items: defaultGalleryImages.map((item) => ({ ...item, url: item.storage_path })),
    };
  }

  const supabase = createSupabasePublicClient();
  const { data, error } = await supabase
    .from("gallery_items")
    .select("id, storage_path, media_type, alt_text, caption, section, display_order")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    // Fallback if `section` column migration hasn't run yet
    if (isMissingRelationError(error)) {
      const legacy = await supabase
        .from("gallery_items")
        .select("id, storage_path, media_type, alt_text, caption, display_order")
        .order("display_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (legacy.error) {
        return {
          hasSectionColumn: false,
          items: defaultGalleryImages.map((item) => ({ ...item, url: item.storage_path })),
        };
      }

      const uploaded = (legacy.data ?? []).map((item) => ({
        ...item,
        section: "recent",
        url: item.storage_path.startsWith("/")
          ? item.storage_path
          : supabase.storage.from("gallery").getPublicUrl(item.storage_path).data.publicUrl,
      }));
      const uploadedPaths = new Set(uploaded.map((item) => item.storage_path));
      return {
        hasSectionColumn: false,
        items: [
          ...uploaded,
          ...defaultGalleryImages
            .filter((item) => !uploadedPaths.has(item.storage_path))
            .map((item) => ({ ...item, url: item.storage_path })),
        ],
      };
    }

    if (isSupabaseFetchFailure(error, "gallery")) {
      return {
        hasSectionColumn: false,
        items: defaultGalleryImages.map((item) => ({ ...item, url: item.storage_path })),
      };
    }
    throw new Error(`Could not load the farm gallery: ${error.message}`);
  }

  const mapped: GalleryDisplayItem[] = (data ?? []).map((item) => ({
    id: item.id,
    storage_path: item.storage_path,
    media_type: item.media_type,
    alt_text: item.alt_text,
    caption: item.caption,
    section: item.section || "recent",
    display_order: item.display_order,
    url:
      item.storage_path.startsWith("/") || item.storage_path.startsWith("http")
        ? item.storage_path
        : supabase.storage.from("gallery").getPublicUrl(item.storage_path).data.publicUrl,
  }));

  return { hasSectionColumn: true, items: mapped };
}

function getFallbackKnowledgeArticles(): KnowledgeArticle[] {
  return fallbackArticles.map((article, display_order) => ({
    slug: article.slug,
    category: article.category,
    title: article.title,
    excerpt: article.excerpt,
    body: article.paragraphs.join("\n\n"),
    image: article.image || "/Images/eggs-optimized.jpg",
    is_published: true,
    display_order,
  }));
}

function mapKnowledgeArticle(
  row: Database["public"]["Tables"]["knowledge_articles"]["Row"],
): KnowledgeArticle {
  return {
    slug: row.slug,
    category: row.category,
    title: row.title,
    excerpt: row.excerpt,
    body: row.body,
    image: row.image,
    is_published: row.is_published,
    display_order: row.display_order,
  };
}

export async function getKnowledgeArticles(): Promise<KnowledgeArticle[]> {
  if (!isSupabaseConfigured()) return getFallbackKnowledgeArticles();

  const { data, error } = await createSupabasePublicClient()
    .from("knowledge_articles")
    .select("*")
    .eq("is_published", true)
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    if (isMissingRelationError(error) || isSupabaseFetchFailure(error, "knowledge articles")) {
      return getFallbackKnowledgeArticles();
    }
    throw new Error(`Could not load knowledge articles: ${error.message}`);
  }

  return data.map(mapKnowledgeArticle);
}

export async function getKnowledgeArticleBySlug(slug: string): Promise<KnowledgeArticle | null> {
  const articles = await getKnowledgeArticles();
  return articles.find((article) => article.slug === slug) ?? null;
}

export async function getAdminKnowledgeArticles(): Promise<{
  articles: KnowledgeArticle[];
  tableReady: boolean;
}> {
  if (!isSupabaseConfigured()) {
    return { articles: getFallbackKnowledgeArticles(), tableReady: false };
  }

  const supabase = await createSupabaseSessionClient();
  const { data, error } = await supabase
    .from("knowledge_articles")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    if (isMissingRelationError(error) || isSupabaseFetchFailure(error, "admin knowledge articles")) {
      return { articles: getFallbackKnowledgeArticles(), tableReady: false };
    }
    throw new Error(`Could not load admin knowledge articles: ${error.message}`);
  }

  return { articles: data.map(mapKnowledgeArticle), tableReady: true };
}

export async function getPublishedCustomerFeedback(): Promise<CustomerReview[]> {
  if (!isSupabaseConfigured()) return [];

  const { data, error } = await createSupabasePublicClient()
    .from("inquiries")
    .select("name, subject, message")
    .eq("submission_type", "feedback")
    .eq("publication_consent", true)
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) {
    if (isMissingColumnError(error)) {
      console.warn("Customer feedback publishing is unavailable until the latest Supabase migration is applied.");
      return [];
    }
    if (isSupabaseFetchFailure(error, "published customer feedback")) return [];
    throw new Error(`Could not load published customer feedback: ${error.message}`);
  }

  return data.map((item) => ({
    quote: item.message,
    name: item.name,
    context: item.subject,
  }));
}

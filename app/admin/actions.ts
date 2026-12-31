"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireCmsAdmin } from "./auth";
import { createSupabaseActionClient } from "../../lib/supabase/server";
import type { Json } from "../../lib/supabase/database.types";
import { DEFAULT_STATIC_SEO_PAGES } from "../../lib/pageSeo";
import { defaultSitePageContent, type SitePageSlug } from "../../lib/sitePageContent";
import { PRODUCT_OFFERS } from "../../lib/productOffers";

export type CmsActionState = {
  message: string;
  success: boolean;
  savedSlug?: string;
  savedPageKey?: string;
};

const initialError: CmsActionState = {
  message: "Please review the form and try again.",
  success: false,
};

function readText(formData: FormData, key: string, maximum: number) {
  const value = formData.get(key);
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maximum);
}

function readBoolean(formData: FormData, key: string) {
  const value = formData.get(key);
  return value === "true" || value === "on" || value === "1";
}

function readJsonField<T>(formData: FormData, key: string, fallback: T): T {
  const raw = formData.get(key);
  if (typeof raw !== "string" || !raw.trim()) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function revalidatePublicPages(productSlug?: string) {
  revalidatePath("/", "layout");
  revalidatePath("/faq");
  revalidatePath("/contact");
  revalidatePath("/about");
  revalidatePath("/products");
  revalidatePath("/gallery");
  revalidatePath("/admin");
  revalidatePath("/admin/gallery");
  if (productSlug) {
    revalidatePath(`/products/${productSlug}`);
  }
}

async function getAdminClient() {
  await requireCmsAdmin();
  return createSupabaseActionClient();
}

export async function saveBusinessSettings(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const phonePrimary = readText(formData, "phone_primary", 40);
  const phoneSecondary = readText(formData, "phone_secondary", 40);
  const whatsappPhone = readText(formData, "whatsapp_phone", 24).replace(/\D/g, "");
  const email = readText(formData, "email", 254);
  const streetAddress = readText(formData, "street_address", 200);
  const addressLocality = readText(formData, "address_locality", 100);
  const postalCode = readText(formData, "postal_code", 20);
  const addressRegion = readText(formData, "address_region", 100);
  const addressCountry = readText(formData, "address_country", 100) || "NG";
  const weekdayHours = readText(formData, "weekday_hours", 100);
  const saturdayHours = readText(formData, "saturday_hours", 100);
  const sundayHours = readText(formData, "sunday_hours", 100);

  if (
    !phonePrimary ||
    whatsappPhone.length < 10 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !streetAddress ||
    !addressLocality ||
    !postalCode ||
    !addressRegion ||
    !weekdayHours ||
    !saturdayHours ||
    !sundayHours
  ) {
    return { ...initialError, message: "Complete the required fields with valid contact details." };
  }

  const supabase = await getAdminClient();
  const { error } = await supabase
    .from("business_settings")
    .upsert({
      id: true,
      phone_primary: phonePrimary,
      phone_secondary: phoneSecondary,
      whatsapp_phone: whatsappPhone,
      email,
      street_address: streetAddress,
      address_locality: addressLocality,
      postal_code: postalCode,
      address_region: addressRegion,
      address_country: addressCountry,
      weekday_hours: weekdayHours,
      saturday_hours: saturdayHours,
      sunday_hours: sundayHours,
    })
    .eq("id", true);

  if (error) return { ...initialError, message: `Could not save settings: ${error.message}` };
  revalidatePublicPages();
  return { message: "Business details saved.", success: true };
}

export async function createFaq(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const question = readText(formData, "question", 240);
  const answer = readText(formData, "answer", 5000);
  if (question.length < 3 || answer.length < 3) {
    return { ...initialError, message: "Enter a question and answer before adding the FAQ." };
  }

  const supabase = await getAdminClient();
  const { data: lastFaq } = await supabase
    .from("faqs")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  const { error } = await supabase.from("faqs").insert({
    question,
    answer,
    display_order: (lastFaq?.display_order ?? -1) + 1,
  });

  if (error) return { ...initialError, message: `Could not add FAQ: ${error.message}` };
  revalidatePublicPages();
  return { message: "FAQ added.", success: true };
}

export async function updateFaq(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const id = readText(formData, "id", 64);
  const question = readText(formData, "question", 240);
  const answer = readText(formData, "answer", 5000);
  if (!id || question.length < 3 || answer.length < 3) {
    return { ...initialError, message: "Enter a question and answer before saving." };
  }

  const supabase = await getAdminClient();
  const { error } = await supabase.from("faqs").update({ question, answer }).eq("id", id);
  if (error) return { ...initialError, message: `Could not save FAQ: ${error.message}` };
  revalidatePublicPages();
  return { message: "FAQ updated.", success: true };
}

export async function deleteFaq(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const id = readText(formData, "id", 64);
  if (!id) return initialError;

  const supabase = await getAdminClient();
  const { error } = await supabase.from("faqs").delete().eq("id", id);
  if (error) return { ...initialError, message: `Could not delete FAQ: ${error.message}` };
  revalidatePublicPages();
  return { message: "FAQ removed.", success: true };
}

export async function createMetric(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const icon = readText(formData, "icon", 20);
  const value = readText(formData, "value", 80);
  const label = readText(formData, "label", 120);
  if (!["chicken", "fish", "graduation", "farm", "heart"].includes(icon) || !value || label.length < 2) {
    return { ...initialError, message: "Choose an icon and enter a metric and label." };
  }

  const supabase = await getAdminClient();
  const { data: lastMetric } = await supabase
    .from("about_metrics")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  const { error } = await supabase.from("about_metrics").insert({
    icon: icon as "chicken" | "fish" | "graduation" | "farm" | "heart",
    value,
    label,
    display_order: (lastMetric?.display_order ?? -1) + 1,
  });

  if (error) return { ...initialError, message: `Could not add metric: ${error.message}` };
  revalidatePublicPages();
  return { message: "Metric added.", success: true };
}

export async function updateMetric(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const id = readText(formData, "id", 64);
  const value = readText(formData, "value", 80);
  const label = readText(formData, "label", 120);
  if (!id || !value || label.length < 2) {
    return { ...initialError, message: "Enter both a metric value and label." };
  }

  const supabase = await getAdminClient();
  const { error } = await supabase.from("about_metrics").update({ value, label }).eq("id", id);
  if (error) return { ...initialError, message: `Could not save metric: ${error.message}` };
  revalidatePublicPages();
  return { message: "Metric updated.", success: true };
}

export async function deleteMetric(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const id = readText(formData, "id", 64);
  if (!id) return initialError;

  const supabase = await getAdminClient();
  const { error } = await supabase.from("about_metrics").delete().eq("id", id);
  if (error) return { ...initialError, message: `Could not delete metric: ${error.message}` };
  revalidatePublicPages();
  return { message: "Metric removed.", success: true };
}

function buildProductPayload(formData: FormData) {
  const name = readText(formData, "name", 120);
  const rawSlug = readText(formData, "slug", 80);
  const slug = slugify(rawSlug || name);
  const tagline = readText(formData, "tagline", 240);
  const summary = readText(formData, "summary", 400);
  const description = readText(formData, "description", 3000);
  const image = readText(formData, "image", 600);
  const availability = readText(formData, "availability", 240);
  const isComingSoon = readBoolean(formData, "is_coming_soon");
  const showOnHome = readBoolean(formData, "show_on_home");
  const rawIcon = readText(formData, "icon", 20);
  const icon = ["chicken", "fish", "dog", "turkey", "egg", "farm"].includes(rawIcon)
    ? rawIcon
    : "farm";

  const benefits = readJsonField<string[]>(formData, "benefits_json", [])
    .map((s) => String(s).trim())
    .filter(Boolean);
  const trustHighlights = readJsonField<string[]>(formData, "trust_highlights_json", [])
    .map((s) => String(s).trim())
    .filter(Boolean);
  const whyChoose = readJsonField<{ title: string; description: string }[]>(formData, "why_choose_json", [])
    .map((item) => ({
      title: String(item.title ?? "").trim(),
      description: String(item.description ?? "").trim(),
    }))
    .filter((item) => item.title && item.description);
  const raisingProcess = readJsonField<{ step: number; title: string; description: string; image?: string }[]>(
    formData,
    "raising_process_json",
    [],
  )
    .map((item, idx) => ({
      step: idx + 1,
      title: String(item.title ?? "").trim(),
      description: String(item.description ?? "").trim(),
      ...(item.image ? { image: String(item.image).trim() } : {}),
    }))
    .filter((item) => item.title);
  const galleryImages = readJsonField<{ src: string; alt: string; crop?: "left" | "right" }[]>(
    formData,
    "gallery_images_json",
    [],
  )
    .map((item) => ({
      src: String(item.src ?? "").trim(),
      alt: String(item.alt ?? "").trim() || name,
      ...(item.crop === "left" || item.crop === "right" ? { crop: item.crop } : {}),
    }))
    .filter((item) => item.src);
  const orderOptions = readJsonField<string[]>(formData, "order_options_json", [])
    .map((s) => String(s).trim())
    .filter(Boolean);
  const faqs = readJsonField<{ question: string; answer: string }[]>(formData, "faqs_json", [])
    .map((item) => ({
      question: String(item.question ?? "").trim(),
      answer: String(item.answer ?? "").trim(),
    }))
    .filter((item) => item.question && item.answer);
  const rawReview = readJsonField<{ quote?: string; name?: string; context?: string } | null>(
    formData,
    "customer_review_json",
    null,
  );
  const customerReview =
    rawReview && rawReview.quote?.trim() && rawReview.name?.trim()
      ? {
          quote: rawReview.quote.trim(),
          name: rawReview.name.trim(),
          context: (rawReview.context ?? "").trim(),
        }
      : null;

  return {
    name,
    slug,
    tagline,
    summary,
    description,
    image,
    availability:
      availability ||
      (isComingSoon
        ? "Coming soon; not currently available to order."
        : "Available to order; confirm current size and quantities with us."),
    is_coming_soon: isComingSoon,
    show_on_home: showOnHome,
    icon,
    benefits: benefits as unknown as Json,
    trust_highlights: trustHighlights as unknown as Json,
    why_choose: whyChoose as unknown as Json,
    raising_process: raisingProcess as unknown as Json,
    gallery_images: galleryImages as unknown as Json,
    order_options: orderOptions as unknown as Json,
    faqs: faqs as unknown as Json,
    customer_review: customerReview as unknown as Json,
  };
}

export async function createProduct(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const payload = buildProductPayload(formData);
  if (payload.name.length < 2 || payload.slug.length < 2) {
    return { ...initialError, message: "Enter a valid product name and URL slug (at least 2 characters)." };
  }

  const supabase = await getAdminClient();
  const { data: lastProduct } = await supabase
    .from("products")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();

  const { error } = await supabase.from("products").insert({
    ...payload,
    display_order: (lastProduct?.display_order ?? -1) + 1,
  });

  if (error) {
    if (error.code === "23505") {
      return { ...initialError, message: `A product with slug "${payload.slug}" already exists.` };
    }
    return { ...initialError, message: `Could not add product: ${error.message}` };
  }

  revalidatePublicPages(payload.slug);
  return { message: `Product "${payload.name}" added and published.`, success: true };
}

export async function updateProduct(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const id = readText(formData, "id", 64);
  const payload = buildProductPayload(formData);
  if (!id || payload.name.length < 2 || payload.slug.length < 2) {
    return { ...initialError, message: "Enter a valid product name and slug before saving." };
  }

  const supabase = await getAdminClient();
  const { error } = await supabase.from("products").update(payload).eq("id", id);

  if (error) {
    if (error.code === "23505") {
      return { ...initialError, message: `Another product already uses slug "${payload.slug}".` };
    }
    return { ...initialError, message: `Could not update product: ${error.message}` };
  }

  revalidatePublicPages(payload.slug);
  return { message: `Product "${payload.name}" updated.`, success: true };
}

export async function saveProductOfferInventory(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const offerId = readText(formData, "offer_id", 80);
  const offer = PRODUCT_OFFERS.find((item) => item.id === offerId);
  if (!offer) {
    return { ...initialError, message: "Choose a valid product offer." };
  }

  const rawQuantity = formData.get("stock_quantity");
  if (typeof rawQuantity !== "string") {
    return { ...initialError, message: "Enter a valid stock quantity." };
  }

  const normalizedQuantity = rawQuantity.trim();
  const stockQuantity = normalizedQuantity === "" ? null : Number(normalizedQuantity);
  if (
    stockQuantity !== null &&
    (!Number.isFinite(stockQuantity) ||
      stockQuantity < 0 ||
      (offer.stockUnit !== "kg" && !Number.isInteger(stockQuantity)) ||
      (normalizedQuantity.split(".")[1]?.length ?? 0) > 2)
  ) {
    return {
      ...initialError,
      message: `Enter a non-negative${offer.stockUnit === "kg" ? " quantity with at most 2 decimal places" : " whole number"} for ${offer.displayName}.`,
    };
  }

  const supabase = await getAdminClient();
  const { error } = await supabase.from("product_offer_inventory").upsert(
    {
      offer_id: offer.id,
      product_slug: offer.productSlug,
      stock_quantity: stockQuantity,
    },
    { onConflict: "offer_id" },
  );

  if (error) {
    if (error.code === "42P01" || error.code === "PGRST205") {
      return {
        ...initialError,
        message:
          "Stock tracking is not set up. Run supabase/migrations/20261231000000_product_offer_inventory.sql first.",
      };
    }
    return { ...initialError, message: `Could not save stock quantity: ${error.message}` };
  }

  revalidatePublicPages();
  return { message: `Stock for ${offer.displayName} updated.`, success: true };
}

export async function deleteProduct(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const id = readText(formData, "id", 64);
  const slug = readText(formData, "slug", 80);
  if (!id) return initialError;

  const supabase = await getAdminClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return { ...initialError, message: `Could not remove product: ${error.message}` };

  revalidatePublicPages(slug);
  return { message: "Product removed from the website.", success: true };
}

export async function saveAboutContent(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const heroTitle = readText(formData, "hero_title", 180);
  const heroSubtitle = readText(formData, "hero_subtitle", 300);
  const heroDescription = readText(formData, "hero_description", 1000);
  const heroCtaLabel = readText(formData, "hero_cta_label", 80) || "Our story";
  const heroImage = readText(formData, "hero_image", 600);
  const introParagraphs = readJsonField<string[]>(formData, "intro_paragraphs_json", [])
    .map((paragraph) => String(paragraph).trim())
    .filter(Boolean);

  const storyLabel = readText(formData, "story_label", 80) || "Our story";
  const storyTitle = readText(formData, "story_title", 200);
  const storyParagraphs = readJsonField<string[]>(formData, "story_paragraphs_json", [])
    .map((s) => String(s).trim())
    .filter(Boolean);
  const storyImages = readJsonField<{ src: string; alt: string }[]>(formData, "story_images_json", [])
    .map((img) => ({
      src: String(img.src ?? "").trim(),
      alt: String(img.alt ?? "").trim() || "Favosa Farms story photo",
    }))
    .filter((img) => img.src);

  const missionLabel = readText(formData, "mission_label", 80) || "Our mission";
  const missionTitle = readText(formData, "mission_title", 300);
  const missionPoints = readJsonField<string[]>(formData, "mission_points_json", [])
    .map((s) => String(s).trim())
    .filter(Boolean);

  const valuesLabel = readText(formData, "values_label", 80) || "Our values";
  const valuesItems = readJsonField<{ icon: string; title: string; description: string }[]>(
    formData,
    "values_items_json",
    [],
  )
    .map((v) => ({
      icon: String(v.icon ?? "shield").trim() || "shield",
      title: String(v.title ?? "").trim(),
      description: String(v.description ?? "").trim(),
    }))
    .filter((v) => v.title && v.description);

  const commitmentTitle = readText(formData, "commitment_title", 160);
  const commitmentSubtitle = readText(formData, "commitment_subtitle", 240);
  const commitmentIntroParagraphs = readJsonField<string[]>(
    formData,
    "commitment_intro_paragraphs_json",
    [],
  )
    .map((paragraph) => String(paragraph).trim())
    .filter(Boolean);
  const commitmentItems = readJsonField<
    { icon: string; title: string; description: string }[]
  >(formData, "commitment_items_json", [])
    .map((item) => ({
      icon: String(item.icon ?? "leaf").trim() || "leaf",
      title: String(item.title ?? "").trim(),
      description: String(item.description ?? "").trim(),
    }))
    .filter((item) => item.title && item.description);
  const commitmentClosingParagraphs = readJsonField<string[]>(
    formData,
    "commitment_closing_paragraphs_json",
    [],
  )
    .map((paragraph) => String(paragraph).trim())
    .filter(Boolean);
  const promiseTitle = readText(formData, "promise_title", 160);
  const promiseIntro = readText(formData, "promise_intro", 1000);
  const promisePoints = readJsonField<string[]>(formData, "promise_points_json", [])
    .map((point) => String(point).trim())
    .filter(Boolean);

  const visionLabel = readText(formData, "vision_label", 80) || "Our vision";
  const visionTitle = readText(formData, "vision_title", 300);
  const visionImage = readText(formData, "vision_image", 600);
  const visionImageAlt = readText(formData, "vision_image_alt", 240);

  const founderLabel = readText(formData, "founder_label", 80) || "Meet the founder";
  const founderName = readText(formData, "founder_name", 140);
  const founderParagraphs = readJsonField<string[]>(formData, "founder_paragraphs_json", [])
    .map((s) => String(s).trim())
    .filter(Boolean);
  const founderImage = readText(formData, "founder_image", 600);
  const founderImageAlt = readText(formData, "founder_image_alt", 240);

  const impactLabel = readText(formData, "impact_label", 120) || "Our impact so far";
  const farmTitle = readText(formData, "farm_title", 120) || "Our Farm";
  const farmCtaLabel = readText(formData, "farm_cta_label", 120) || "View more photos & videos";
  const farmCtaHref = readText(formData, "farm_cta_href", 240) || "/gallery";
  const farmPhotos = readJsonField<{ src: string; alt: string }[]>(formData, "farm_photos_json", [])
    .map((img) => ({
      src: String(img.src ?? "").trim(),
      alt: String(img.alt ?? "").trim() || "Favosa Farms photo",
    }))
    .filter((img) => img.src);

  if (
    !heroTitle ||
    !storyTitle ||
    !missionTitle ||
    !visionTitle ||
    !founderName ||
    !commitmentTitle ||
    !promiseTitle
  ) {
    return {
      ...initialError,
      message: "Complete the required About, story, mission, vision, commitment, promise, and founder titles.",
    };
  }

  const supabase = await getAdminClient();
  const { error } = await supabase.from("about_content").upsert({
    id: true,
    hero_image: heroImage,
    hero_title: heroTitle,
    hero_subtitle: heroSubtitle,
    hero_description: heroDescription,
    hero_cta_label: heroCtaLabel,
    intro_paragraphs: introParagraphs as unknown as Json,
    story_label: storyLabel,
    story_title: storyTitle,
    story_paragraphs: storyParagraphs as unknown as Json,
    story_images: storyImages as unknown as Json,
    mission_label: missionLabel,
    mission_title: missionTitle,
    mission_points: missionPoints as unknown as Json,
    values_label: valuesLabel,
    values_items: valuesItems as unknown as Json,
    commitment_title: commitmentTitle,
    commitment_subtitle: commitmentSubtitle,
    commitment_intro_paragraphs: commitmentIntroParagraphs as unknown as Json,
    commitment_items: commitmentItems as unknown as Json,
    commitment_closing_paragraphs: commitmentClosingParagraphs as unknown as Json,
    promise_title: promiseTitle,
    promise_intro: promiseIntro,
    promise_points: promisePoints as unknown as Json,
    vision_label: visionLabel,
    vision_title: visionTitle,
    vision_image: visionImage,
    vision_image_alt: visionImageAlt,
    founder_label: founderLabel,
    founder_name: founderName,
    founder_paragraphs: founderParagraphs as unknown as Json,
    founder_image: founderImage,
    founder_image_alt: founderImageAlt,
    impact_label: impactLabel,
    farm_title: farmTitle,
    farm_cta_label: farmCtaLabel,
    farm_cta_href: farmCtaHref,
    farm_photos: farmPhotos as unknown as Json,
  });

  if (error) {
    return { ...initialError, message: `Could not save About page content: ${error.message}` };
  }

  revalidatePublicPages();
  return { message: "About page content & images saved.", success: true };
}

export async function saveSitePageContent(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const slug = readText(formData, "slug", 40) as SitePageSlug;
  if (!(slug in defaultSitePageContent)) {
    return { ...initialError, message: "Choose a valid website page before saving." };
  }

  const rawFields = formData.get("fields_json");
  if (typeof rawFields !== "string") {
    return { ...initialError, message: "Page content is missing. Please review the form and try again." };
  }

  let submittedFields: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(rawFields);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { ...initialError, message: "Page content must be a valid set of text fields." };
    }
    submittedFields = parsed as Record<string, unknown>;
  } catch {
    return { ...initialError, message: "Page content could not be read. Please review the form and try again." };
  }

  const fields: Record<string, string> = {};
  for (const key of Object.keys(defaultSitePageContent[slug])) {
    const value = submittedFields[key];
    if (typeof value !== "string") {
      return { ...initialError, message: `The "${key}" field is invalid. Refresh the page and try again.` };
    }
    const maximum = key.endsWith("_image") ? 600 : 5000;
    if (value.length > maximum) {
      return { ...initialError, message: `The "${key}" field exceeds ${maximum} characters.` };
    }
    fields[key] = value.trim();
  }

  const supabase = await getAdminClient();
  const { error } = await supabase
    .from("site_page_content")
    .upsert({ slug, fields: fields as unknown as Json });

  if (error) {
    return { ...initialError, message: `Could not save page content: ${error.message}` };
  }

  revalidatePublicPages();
  return { message: "Page content saved and published.", success: true };
}

export async function savePageSeo(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const pageType = readText(formData, "page_type", 20);
  const pageKey = readText(formData, "page_key", 100);
  const entryKey = readText(formData, "entry_key", 120);
  const originalSlug = readText(formData, "original_slug", 80);
  const rawSlug = readText(formData, "slug", 80);
  const slug = slugify(rawSlug);
  const seoTitle = readText(formData, "seo_title", 200);
  const metaDescription = readText(formData, "meta_description", 500);
  const ogTitle = readText(formData, "og_title", 200);
  const ogDescription = readText(formData, "og_description", 500);

  if (
    !["static", "product", "article"].includes(pageType) ||
    !seoTitle ||
    !metaDescription ||
    !ogTitle ||
    !ogDescription ||
    (rawSlug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/i.test(rawSlug))
  ) {
    return { ...initialError, message: "Enter a valid URL slug, SEO title, and all descriptions." };
  }

  if (pageType === "static") {
    const page = DEFAULT_STATIC_SEO_PAGES.find((item) => item.page_key === pageKey);
    if (!page || (page.page_key !== "home" && slug.length < 2) || (slug && slug.length < 2)) {
      return { ...initialError, message: "Choose a valid public page and URL slug." };
    }

    const reservedSlugs = new Set([
      "admin",
      "api",
      "_next",
      ...DEFAULT_STATIC_SEO_PAGES
        .filter((item) => item.page_key !== page.page_key && item.slug)
        .map((item) => item.slug),
    ]);
    if (slug && reservedSlugs.has(slug)) {
      return { ...initialError, message: "That URL slug is reserved for another website route." };
    }

    const supabase = await getAdminClient();
    const { error } = await supabase.from("page_seo").upsert({
      page_key: page.page_key,
      route_path: page.route_path,
      slug,
      seo_title: seoTitle,
      meta_description: metaDescription,
      og_title: ogTitle,
      og_description: ogDescription,
    });

    if (error) {
      if (error.code === "23505") {
        return { ...initialError, message: `The URL slug "${slug || "/"}" is already in use.` };
      }
      return { ...initialError, message: `Could not save page SEO settings: ${error.message}` };
    }

    const newPath = slug ? `/${slug}` : "/";
    revalidatePath(page.route_path);
    revalidatePath(newPath);
    revalidatePath("/admin");
    return {
      message: `SEO settings saved for ${page.label}.`,
      success: true,
      savedSlug: slug,
      savedPageKey: entryKey,
    };
  }

  if (slug.length < 2) {
    return { ...initialError, message: "Enter a URL slug with at least two characters." };
  }

  const supabase = await getAdminClient();
  if (pageType === "product") {
    const { data, error } = await supabase
      .from("products")
      .update({
        slug,
        seo_title: seoTitle,
        meta_description: metaDescription,
        og_title: ogTitle,
        og_description: ogDescription,
      })
      .eq("id", pageKey)
      .select("id, slug")
      .maybeSingle();

    if (error) {
      if (error.code === "23505") {
        return { ...initialError, message: `A product already uses the URL slug "${slug}".` };
      }
      return { ...initialError, message: `Could not save product SEO settings: ${error.message}` };
    }
    if (!data) return { ...initialError, message: "Product not found." };
    if (originalSlug) revalidatePath(`/products/${originalSlug}`);
    revalidatePath(`/products/${data.slug}`);
    revalidatePath("/products");
    revalidatePath("/admin");
    return {
      message: "Product SEO settings saved.",
      success: true,
      savedSlug: data.slug,
      savedPageKey: entryKey,
    };
  }

  if (!originalSlug) return { ...initialError, message: "Article could not be identified." };
  const { data, error } = await supabase
    .from("knowledge_articles")
    .update({
      slug,
      seo_title: seoTitle,
      meta_description: metaDescription,
      og_title: ogTitle,
      og_description: ogDescription,
    })
    .eq("slug", originalSlug)
    .select("slug")
    .maybeSingle();

  if (error) {
    if (error.code === "23505") {
      return { ...initialError, message: `An article already uses the URL slug "${slug}".` };
    }
    return { ...initialError, message: `Could not save article SEO settings: ${error.message}` };
  }
  if (!data) return { ...initialError, message: "Article not found." };
  revalidatePath(`/knowledge-hub/${originalSlug}`);
  revalidatePath(`/knowledge-hub/${data.slug}`);
  revalidatePath("/knowledge-hub");
  revalidatePath("/admin");
  return {
    message: "Article SEO settings saved.",
    success: true,
    savedSlug: data.slug,
    savedPageKey: entryKey,
  };
}

export async function updateInquiryStatus(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const id = readText(formData, "id", 64);
  const status = readText(formData, "status", 20);
  if (!id || !["new", "contacted", "closed"].includes(status)) {
    return { message: "Invalid enquiry status.", success: false };
  }

  const supabase = await getAdminClient();
  const { error } = await supabase
    .from("inquiries")
    .update({ status: status as "new" | "contacted" | "closed" })
    .eq("id", id);

  if (error) return { message: `Could not update enquiry: ${error.message}`, success: false };
  revalidatePath("/admin");
  return { message: "Status updated.", success: true };
}

function buildKnowledgeArticlePayload(
  formData: FormData,
):
  | {
      error: string;
    }
  | {
      payload: {
        title: string;
        slug: string;
        category: string;
        excerpt: string;
        body: string;
        image: string;
      };
    } {
  const title = readText(formData, "title", 180);
  const slug = slugify(readText(formData, "slug", 80) || title);
  const category = readText(formData, "category", 80);
  const excerpt = readText(formData, "excerpt", 500);
  const body = readText(formData, "body", 20000);
  const image = readText(formData, "image", 600) || "/Images/eggs-optimized.jpg";

  if (
    title.length < 3 ||
    slug.length < 3 ||
    !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
    category.length < 2 ||
    excerpt.length < 3 ||
    body.length < 5
  ) {
    return {
      error: "Enter a valid title, URL slug, category, excerpt, and article body.",
    };
  }
  if (!image.startsWith("/") && !/^https:\/\//i.test(image)) {
    return { error: "Use a site image path or a secure HTTPS image URL." };
  }

  return {
    payload: { title, slug, category, excerpt, body, image },
  };
}

export async function createKnowledgeArticle(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const result = buildKnowledgeArticlePayload(formData);
  if ("error" in result) return { ...initialError, message: result.error };

  const supabase = await getAdminClient();
  const { data: lastArticle, error: orderError } = await supabase
    .from("knowledge_articles")
    .select("display_order")
    .order("display_order", { ascending: false })
    .limit(1)
    .maybeSingle();
  if (orderError) {
    return { ...initialError, message: `Could not prepare article order: ${orderError.message}` };
  }

  const { error } = await supabase.from("knowledge_articles").insert({
    ...result.payload,
    display_order: (lastArticle?.display_order ?? -1) + 1,
  });
  if (error) {
    if (error.code === "23505") {
      return { ...initialError, message: `An article with slug "${result.payload.slug}" already exists.` };
    }
    return { ...initialError, message: `Could not create article: ${error.message}` };
  }

  revalidatePath("/knowledge-hub");
  revalidatePath(`/knowledge-hub/${result.payload.slug}`);
  revalidatePath("/admin");
  return { message: "Article saved as a draft.", success: true };
}

export async function updateKnowledgeArticle(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const originalSlug = readText(formData, "original_slug", 80);
  const result = buildKnowledgeArticlePayload(formData);
  if ("error" in result) return { ...initialError, message: result.error };
  if (!originalSlug) return { ...initialError, message: "Article could not be identified." };

  const supabase = await getAdminClient();
  const { data, error } = await supabase
    .from("knowledge_articles")
    .update(result.payload)
    .eq("slug", originalSlug)
    .select("slug")
    .maybeSingle();
  if (error) {
    if (error.code === "23505") {
      return { ...initialError, message: `An article with slug "${result.payload.slug}" already exists.` };
    }
    return { ...initialError, message: `Could not update article: ${error.message}` };
  }
  if (!data) return { ...initialError, message: "Article not found." };

  revalidatePath("/knowledge-hub");
  revalidatePath(`/knowledge-hub/${originalSlug}`);
  revalidatePath(`/knowledge-hub/${result.payload.slug}`);
  revalidatePath("/admin");
  return { message: "Article updated.", success: true };
}

export async function setKnowledgeArticlePublication(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const slug = readText(formData, "slug", 80);
  const isPublished = formData.get("is_published");
  if (!slug || (isPublished !== "true" && isPublished !== "false")) {
    return { ...initialError, message: "Article publication details are invalid." };
  }

  const supabase = await getAdminClient();
  const { data, error } = await supabase
    .from("knowledge_articles")
    .update({ is_published: isPublished === "true" })
    .eq("slug", slug)
    .select("slug")
    .maybeSingle();
  if (error) return { ...initialError, message: `Could not update publication status: ${error.message}` };
  if (!data) return { ...initialError, message: "Article not found." };

  revalidatePath("/knowledge-hub");
  revalidatePath(`/knowledge-hub/${slug}`);
  revalidatePath("/admin");
  return {
    message: isPublished === "true" ? "Article published." : "Article unpublished.",
    success: true,
  };
}

export async function deleteKnowledgeArticle(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const slug = readText(formData, "slug", 80);
  if (!slug) return { ...initialError, message: "Article could not be identified." };

  const supabase = await getAdminClient();
  const { data, error } = await supabase
    .from("knowledge_articles")
    .delete()
    .eq("slug", slug)
    .select("slug")
    .maybeSingle();
  if (error) return { ...initialError, message: `Could not delete article: ${error.message}` };
  if (!data) return { ...initialError, message: "Article not found." };

  revalidatePath("/knowledge-hub");
  revalidatePath(`/knowledge-hub/${slug}`);
  revalidatePath("/admin");
  return { message: "Article deleted.", success: true };
}

export async function setFeedbackPublication(
  _previousState: CmsActionState,
  formData: FormData,
): Promise<CmsActionState> {
  const id = readText(formData, "id", 64);
  const isPublished = formData.get("is_published");
  if (!id || (isPublished !== "true" && isPublished !== "false")) {
    return { ...initialError, message: "Feedback publication details are invalid." };
  }

  const supabase = await getAdminClient();
  let updateQuery = supabase
    .from("inquiries")
    .update({ is_published: isPublished === "true" })
    .eq("id", id)
    .eq("submission_type", "feedback");
  if (isPublished === "true") {
    updateQuery = updateQuery.eq("publication_consent", true);
  }

  const { data, error } = await updateQuery.select("id").maybeSingle();
  if (error) return { ...initialError, message: `Could not update feedback: ${error.message}` };
  if (!data) {
    return {
      ...initialError,
      message: "Feedback not found or customer permission is missing.",
    };
  }

  revalidatePath("/success-stories");
  revalidatePath("/admin");
  return {
    message: isPublished === "true" ? "Feedback published." : "Feedback unpublished.",
    success: true,
  };
}

export async function signOutCms() {
  const supabase = await createSupabaseActionClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(`Could not sign out: ${error.message}`);
  redirect("/admin/login");
}

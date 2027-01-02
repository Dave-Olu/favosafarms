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
  DEFAULT_STATIC_SEO_PAGES,
  type StaticSeoPage,
  type StaticSeoPageKey,
} from "./pageSeo";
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
  seo_title: string;
  meta_description: string;
  og_title: string;
  og_description: string;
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

export type ProductOfferInventory = Record<string, number | null>;

export type KnowledgeArticle = Omit<Article, "paragraphs"> & {
  body: string;
  image: string;
  seo_title: string;
  meta_description: string;
  og_title: string;
  og_description: string;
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
  intro_paragraphs: string[];
  story_label: string;
  story_title: string;
  story_paragraphs: string[];
  story_images: AboutImageItem[];
  mission_label: string;
  mission_title: string;
  mission_points: string[];
  values_label: string;
  values_items: AboutValueItem[];
  commitment_title: string;
  commitment_subtitle: string;
  commitment_intro_paragraphs: string[];
  commitment_items: AboutValueItem[];
  commitment_closing_paragraphs: string[];
  promise_title: string;
  promise_intro: string;
  promise_points: string[];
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

const dogFamilyPortraitPath = "/Images/dogs-family-portrait.jpeg";
const dogFamilyPortraitAlt = "Two adult dogs with three puppies at Favosa Farms";
const dogProductImagePath = "/Images/dogs-hero-20270102.png";
const dogProductGalleryImages = [
  { src: dogFamilyPortraitPath, alt: dogFamilyPortraitAlt },
  { src: "/Images/rottweiler-puppies.png", alt: "Rottweiler puppies at Favosa Farms" },
  { src: "/Images/boerboel-puppies.png", alt: "Boerboel puppies at Favosa Farms" },
];
const storyTeamLegacyPath = "/Images/story-team.png";
const storyTeamImagePath = "/Images/story-team-current.png";
const catfishPondPath = "/Images/catfish-pond-current.png";
const catfishPondAlt = "Catfish swimming in a farm pond";
const driedFishPath = "/Images/dried-fish-20270102.png";
const driedFishAlt = "Dried catfish prepared at Favosa Farms";
const layersEggsPath = "/Images/layers-hens-eggs-20270101.png";
const layersEggsAlt = "Layer hens in a poultry house with eggs in trays";
const quailImagePath = "/Images/quails-with-eggs.png";
const quailImageAlt = "Quails beside a bowl of quail eggs";
const quailEggsImagePath = "/Images/quail-eggs-20270102.png";
const quailEggsImageAlt = "Fresh quail eggs in a bowl at Favosa Farms";
const pigImagePath = "/Images/pigs-current.png";
const pigImageAlt = "Pigs raised at Favosa Farms";
const legacyDogImagePaths = new Set([
  "/Images/dog-sit-optimized.jpg",
  "/Images/dog-rottweiler.png",
  "/Images/09-gallery-dogs-kennel.png",
  "/Images/story-man-with-dog.png",
  "/Images/dogs-family-portrait.png",
  "/Images/dogs-family-portrait.jpeg",
  dogProductImagePath,
]);
const legacyCatfishImagePaths = new Set([
  "/Images/catfish.png",
  "/Images/catfish-farm-pond.png",
  "/Images/story-fish-ponds.png",
  "/Images/gallery-ponds-aerial.png",
]);
const legacyStoryImagePaths = new Set([
  ...legacyDogImagePaths,
  ...legacyCatfishImagePaths,
  "/Images/story-broiler-man.png",
]);

function normalizeDogPhotos(images: AboutImageItem[]): AboutImageItem[] {
  return images.map((image) =>
    legacyDogImagePaths.has(image.src)
      ? { ...image, src: dogFamilyPortraitPath, alt: dogFamilyPortraitAlt }
      : image,
  );
}

function removeFounderGalleryItems(items: GalleryDisplayItem[]): GalleryDisplayItem[] {
  return items.filter(
    (item) =>
      item.media_type !== "image" ||
      !/founder/i.test(`${item.storage_path} ${item.alt_text} ${item.caption}`),
  );
}

function normalizeDogProductImage(image: string): string {
  if (image === dogProductImagePath) return image;
  return legacyDogImagePaths.has(image) ? dogProductImagePath : image;
}

function normalizeDogProductGallery(
  images: CmsProduct["gallery_images"],
): CmsProduct["gallery_images"] {
  if (
    images.length === 0 ||
    images.every((image) => legacyDogImagePaths.has(image.src))
  ) {
    return dogProductGalleryImages;
  }
  return images.map((image) =>
    legacyDogImagePaths.has(image.src) ? dogProductGalleryImages[0] : image,
  );
}

function normalizeCatfishPhotos(images: AboutImageItem[]): AboutImageItem[] {
  return images.map((image) =>
    legacyCatfishImagePaths.has(image.src)
      ? { ...image, src: catfishPondPath, alt: catfishPondAlt }
      : image,
  );
}

function normalizeStoryImages(images: AboutImageItem[]): AboutImageItem[] {
  if (images.some((image) => legacyStoryImagePaths.has(image.src))) {
    return defaultAboutContent.story_images;
  }
  return images.map((image) =>
    image.src === storyTeamLegacyPath
      ? { ...image, src: storyTeamImagePath }
      : image,
  );
}

function normalizeDogGalleryItems(items: GalleryDisplayItem[]): GalleryDisplayItem[] {
  const dogImages = items.filter(
    (item) =>
      item.media_type === "image" &&
      (item.section === "dogs" ||
        item.storage_path === dogFamilyPortraitPath ||
        legacyDogImagePaths.has(item.storage_path)),
  );
  if (dogImages.length === 0) return items;

  const [firstDogImage] = dogImages.sort((a, b) => a.display_order - b.display_order);
  const captions = ["Dogs and puppies", "Rottweiler puppies", "Boerboel puppies"];
  const replacements = dogProductGalleryImages.map((image, index): GalleryDisplayItem => ({
    ...firstDogImage,
    id: `dogs-${index}`,
    storage_path: image.src,
    media_type: "image",
    alt_text: image.alt,
    caption: captions[index],
    section: "dogs",
    display_order: firstDogImage.display_order + index,
    url: image.src,
  }));
  return [
    ...items.filter((item) => !dogImages.includes(item)),
    ...replacements,
  ].sort((a, b) => a.display_order - b.display_order);
}

function normalizeCatfishGalleryItems(items: GalleryDisplayItem[]): GalleryDisplayItem[] {
  const catfishImages = items.filter(
    (item) =>
      item.media_type === "image" &&
      (item.section === "catfish" ||
        item.storage_path === catfishPondPath ||
        legacyCatfishImagePaths.has(item.storage_path)),
  );
  if (catfishImages.length === 0) return items;

  const [firstCatfishImage] = catfishImages.sort((a, b) => a.display_order - b.display_order);
  const replacement: GalleryDisplayItem = {
    ...firstCatfishImage,
    storage_path: catfishPondPath,
    media_type: "image",
    alt_text: catfishPondAlt,
    caption: "Catfish pond",
    section: "catfish",
    url: catfishPondPath,
  };
  return [
    ...items.filter((item) => !catfishImages.includes(item)),
    replacement,
  ].sort((a, b) => a.display_order - b.display_order);
}

export type SitePageContent = {
  fields: SitePageFields;
};

export const defaultSettings: BusinessSettings = {
  phone_primary: "07068163888",
  phone_secondary: "08073228022",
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
  { id: "farmers", icon: "graduation", value: "50+", label: "Farmers Trained", display_order: 2 },
  { id: "farms", icon: "farm", value: "150+", label: "Farms Supported", display_order: 3 },
  { id: "families", icon: "heart", value: "Thousands", label: "Families Served", display_order: 4 },
];

export const defaultAboutContent: AboutContent = {
  hero_image: "/Images/hero-farm-aerial-no-text.png",
  hero_title: "About Favosa Farms",
  hero_subtitle: "Our story. Our mission.\nOur commitment to healthy living.",
  hero_description:
    "At Favosa Farms, we believe that the true value of farming is not measured by what leaves the farm but by the lives it nourishes.",
  hero_cta_label: "Our story",
  intro_paragraphs: [
    "We believe food should be produced with conscience, livestock should be raised with care, and farming should be conducted with integrity. In a world where food production is increasingly driven by speed and volume, we choose to stand for something greater: doing things the right way, even when the right way demands more.",
    "Favosa Farms is built on the conviction that healthy living begins at the source. Through responsible poultry production, fish farming, animal husbandry, and professional agricultural services, we are committed to delivering value that extends beyond the farm gate. Our philosophy is simple but uncompromising: People matter. Food matters. How we produce it matters.",
    "",
    "We are building more than a farm. We are building a trusted agricultural brand, one that consumers can believe in, farmers can learn from, and future generations can be proud of. Favosa Farms is our commitment to a better way of farming and a better way of nourishing lives.",
    "",
  ],
  story_label: "Our story",
  story_title: "A Vision Born from a Different Way of Thinking",
  story_paragraphs: [
    "Favosa Farms began in 2017 with a belief that agriculture could and should be done differently. ",
    "We saw farming not merely as a means of production but as a responsibility to the people who depend on what we produce. Every bird raised, every fish harvested, and every agricultural decision carries a responsibility that reaches far beyond the farm. That understanding became the foundation of Favosa Farms.",
    "",
    "",
    "Today, our ambition reaches beyond raising livestock and cultivating fish. We are developing a brand that champions drug-free farming practices, promotes agricultural knowledge, and encourages a culture of doing things properly.",
    "We envision a future where the Favosa name is recognised in homes, markets, and agricultural communities not simply because of what we produce but because of what we stand for. Our story is still unfolding. Every step forward is guided by the same principle that inspired our beginning: Do it right. Do it responsibly. Do it for the people.",
    "",
  ],
  story_images: [
    {
      src: storyTeamImagePath,
      alt: "Three Favosa Farms team members in branded uniforms",
    },
    {
      src: "/Images/story-farmer-chicken.png",
      alt: "Favosa Farms team member with a broiler chicken",
    },
    {
      src: "/Images/story-chicken-processing.png",
      alt: "Farm worker preparing a dressed chicken at the farm",
    },
  ],
  mission_label: "Our mission",
  mission_title:
    "To produce wholesome, quality farm products through responsible, drug-free farming practices while empowering farmers with the knowledge, skills, and solutions to build sustainable agricultural enterprises.",
  mission_points: [],
  values_label: "Our values",
  values_items: [
    { icon: "shield", title: "Integrity", description: "We do what is right, always." },
    { icon: "rosette", title: "Quality", description: "We never compromise on quality." },
    { icon: "graduation", title: "Education", description: "We teach, learn and empower." },
    { icon: "leaf", title: "Sustainability", description: "We care for our land, animals and future." },
  ],
  commitment_title: "Our Commitment to Healthy Living",
  commitment_subtitle: "Because Every Life We Nourish Matters.",
  commitment_intro_paragraphs: [
    "At Favosa Farms, healthy living is not a marketing slogan. It is the reason behind our approach to farming.",
    "We understand that food is more than a product. It is part of people's daily lives, their families, their health, and their future. That understanding places a responsibility on us to produce with care, discipline, and integrity.",
  ],
  commitment_items: [
    {
      icon: "shield",
      title: "Drug-Free Farming",
      description:
        "We champion responsible production practices that avoid routine or unnecessary drug use while maintaining animal health and welfare through proper husbandry, biosecurity, and preventive management.",
    },
    {
      icon: "rosette",
      title: "Food with Integrity",
      description:
        "We strive to deliver quality farm products produced under hygienic and responsible conditions.",
    },
    {
      icon: "heart",
      title: "People Before Production",
      description:
        "We believe productivity must never come at the expense of the well-being of the people who consume our products.",
    },
    {
      icon: "leaf",
      title: "Responsible Animal Care",
      description:
        "We promote proper nutrition, humane handling, and sound management practices throughout our production systems.",
    },
    {
      icon: "graduation",
      title: "A Healthier Future",
      description:
        "We continuously seek better ways to farm, reduce waste, improve quality, and contribute positively to the communities we serve.",
    },
  ],
  commitment_closing_paragraphs: [
    "We recognise that trust is earned, not claimed. That is why our commitment to healthy living must be reflected in our practices, our products, and the standards we uphold.",
    "At Favosa Farms, we do not simply ask people to trust our food. We work to give them a reason to.",
  ],
  promise_title: "The Favosa Promise",
  promise_intro:
    "We believe the future of agriculture belongs to those who understand that food production is a privilege and a responsibility. Our promise is to remain committed to the principles that define us:",
  promise_points: [
    "Integrity in our practices.",
    "Quality in our products.",
    "Responsibility in our production.",
    "Care for the lives we nourish.",
  ],
  vision_label: "Our vision",
  vision_title:
    "To become Nigeria's leading trusted healthy food agricultural brand, a household name recognised for integrity, responsible farming, and a lasting commitment to nourishing lives.",
  vision_image: "/Images/vision-farm-sign.png",
  vision_image_alt: "Favosa Farms entrance signboard set amidst lush green trees",
  founder_label: "Meet the founder",
  founder_name: "Favour Osagie",
  founder_paragraphs: [
    "The Vision Behind Favosa Farms",
    "Favour Osagie is the visionary behind Favosa Farms Limited, an agricultural enterprise founded in 2017 on the belief that farming should be done with integrity, purpose, and a deep sense of responsibility to human life.",
    "With a background in computing, information systems, and project management, he brings a blend of technical knowledge, strategic thinking, and practical experience to the agricultural sector. His approach to farming is driven by a simple conviction: the future of agriculture must be built on quality, responsibility, and trust.",
    "His passion extends beyond producing food to developing farmers, promoting responsible farming practices, and creating agricultural systems that are both sustainable and commercially viable.",
    "Through Favosa Farms, he is building a brand that champions drug-free farming, healthy living, and the principle of doing things the right way—even when it is not the easiest way. His ambition is to see Favosa Farms become a household name and one of Nigeria's most trusted healthy-food brands, recognised not merely for what it produces but for the values it represents.",
    "",
    "“I believe farming is more than a business. It is a responsibility to the lives we nourish. At Favosa Farms, we are committed to doing things right, producing with purpose and building a legacy of trust.”",
    "— Favour Osagie, Founder, Favosa Farms Limited."
  ],
  founder_image: "/Images/founder-portrait-current.png",
  founder_image_alt: "Favour Osagie, Founder of Favosa Farms",
  impact_label: "Our impact so far",
  farm_title: "Our Farm",
  farm_cta_label: "View more photos & videos",
  farm_cta_href: "/gallery",
  farm_photos: [
    {
      src: "/Images/farm-dogs-20270102.jpg",
      alt: "Two adult dogs with their puppies at Favosa Farms",
    },
    {
      src: "/Images/farm-broilers-20270102.png",
      alt: "Healthy broiler flock at Favosa Farms",
    },
    {
      src: "/Images/farm-dressed-chicken-20270102.png",
      alt: "Freshly dressed chickens prepared at the farm",
    },
    {
      src: "/Images/farm-quail-eggs-20270102.png",
      alt: "Quails and quail eggs at Favosa Farms",
    },
    {
      src: "/Images/farm-layers-eggs-20270102.png",
      alt: "Layer hens and eggs at Favosa Farms",
    },
  ],
};

export const defaultGalleryImages: Omit<GalleryDisplayItem, "url">[] = [
  { id: "farm-0", section: "farm", storage_path: "/Images/hero-farm-aerial.png", media_type: "image", alt_text: "Aerial view of Favosa Farms", caption: "The Favosa Farms landscape", display_order: 0 },
  { id: "farm-1", section: "farm", storage_path: "/Images/hero-farm-aerial-no-text.png", media_type: "image", alt_text: "Aerial view of the farm", caption: "", display_order: 1 },
  { id: "farm-2", section: "farm", storage_path: "/Images/vision-farm-sign.png", media_type: "image", alt_text: "Favosa Farms vision sign", caption: "Our vision", display_order: 2 },
  { id: "farm-4", section: "farm", storage_path: "/Images/man-doing-household-tasks-optimized.jpg", media_type: "image", alt_text: "Life at Favosa Farms", caption: "", display_order: 4 },
  { id: "poultry-0", section: "poultry", storage_path: "/Images/broilers-in-poultry-house.png", media_type: "image", alt_text: "Broiler chickens inside a poultry house", caption: "Our broiler flock", display_order: 5 },
  { id: "poultry-1", section: "poultry", storage_path: "/Images/story-farmer-chicken.png", media_type: "image", alt_text: "Farm worker caring for a broiler chicken", caption: "Daily poultry care", display_order: 6 },
  { id: "poultry-2", section: "poultry", storage_path: "/Images/broilers.png", media_type: "image", alt_text: "Healthy broiler birds", caption: "Broilers", display_order: 7 },
  { id: "poultry-3", section: "poultry", storage_path: "/Images/feed-homepage.png", media_type: "image", alt_text: "Poultry feed stored at the farm", caption: "Quality poultry feed", display_order: 8 },
  { id: "poultry-4", section: "poultry", storage_path: "/Images/fresh-dressed-chickens.png", media_type: "image", alt_text: "Freshly dressed chickens prepared at the farm", caption: "Fresh dressed poultry", display_order: 9 },
  { id: "poultry-5", section: "poultry", storage_path: "/Images/chicken-on-scale.png", media_type: "image", alt_text: "Dressed chicken being weighed on a digital scale", caption: "Weighing dressed poultry", display_order: 10 },
  { id: "catfish-0", section: "catfish", storage_path: catfishPondPath, media_type: "image", alt_text: catfishPondAlt, caption: "Catfish pond", display_order: 11 },
  { id: "products-0", section: "products", storage_path: "/Images/eggs-optimized.jpg", media_type: "image", alt_text: "Fresh Favosa Farms eggs", caption: "Fresh eggs", display_order: 15 },
  { id: "products-1", section: "products", storage_path: "/Images/turkey.png", media_type: "image", alt_text: "Farm turkey", caption: "Turkey", display_order: 16 },
  { id: "dogs-0", section: "dogs", storage_path: dogFamilyPortraitPath, media_type: "image", alt_text: dogFamilyPortraitAlt, caption: "Dogs and puppies", display_order: 17 },
  { id: "farm-5", section: "farm", storage_path: "/Images/farm-worker-fish-pond.png", media_type: "image", alt_text: "Farm worker standing beside a fish pond", caption: "Our farm team", display_order: 21 },
  { id: "poultry-6", section: "poultry", storage_path: "/Images/chicken-on-scale-closeup.png", media_type: "image", alt_text: "Chicken on a weighing scale", caption: "Poultry weighing", display_order: 22 },
  { id: "poultry-7", section: "poultry", storage_path: "/Images/chicken-breast-current.png", media_type: "image", alt_text: "Fresh chicken breast prepared for customers", caption: "Chicken portions", display_order: 23 },
  { id: "products-2", section: "products", storage_path: "/Images/chicken-portions.png", media_type: "image", alt_text: "Fresh chicken portions arranged in a bowl", caption: "Prepared chicken portions", display_order: 24 },
  { id: "products-3", section: "products", storage_path: "/Images/dressed-chicken-basin.png", media_type: "image", alt_text: "Dressed chickens prepared for customers", caption: "Farm-fresh chicken", display_order: 25 },
  { id: "poultry-8", section: "poultry", storage_path: "/Images/chicken-laps.png", media_type: "image", alt_text: "Fresh chicken leg portions", caption: "Chicken portions", display_order: 26 },
  { id: "poultry-9", section: "poultry", storage_path: "/Images/gallery-chicken-with-peppers.png", media_type: "image", alt_text: "Fresh whole chickens garnished with red peppers", caption: "Fresh whole chicken", display_order: 27 },
  { id: "products-4", section: "products", storage_path: quailEggsImagePath, media_type: "image", alt_text: quailEggsImageAlt, caption: "Quail eggs", display_order: 28 },
  { id: "products-5", section: "products", storage_path: "/Images/quail-eggs-bowl.png", media_type: "image", alt_text: "Quail eggs presented in a glass bowl", caption: "Fresh quail eggs", display_order: 29 },
  { id: "poultry-10", section: "poultry", storage_path: "/Images/gallery-chicken-portions-peppers.png", media_type: "image", alt_text: "Fresh chicken portions with red peppers", caption: "Fresh chicken portions", display_order: 30 },
  { id: "poultry-11", section: "poultry", storage_path: "/Images/gallery-whole-chickens.png", media_type: "image", alt_text: "Whole fresh chickens arranged for preparation", caption: "Farm-fresh poultry", display_order: 31 },
  { id: "products-6", section: "products", storage_path: driedFishPath, media_type: "image", alt_text: driedFishAlt, caption: "Dried Catfish", display_order: 32 },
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
  const featuredOnHome = ["broilers", "catfish", "dogs", "turkey"].includes(p.slug);
  return {
    id: `fallback-${p.slug}`,
    slug: p.slug,
    name: p.name,
    seo_title: `${p.name} | Favosa Farms`,
    meta_description: p.summary,
    og_title: `${p.name} from Favosa Farms`,
    og_description: p.summary,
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

function mapStaticSeoPage(
  fallback: StaticSeoPage,
  row?: Pick<
    Partial<StaticSeoPage>,
    "slug" | "seo_title" | "meta_description" | "og_title" | "og_description"
  > | null,
): StaticSeoPage {
  return {
    ...fallback,
    slug: row?.slug ?? fallback.slug,
    seo_title: row?.seo_title || fallback.seo_title,
    meta_description: row?.meta_description || fallback.meta_description,
    og_title: row?.og_title || fallback.og_title,
    og_description: row?.og_description || fallback.og_description,
  };
}

export async function getStaticSeoPages(): Promise<{
  pages: StaticSeoPage[];
  tableReady: boolean;
}> {
  const defaults = DEFAULT_STATIC_SEO_PAGES.map((page) => ({ ...page }));
  if (!isSupabaseConfigured()) return { pages: defaults, tableReady: false };

  const { data, error } = await createSupabasePublicClient()
    .from("page_seo")
    .select("page_key, slug, seo_title, meta_description, og_title, og_description");

  if (error) {
    if (isMissingRelationError(error) || isSupabaseFetchFailure(error, "page SEO settings")) {
      return { pages: defaults, tableReady: false };
    }
    throw new Error(`Could not load page SEO settings: ${error.message}`);
  }

  const savedPages = new Map((data ?? []).map((page) => [page.page_key, page]));
  return {
    pages: DEFAULT_STATIC_SEO_PAGES.map((page) =>
      mapStaticSeoPage(page, savedPages.get(page.page_key)),
    ),
    tableReady: true,
  };
}

export async function getStaticSeoPage(pageKey: StaticSeoPageKey): Promise<StaticSeoPage> {
  const fallback = DEFAULT_STATIC_SEO_PAGES.find((page) => page.page_key === pageKey);
  if (!fallback) throw new Error(`Unknown static SEO page: ${pageKey}`);
  if (!isSupabaseConfigured()) return fallback;

  const { data, error } = await createSupabasePublicClient()
    .from("page_seo")
    .select("page_key, slug, seo_title, meta_description, og_title, og_description")
    .eq("page_key", pageKey)
    .maybeSingle();

  if (error) {
    if (isMissingRelationError(error) || isSupabaseFetchFailure(error, `${pageKey} SEO settings`)) {
      return fallback;
    }
    throw new Error(`Could not load ${pageKey} SEO settings: ${error.message}`);
  }

  return mapStaticSeoPage(fallback, data);
}

export async function getStaticSeoPageBySlug(slug: string): Promise<StaticSeoPage | null> {
  if (!isSupabaseConfigured()) return null;

  const { data, error } = await createSupabasePublicClient()
    .from("page_seo")
    .select("page_key, slug, seo_title, meta_description, og_title, og_description")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    if (isMissingRelationError(error) || isSupabaseFetchFailure(error, "custom page URL")) {
      return null;
    }
    throw new Error(`Could not resolve custom page URL: ${error.message}`);
  }

  if (!data) return null;
  const fallback = DEFAULT_STATIC_SEO_PAGES.find((page) => page.page_key === data.page_key);
  return fallback ? mapStaticSeoPage(fallback, data) : null;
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
  return data.map((metric) =>
    metric.icon === "graduation" &&
    metric.label === "Farmers Trained" &&
    metric.value === "300+"
      ? { ...metric, value: "50+" }
      : metric,
  );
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
    seo_title: row.seo_title || `${row.name} | Favosa Farms`,
    meta_description: row.meta_description || row.summary,
    og_title: row.og_title || `${row.name} from Favosa Farms`,
    og_description: row.og_description || row.meta_description || row.summary,
    tagline: row.tagline,
    summary: row.summary,
    description: row.description,
    image:
      row.slug === "dogs"
        ? normalizeDogProductImage(row.image)
        : row.slug === "catfish"
          ? catfishPondPath
          : row.slug === "layers"
            ? layersEggsPath
            : row.slug === "quail"
              ? quailImagePath
              : row.slug === "quail-eggs"
                ? quailEggsImagePath
              : row.slug === "pigs"
                ? pigImagePath
                : row.image,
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
    gallery_images:
      row.slug === "dogs"
        ? normalizeDogProductGallery(
            asObjectArray<{ src: string; alt: string; crop?: "left" | "right" }>(
              row.gallery_images,
            ),
          )
        : row.slug === "catfish"
          ? [
              { src: catfishPondPath, alt: catfishPondAlt },
              { src: driedFishPath, alt: driedFishAlt },
            ]
          : row.slug === "layers"
            ? [{ src: layersEggsPath, alt: layersEggsAlt }]
            : row.slug === "quail"
              ? [{ src: quailImagePath, alt: quailImageAlt }]
                : row.slug === "quail-eggs"
                  ? [{ src: quailEggsImagePath, alt: quailEggsImageAlt }]
              : row.slug === "pigs"
                ? [{ src: pigImagePath, alt: pigImageAlt }]
                : asObjectArray(row.gallery_images),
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

export async function getProductOfferInventory(
  offerIds: string[],
): Promise<{ stockByOfferId: ProductOfferInventory; tableReady: boolean }> {
  if (!isSupabaseConfigured()) {
    return { stockByOfferId: {}, tableReady: false };
  }
  if (offerIds.length === 0) {
    return { stockByOfferId: {}, tableReady: true };
  }

  const { data, error } = await createSupabasePublicClient()
    .from("product_offer_inventory")
    .select("offer_id, stock_quantity")
    .in("offer_id", offerIds);

  if (error) {
    if (isMissingRelationError(error)) {
      console.warn(
        "Product offer stock tracking is unavailable. Apply the product offer inventory migration.",
        error,
      );
      return { stockByOfferId: {}, tableReady: false };
    }
    if (isSupabaseFetchFailure(error, "product offer inventory")) {
      return { stockByOfferId: {}, tableReady: false };
    }
    throw new Error(`Could not load product offer inventory: ${error.message}`);
  }

  return {
    stockByOfferId: Object.fromEntries(
      (data ?? []).map((row) => [row.offer_id, row.stock_quantity]),
    ),
    tableReady: true,
  };
}

export async function getProductViewCounts(slugs: string[]): Promise<Record<string, number>> {
  if (!isSupabaseConfigured() || slugs.length === 0) return {};

  const { data, error } = await createSupabasePublicClient().rpc("get_product_view_counts", {
    p_slugs: slugs,
  });

  if (error?.code === "PGRST202") {
    console.warn(
      "Product view tracking is unavailable. Apply the latest Supabase migration and refresh the schema cache.",
      error,
    );
    return {};
  }
  if (error && isSupabaseFetchFailure(error, "product view counts")) return {};
  if (error) throw new Error(`Could not load product view counts: ${error.message}`);

  return Object.fromEntries(data.map(({ slug, view_count }) => [slug, view_count]));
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

  const aboutSectionsReady =
    "intro_paragraphs" in data &&
    "commitment_title" in data &&
    "commitment_items" in data &&
    "promise_points" in data;

  return {
    tableReady: aboutSectionsReady,
    content: {
      hero_image: data.hero_image || defaultAboutContent.hero_image,
      hero_title: data.hero_title || defaultAboutContent.hero_title,
      hero_subtitle: data.hero_subtitle || defaultAboutContent.hero_subtitle,
      hero_description: data.hero_description || defaultAboutContent.hero_description,
      hero_cta_label: data.hero_cta_label || defaultAboutContent.hero_cta_label,
      intro_paragraphs: asStringArray(data.intro_paragraphs, defaultAboutContent.intro_paragraphs),
      story_label: data.story_label || defaultAboutContent.story_label,
      story_title: data.story_title || defaultAboutContent.story_title,
      story_paragraphs: asStringArray(data.story_paragraphs, defaultAboutContent.story_paragraphs),
      story_images: normalizeStoryImages(
        normalizeDogPhotos(
          normalizeCatfishPhotos(
            asObjectArray<AboutImageItem>(data.story_images, defaultAboutContent.story_images),
          ),
        ),
      ),
      mission_label: data.mission_label || defaultAboutContent.mission_label,
      mission_title: data.mission_title || defaultAboutContent.mission_title,
      mission_points: asStringArray(data.mission_points, defaultAboutContent.mission_points),
      values_label: data.values_label || defaultAboutContent.values_label,
      values_items: asObjectArray<AboutValueItem>(data.values_items, defaultAboutContent.values_items),
      commitment_title: data.commitment_title || defaultAboutContent.commitment_title,
      commitment_subtitle: data.commitment_subtitle || defaultAboutContent.commitment_subtitle,
      commitment_intro_paragraphs: asStringArray(
        data.commitment_intro_paragraphs,
        defaultAboutContent.commitment_intro_paragraphs,
      ),
      commitment_items: asObjectArray<AboutValueItem>(
        data.commitment_items,
        defaultAboutContent.commitment_items,
      ),
      commitment_closing_paragraphs: asStringArray(
        data.commitment_closing_paragraphs,
        defaultAboutContent.commitment_closing_paragraphs,
      ),
      promise_title: data.promise_title || defaultAboutContent.promise_title,
      promise_intro: data.promise_intro || defaultAboutContent.promise_intro,
      promise_points: asStringArray(data.promise_points, defaultAboutContent.promise_points),
      vision_label: data.vision_label || defaultAboutContent.vision_label,
      vision_title: data.vision_title || defaultAboutContent.vision_title,
      vision_image: data.vision_image,
      vision_image_alt: data.vision_image_alt,
      founder_label: data.founder_label || defaultAboutContent.founder_label,
      founder_name: data.founder_name || defaultAboutContent.founder_name,
      founder_paragraphs: asStringArray(data.founder_paragraphs, defaultAboutContent.founder_paragraphs),
      founder_image:
        data.founder_image === "/Images/founder-portrait.png"
          ? "/Images/founder-portrait-current.png"
          : data.founder_image,
      founder_image_alt: data.founder_image_alt,
      impact_label: data.impact_label || defaultAboutContent.impact_label,
      farm_title: data.farm_title || defaultAboutContent.farm_title,
      farm_cta_label: data.farm_cta_label || defaultAboutContent.farm_cta_label,
      farm_cta_href: data.farm_cta_href || defaultAboutContent.farm_cta_href,
      farm_photos: normalizeDogPhotos(
        normalizeCatfishPhotos(asObjectArray<AboutImageItem>(data.farm_photos)),
      ),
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
        items: removeFounderGalleryItems(
          normalizeCatfishGalleryItems(
            normalizeDogGalleryItems([
              ...uploaded,
              ...defaultGalleryImages
                .filter((item) => !uploadedPaths.has(item.storage_path))
                .map((item) => ({ ...item, url: item.storage_path })),
            ]),
          ),
        ),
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

  return {
    hasSectionColumn: true,
    items: removeFounderGalleryItems(
      normalizeCatfishGalleryItems(normalizeDogGalleryItems(mapped)),
    ),
  };
}

function getFallbackKnowledgeArticles(): KnowledgeArticle[] {
  return fallbackArticles.map((article, display_order) => ({
    slug: article.slug,
    category: article.category,
    title: article.title,
    excerpt: article.excerpt,
    body: article.paragraphs.join("\n\n"),
    image: article.image || "/Images/eggs-optimized.jpg",
    seo_title: `${article.title} | Favosa Farms`,
    meta_description: article.excerpt,
    og_title: article.title,
    og_description: article.excerpt,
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
    image: row.slug === "planning-a-catfish-farm" ? catfishPondPath : row.image,
    seo_title: row.seo_title || `${row.title} | Favosa Farms`,
    meta_description: row.meta_description || row.excerpt,
    og_title: row.og_title || row.title,
    og_description: row.og_description || row.meta_description || row.excerpt,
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

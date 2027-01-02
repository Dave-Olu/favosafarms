export type Product = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  image?: string;
  availability: string;
  benefits: string[];
  trustHighlights?: string[];
  whyChoose: { title: string; description: string }[];
  raisingProcess?: { step: number; title: string; description: string; image?: string }[];
  galleryImages?: { src: string; alt: string; crop?: "left" | "right" }[];
  orderOptions?: string[];
  faqs?: { question: string; answer: string }[];
  customerReview?: CustomerReview;
};

export type CustomerReview = {
  quote: string;
  name: string;
  context: string;
};

export const customerReviews: CustomerReview[] = [
  {
    quote: "The catfish we got from Favosa Farms was the freshest we've had — delivered alive and well-sized. Our restaurant has been ordering weekly ever since.",
    name: "Mama Chibuzor",
    context: "Restaurant owner, Yenagoa",
  },
  {
    quote: "I tried their farm consultation before setting up my own poultry pen and it saved me from so many rookie mistakes. Worth every minute of that session.",
    name: "Emmanuel A.",
    context: "Smallholder farmer, Okolobiri",
  },
  {
    quote: "Their eggs are consistently clean, large and fresh. I've stopped buying from the market entirely. The 7-day doorstep delivery is a bonus I didn't expect to love so much.",
    name: "Ngozi P.",
    context: "Home cook, Opolo",
  },
];

export const products: Product[] = [
  // ── 1. Broilers ──────────────────────────────────────────────────────────
  {
    slug: "broilers",
    name: "Broilers",
    tagline: "Healthy birds. Ethical practices. Protein you can trust.",
    summary: "Our broilers are raised for quality meat production, with emphasis on proper nutrition, good husbandry, and responsible, drug-free farming practices.",
    description: "Our broilers are raised for quality meat production, with emphasis on proper nutrition, good husbandry, and responsible, drug-free farming practices. We provide fresh, wholesome chicken for households, retailers, and food businesses.",
    image: "/Images/broilers.png",
    availability: "Available to order; confirm current size and quantities with us.",
    benefits: ["Careful flock management", "Healthy growth", "Household and bulk enquiries"],
    trustHighlights: ["No harmful drugs", "Balanced nutrition", "Clean environment", "Proper management", "Healthy protein"],
    whyChoose: [
      { title: "Healthy & Safe", description: "We follow proper withdrawal periods and responsible drug use." },
      { title: "Quality Feed", description: "Balanced, nutrient-rich feed for healthy growth and better meat quality." },
      { title: "Clean & Hygienic", description: "Our houses are kept clean, ventilated and well-managed." },
      { title: "Expert Care", description: "Our birds are monitored daily by experienced farmers." },
      { title: "Premium Quality", description: "Better taste, better texture and better nutrition." },
      { title: "Family Focused", description: "We raise the kind of chicken we proudly feed our family." },
    ],
    raisingProcess: [
      { step: 1, title: "Day Old Chicks", description: "We start with healthy, high-quality day old chicks from trusted hatcheries.", image: "/Images/broilers-in-poultry-house.png" },
      { step: 2, title: "Quality Feeding", description: "Balanced feed and clean water to support strong growth and immunity.", image: "/Images/feed-homepage.png" },
      { step: 3, title: "Proper Management", description: "Good housing, ventilation, temperature control and daily monitoring.", image: "/Images/story-farmer-chicken.png" },
      { step: 4, title: "Healthy Growth", description: "Birds grow naturally with no shortcuts or harmful substances.", image: "/Images/broilers.png" },
      { step: 5, title: "Ready for You", description: "Delivered fresh and clean, ready to provide the best protein for your family.", image: "/Images/fresh-dressed-chickens.png" },
    ],
    galleryImages: [
      { src: "/Images/broilers-in-poultry-house.png", alt: "Broiler flock inside a poultry house" },
      { src: "/Images/broilers.png", alt: "Healthy broilers at Favosa Farms" },
      { src: "/Images/feed-homepage.png", alt: "Poultry feed stored at the farm" },
      { src: "/Images/story-farmer-chicken.png", alt: "Farm worker caring for a broiler chicken" },
      { src: "/Images/fresh-dressed-chickens.png", alt: "Freshly dressed chickens prepared at the farm" },
      { src: "/Images/chicken-on-scale.png", alt: "Dressed chicken weighed for an order" },
    ],
    orderOptions: ["Live Birds (Wholesale & Retail)", "Processed Chicken (On Request)", "Bulk Orders & Deliveries Available"],
    faqs: [
      { question: "What do you feed your broilers?", answer: "We use high-quality balanced feed appropriate for each growth stage, stored properly and provided with clean water daily." },
      { question: "Do you use antibiotics or growth boosters?", answer: "We follow responsible practices with proper withdrawal periods. We do not use growth hormones or banned substances." },
      { question: "How do I place an order?", answer: "Contact us via WhatsApp or phone to confirm current availability, size and quantities before placing your order." },
      { question: "Do you deliver?", answer: "Yes, we deliver across Yenagoa and surrounding communities. Contact us to confirm your area and arrange delivery." },
    ],
  },

  // ── 2. Layers ─────────────────────────────────────────────────────────────
  {
    slug: "layers",
    name: "Layers",
    tagline: "Healthy, productive birds managed with care.",
    summary: "Our layer production focuses on healthy, productive birds managed under proper feeding, housing, and husbandry systems.",
    description: "Our layer production focuses on healthy, productive birds managed under proper feeding, housing, and husbandry systems. We aim to maintain consistent egg production while prioritising bird welfare and farm efficiency.",
    image: "/Images/layers-hens-eggs-20270101.png",
    availability: "Availability varies. Kindly contact us to confirm availability and place your order.",
    galleryImages: [
      { src: "/Images/layers-hens-eggs-20270101.png", alt: "Layer hens in a poultry house with eggs in trays" },
    ],
    benefits: ["Responsible bird husbandry", "Careful feeding and housing", "Availability confirmed on enquiry"],
    whyChoose: [],
    faqs: [],
  },

  // ── 3. Turkey ─────────────────────────────────────────────────────────────
  {
    slug: "turkey",
    name: "Turkey",
    tagline: "Farm-raised turkey for households and food businesses.",
    summary: "Our turkeys are carefully raised to provide quality, flavourful, and nutritious poultry meat for family consumption, celebrations, and commercial food businesses.",
    description: "Our turkeys are carefully raised to provide quality, flavourful, and nutritious poultry meat. Suitable for family consumption, celebrations, and commercial food businesses, our turkeys are produced with attention to animal welfare and farm hygiene.",
    image: "/Images/turkey.png",
    availability: "Please enquire to confirm current availability and order details.",
    benefits: ["Availability confirmed on enquiry", "Household and bulk enquiries", "Discuss order arrangements"],
    trustHighlights: ["Farm-raised care", "Flexible arrangements"],
    whyChoose: [
      { title: "Raised With Care", description: "Our team can discuss how our turkeys are raised and cared for." },
      { title: "Confirm Availability", description: "Availability and sizes can vary, so check with us before ordering." },
      { title: "Household or Bulk", description: "Tell us the quantity you need and we will discuss suitable options." },
      { title: "For Special Occasions", description: "Enquire about quantities for family gatherings, events or celebrations." },
      { title: "Flexible Quantities", description: "Discuss your requirements with us before confirming an order." },
      { title: "Plan Delivery", description: "Share your preferred date and location so we can confirm arrangements." },
    ],
    galleryImages: [{ src: "/Images/turkey.png", alt: "Turkey raised at Favosa Farms" }],
    orderOptions: ["Household and event quantities", "Bulk supply enquiries", "Confirm availability and delivery before ordering"],
    faqs: [
      { question: "How do I order turkey?", answer: "Message or call us to confirm current availability, sizes, quantities and delivery options before placing an order." },
      { question: "Is turkey always available?", answer: "Availability can change. Please contact us before making plans so we can share the latest information." },
    ],
  },

  // ── 4. Dogs ───────────────────────────────────────────────────────────────
  {
    slug: "dogs",
    name: "Dogs",
    tagline: "Thoughtfully raised dogs with expert care guidance.",
    summary: "Favosa Farms offers carefully raised dogs for companionship, security, and responsible breeding, with emphasis on proper care, nutrition and health management.",
    description: "Favosa Farms offers carefully raised dogs for companionship, security, and responsible breeding. Our kennel programme places emphasis on proper care, nutrition, health management, and the development of well-socialised dogs.",
    image: "/Images/dogs-hero-20270102.png",
    availability: "Availability varies; enquire for current information.",
    benefits: ["Responsible placement enquiries", "Care guidance", "Talk through suitability"],
    trustHighlights: ["Thoughtful care", "Health-first approach", "Responsible placement"],
    whyChoose: [
      { title: "Thoughtful Care", description: "Our dogs receive attentive care and proper nutrition." },
      { title: "Care Guidance", description: "Understand a dog's needs and daily care before making a commitment." },
      { title: "Health Comes First", description: "We prioritise animal health and welfare in our care." },
      { title: "Choose with Confidence", description: "Discuss breed options and suitability with our team before enquiring." },
      { title: "Responsible Placement", description: "We encourage a considered match between each dog and its future home." },
      { title: "Support Getting Started", description: "Get practical guidance on preparing for your puppy and its care needs." },
    ],
    galleryImages: [
      { src: "/Images/dogs-family-portrait.jpeg", alt: "Two adult dogs with three puppies at Favosa Farms" },
      { src: "/Images/rottweiler-puppies.png", alt: "Rottweiler puppies at Favosa Farms" },
      { src: "/Images/boerboel-puppies.png", alt: "Boerboel puppies at Favosa Farms" },
    ],
    faqs: [
      { question: "What breeds do you have?", answer: "Contact us to check current availability of breeds and age groups." },
      { question: "Do you provide care guidance?", answer: "Yes, we discuss the dog's needs and care requirements before placement." },
    ],
  },

  // ── 5. Pigs ───────────────────────────────────────────────────────────────
  {
    slug: "pigs",
    name: "Pigs",
    tagline: "Healthy pigs raised with responsible livestock management.",
    summary: "Our pig production focuses on healthy growth, proper feeding, and responsible livestock management for meat production.",
    description: "Our pig production focuses on healthy growth, proper feeding, and responsible livestock management. We supply quality pigs for meat production and support the development of sustainable pig farming.",
    image: "/Images/pigs-current.png",
    availability: "Availability varies. Kindly contact us to confirm availability and place your order.",
    galleryImages: [
      { src: "/Images/pigs-current.png", alt: "Pigs raised at Favosa Farms" },
    ],
    benefits: ["Responsible livestock management", "Proper feeding", "Availability confirmed on enquiry"],
    whyChoose: [],
    faqs: [],
  },

  // ── 6. Quail ──────────────────────────────────────────────────────────────
  {
    slug: "quail",
    name: "Quails",
    tagline: "Nutritious quail meat, raised with care.",
    summary: "Our quail production offers an alternative source of nutritious poultry meat. Quail are small but efficient birds that provide quality protein as part of a balanced diet.",
    description: "Our quail production offers an alternative source of nutritious poultry meat. Quail are small but efficient birds that provide quality protein as part of a balanced diet.",
    image: "/Images/quails-with-eggs.png",
    availability: "Availability varies. Kindly contact us to confirm availability and place your order.",
    galleryImages: [
      { src: "/Images/quails-with-eggs.png", alt: "Quails beside a bowl of quail eggs" },
    ],
    benefits: ["Quail meat", "Alternative protein option", "Availability confirmed on enquiry"],
    whyChoose: [],
    faqs: [],
  },

  // ── 7. Catfish ────────────────────────────────────────────────────────────
  {
    slug: "catfish",
    name: "Catfish",
    tagline: "Fresh farmed catfish. Harvested to order.",
    summary: "We produce fresh, quality catfish through managed aquaculture practices, providing a reliable source of protein for homes, restaurants, and fish retailers.",
    description: "We produce fresh, quality catfish through managed aquaculture practices. Our fish are raised with proper feeding, water management, and attention to growth and health, providing a reliable source of protein for homes, restaurants, and fish retailers.",
    image: "/Images/catfish-pond-current.png",
    availability: "Harvest and quantities vary; please enquire before ordering.",
    benefits: ["Freshly harvested to order", "Household and restaurant supply", "Discuss preparation preferences"],
    trustHighlights: ["Carefully monitored ponds", "Clean, well-managed water systems", "Healthy growth and quality control"],
    whyChoose: [
      { title: "Farm Fresh", description: "Harvested from our monitored ponds on order." },
      { title: "Healthy Growth", description: "We manage feed, stocking and pond conditions to support steady, natural growth." },
      { title: "Live or Processed", description: "Available live or cleaned and dressed to your preference." },
      { title: "Restaurant Supply", description: "We support restaurants, caterers and households with dependable supply." },
      { title: "Clean Water", description: "Raised in clean, well-managed pond environments." },
      { title: "Reliable Harvesting", description: "We work around current pond conditions and harvest schedules." },
    ],
    galleryImages: [
      { src: "/Images/catfish-pond-current.png", alt: "Catfish swimming in a farm pond" },
      { src: "/Images/dried-fish-20270102.png", alt: "Dried catfish prepared at Favosa Farms" },
    ],
    orderOptions: ["Live Fish (Wholesale & Retail)", "Dressed/Processed (On Request)", "Bulk Orders Available"],
    faqs: [
      { question: "Do you deliver fish live or processed?", answer: "Both. Contact us to specify your preference and we will confirm availability." },
      { question: "What is your minimum order quantity?", answer: "We typically start from 5 kg. Contact us with your requirements." },
    ],
    customerReview: customerReviews[0],
  },

  // ── 8. Chicken Eggs ───────────────────────────────────────────────────────
  {
    slug: "eggs",
    name: "Chicken Eggs",
    tagline: "Farm-fresh chicken eggs. Clean, large and consistent.",
    summary: "Fresh from our farm, our chicken eggs provide a natural source of protein and essential nutrients, suitable for households, retailers, bakeries, and food service businesses.",
    description: "Fresh from our farm, our chicken eggs provide a natural source of protein and essential nutrients for everyday meals. Carefully handled and collected, they are suitable for households, retailers, bakeries, and food service businesses.",
    image: "/Images/eggs-optimized.jpg",
    availability: "Please confirm current stock and delivery options.",
    benefits: ["Fresh farm supply", "Crate and bulk enquiries", "Local delivery enquiries"],
    trustHighlights: ["Fresh daily collection", "Clean and graded eggs", "Reliable supply"],
    whyChoose: [
      { title: "Farm Fresh", description: "Collected regularly and handled with care before delivery." },
      { title: "Clean & Graded", description: "Clean, well-sized eggs for everyday meals and baking." },
      { title: "Crate Orders", description: "Order by the crate for your household or kitchen." },
      { title: "Bulk Enquiries", description: "Ask about larger quantities for your business or event." },
      { title: "Regular Supply", description: "Discuss a recurring order with our team, subject to availability." },
      { title: "Delivery Planning", description: "Share your location so we can confirm delivery options and timing." },
    ],
    galleryImages: [{ src: "/Images/eggs-optimized.jpg", alt: "Fresh chicken eggs from Favosa Farms" }],
    orderOptions: ["Crates for household orders", "Bulk enquiries for businesses", "Confirm stock and delivery options with our team"],
    faqs: [
      { question: "How are eggs sold?", answer: "Eggs are sold by the crate (30 eggs). Contact us to discuss current pricing and bulk quantities." },
      { question: "Can I arrange regular deliveries?", answer: "Ask our team about setting up a recurring order. Frequency and quantities depend on availability." },
    ],
    customerReview: customerReviews[2],
  },

  // ── 9. Quail Eggs ─────────────────────────────────────────────────────────
  {
    slug: "quail-eggs",
    name: "Quail Eggs",
    tagline: "Nutrient-dense quail eggs, raised with care.",
    summary: "Quail eggs are small but nutrient-dense, containing protein, vitamins, and minerals that contribute to a balanced diet.",
    description: "Quail eggs are small but nutrient-dense, containing protein, vitamins, and minerals that contribute to a balanced diet. Available from our quail production, they are suitable for household use and specialty food businesses.\n\nNutritional value: Quail eggs contain protein and nutrients such as vitamin B12, iron, and riboflavin. They can support normal nutrition as part of a balanced diet.",
    image: "/Images/quail-eggs-20270102.png",
    availability: "Availability varies. Kindly contact us to confirm availability and place your order.",
    galleryImages: [
      { src: "/Images/quail-eggs-20270102.png", alt: "Fresh quail eggs in a bowl at Favosa Farms" },
    ],
    benefits: ["Quail eggs", "Alternative protein option", "Availability confirmed on enquiry"],
    whyChoose: [],
    faqs: [],
  },
];

export type Article = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  image?: string;
};

export const articles: Article[] = [
  {
    slug: "poultry-feed-and-growth",
    category: "Poultry",
    title: "Why Feed Quality Determines Your Profit",
    excerpt: "Good feed = healthy birds + better returns",
    image: "/Images/farm-broilers-20270102.png",
    paragraphs: [
      "Feed is a central part of poultry management, but it works alongside housing, clean water, hygiene and careful observation. A consistent routine helps farmers notice changes early and make informed decisions.",
      "Choose feed appropriate for the birds' stage of growth, store it in a cool, dry place and protect it from pests and moisture. Changes in feed should be managed thoughtfully rather than made abruptly.",
      "Every farm is different. For guidance tailored to your flock and local conditions, speak with an experienced poultry adviser or book a consultation with our team.",
    ],
  },
  {
    slug: "planning-a-catfish-farm",
    category: "Fish farming",
    title: "5 Steps to a Successful Catfish Farm",
    excerpt: "A clear plan can help new fish farmers think through water, site, stocking, feed and the market before investing.",
    image: "/Images/catfish-pond-current.png",
    paragraphs: [
      "Start with the purpose and scale of the farm. Consider your site, reliable water access, pond design, operating costs and how you intend to sell the fish before buying stock.",
      "Learn about appropriate stocking and feeding practices from a qualified local adviser. Keep records of inputs, water conditions, fish health and growth so you can make decisions based on what is happening on your farm.",
      "A practical plan should include a route to market and a contingency for delays or unexpected costs. Our consultation service can help you review a proposed setup.",
    ],
  },
  {
    slug: "safe-food-handling",
    category: "Food safety",
    title: "Antibiotics Withdrawal: Why It Matters",
    excerpt: "Thoughtful handling, clean equipment and prompt storage all contribute to safer food at home and in food businesses.",
    image: "/Images/antibiotics-withdrawal.png",
    paragraphs: [
      "Keep raw poultry, fish and eggs separate from ready-to-eat foods. Wash hands, utensils and work surfaces after handling raw ingredients to reduce the chance of cross-contamination.",
      "Store perishable products promptly and follow recognised local food-safety guidance for safe temperatures, preparation and cooking. When buying, ask how products have been handled and transported.",
      "Restaurants and caterers should use documented hygiene procedures and train staff on safe storage and preparation. If you are unsure about a specific food-safety practice, consult your local food-safety authority.",
    ],
  },
];

export const faqs = [
  {
    question: "What areas do you deliver to?",
    answer: "We currently deliver across Yenagoa and surrounding communities in Bayelsa State. Orders are fulfilled within seven days of placement. Contact us to confirm availability in your specific area.",
  },
  {
    question: "Do you deliver fish live or processed?",
    answer: "Options depend on the harvest and order. Contact us to discuss availability and preparation preferences before placing your order.",
  },
  {
    question: "What is your minimum order quantity?",
    answer: "Minimum quantities vary by product and availability. Contact us with your requirements and we will let you know what we can fulfil.",
  },
  {
    question: "Are your products certified organic?",
    answer: "We aim to raise our produce without synthetic drugs, growth hormones or chemical feed additives. Favosa Farms does not currently hold formal organic certification.",
  },
  {
    question: "How do I book a farm consultation?",
    answer: "Send us a message using the consultation form or contact us directly by phone or WhatsApp. Sessions may be arranged on-farm or remotely depending on your location.",
  },
  {
    question: "Do you accept bulk and restaurant orders?",
    answer: "Yes, we welcome enquiries from restaurants, hotels and caterers. Contact us to discuss quantities, availability and possible delivery arrangements.",
  },
];

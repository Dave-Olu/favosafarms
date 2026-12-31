export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

type Table<Row, Insert, Update = Partial<Insert>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type Database = {
  public: {
    Tables: {
      admin_users: Table<
        { user_id: string; created_at: string },
        { user_id: string; created_at?: string }
      >;
      about_metrics: Table<
        {
          id: string;
          icon: string;
          value: string;
          label: string;
          display_order: number;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          icon: string;
          value: string;
          label: string;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        }
      >;
      about_content: Table<
        {
          id: boolean;
          hero_image: string;
          hero_title: string;
          hero_subtitle: string;
          hero_description: string;
          hero_cta_label: string;
          intro_paragraphs: Json;
          story_label: string;
          story_title: string;
          story_paragraphs: Json;
          story_images: Json;
          mission_label: string;
          mission_title: string;
          mission_points: Json;
          values_label: string;
          values_items: Json;
          commitment_title: string;
          commitment_subtitle: string;
          commitment_intro_paragraphs: Json;
          commitment_items: Json;
          commitment_closing_paragraphs: Json;
          promise_title: string;
          promise_intro: string;
          promise_points: Json;
          vision_label: string;
          vision_title: string;
          vision_image: string;
          vision_image_alt: string;
          founder_label: string;
          founder_name: string;
          founder_paragraphs: Json;
          founder_image: string;
          founder_image_alt: string;
          impact_label: string;
          farm_title: string;
          farm_cta_label: string;
          farm_cta_href: string;
          farm_photos: Json;
          updated_at: string;
        },
        {
          id?: boolean;
          hero_image: string;
          hero_title: string;
          hero_subtitle: string;
          hero_description: string;
          hero_cta_label: string;
          intro_paragraphs?: Json;
          story_label: string;
          story_title: string;
          story_paragraphs: Json;
          story_images: Json;
          mission_label: string;
          mission_title: string;
          mission_points: Json;
          values_label: string;
          values_items: Json;
          commitment_title?: string;
          commitment_subtitle?: string;
          commitment_intro_paragraphs?: Json;
          commitment_items?: Json;
          commitment_closing_paragraphs?: Json;
          promise_title?: string;
          promise_intro?: string;
          promise_points?: Json;
          vision_label: string;
          vision_title: string;
          vision_image: string;
          vision_image_alt: string;
          founder_label: string;
          founder_name: string;
          founder_paragraphs: Json;
          founder_image: string;
          founder_image_alt: string;
          impact_label: string;
          farm_title: string;
          farm_cta_label: string;
          farm_cta_href: string;
          farm_photos: Json;
          updated_at?: string;
        }
      >;
      business_settings: Table<
        {
          id: boolean;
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
          updated_at: string;
        },
        {
          id?: boolean;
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
          updated_at?: string;
        }
      >;
      faqs: Table<
        {
          id: string;
          question: string;
          answer: string;
          display_order: number;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          question: string;
          answer: string;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        }
      >;
      gallery_items: Table<
        {
          id: string;
          storage_path: string;
          media_type: "image" | "video";
          alt_text: string;
          caption: string;
          section: string;
          display_order: number;
          created_at: string;
        },
        {
          id?: string;
          storage_path: string;
          media_type: "image" | "video";
          alt_text: string;
          caption?: string;
          section?: string;
          display_order?: number;
          created_at?: string;
        }
      >;
      inquiries: Table<
        {
          id: string;
          name: string;
          phone: string;
          email: string | null;
          subject: string;
          message: string;
          source: "contact" | "consultation";
          submission_type: "inquiry" | "feedback";
          publication_consent: boolean;
          is_published: boolean;
          status: "new" | "contacted" | "closed";
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          name: string;
          phone: string;
          email?: string | null;
          subject: string;
          message: string;
          source: "contact" | "consultation";
          submission_type?: "inquiry" | "feedback";
          publication_consent?: boolean;
          is_published?: boolean;
          status?: "new" | "contacted" | "closed";
          created_at?: string;
          updated_at?: string;
        }
      >;
      knowledge_articles: Table<
        {
          slug: string;
          category: string;
          title: string;
          excerpt: string;
          body: string;
          image: string;
          seo_title: string;
          meta_description: string;
          og_title: string;
          og_description: string;
          is_published: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        },
        {
          slug: string;
          category: string;
          title: string;
          excerpt: string;
          body: string;
          image?: string;
          seo_title?: string;
          meta_description?: string;
          og_title?: string;
          og_description?: string;
          is_published?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        }
      >;
      products: Table<
        {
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
          icon: string;
          benefits: Json;
          trust_highlights: Json;
          why_choose: Json;
          raising_process: Json;
          gallery_images: Json;
          order_options: Json;
          faqs: Json;
          customer_review: Json | null;
          display_order: number;
          created_at: string;
          updated_at: string;
        },
        {
          id?: string;
          slug: string;
          name: string;
          seo_title?: string;
          meta_description?: string;
          og_title?: string;
          og_description?: string;
          tagline?: string;
          summary?: string;
          description?: string;
          image?: string;
          availability?: string;
          is_coming_soon?: boolean;
          show_on_home?: boolean;
          icon?: string;
          benefits?: Json;
          trust_highlights?: Json;
          why_choose?: Json;
          raising_process?: Json;
          gallery_images?: Json;
          order_options?: Json;
          faqs?: Json;
          customer_review?: Json | null;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        }
      >;
      product_offer_inventory: Table<
        {
          offer_id: string;
          product_slug: string;
          stock_quantity: number | null;
          updated_at: string;
        },
        {
          offer_id: string;
          product_slug: string;
          stock_quantity?: number | null;
          updated_at?: string;
        }
      >;
      site_page_content: Table<
        {
          slug: string;
          fields: Json;
          updated_at: string;
        },
        {
          slug: string;
          fields: Json;
          updated_at?: string;
        }
      >;
      page_seo: Table<
        {
          page_key: string;
          route_path: string;
          slug: string;
          seo_title: string;
          meta_description: string;
          og_title: string;
          og_description: string;
          updated_at: string;
        },
        {
          page_key: string;
          route_path: string;
          slug: string;
          seo_title: string;
          meta_description: string;
          og_title: string;
          og_description: string;
          updated_at?: string;
        }
      >;
    };
    Views: Record<string, never>;
    Functions: {
      get_product_view_counts: {
        Args: { p_slugs: string[] };
        Returns: { slug: string; view_count: number }[];
      };
      is_admin: { Args: Record<string, never>; Returns: boolean };
      move_gallery_item: {
        Args: { p_item_id: string; p_direction: number };
        Returns: boolean;
      };
      record_product_view: {
        Args: { p_slug: string };
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type Badge = 'none' | 'reviewed' | 'verified';

export interface Category {
  id: string;
  slug: string;
  name: string;
  sort_order: number;
  is_active: boolean;
}

export interface ExperienceAttribute {
  id: string;
  key: string;
  label: string;
  icon: string;
  field_type: 'boolean' | 'text' | 'select';
  select_options: string[] | null;
  sort_order: number;
  is_active: boolean;
}

export interface ArticleExperienceAttribute {
  attribute_id: string;
  value_text: string | null;
  value_boolean: boolean | null;
}

export interface Article {
  id: string;
  slug: string;
  headline: string;
  business_name: string;
  category_id: string | null;
  badge: Badge;
  excerpt: string | null;
  body: string | null;
  cover_image_url: string | null;
  cover_image_alt: string | null;
  city: string | null;
  state: string | null;
  visit_date: string | null;
  is_paid_coverage: boolean;
  disclosure_text: string | null;
  status: 'draft' | 'scheduled' | 'published';
  is_featured: boolean;
  published_at: string | null;
  author_name: string;
  author_image_url: string | null;
  business_phone: string | null;
  business_email: string | null;
  business_website: string | null;
  business_address: string | null;
  directions_url: string | null;
  seo_title: string | null;
  seo_description: string | null;
  og_image_url: string | null;
  created_at: string;
  updated_at: string;
  // joined
  categories?: Pick<Category, 'id' | 'slug' | 'name'> | null;
  article_experience_attributes?: ArticleExperienceAttribute[];
  article_media?: { media_id: string; sort_order: number; media_assets: MediaAsset }[];
}

export interface MediaAsset {
  id: string;
  kind: 'image' | 'video';
  url: string;
  embed_url: string | null;
  caption: string | null;
  alt_text: string | null;
  file_size_bytes: number | null;
  width: number | null;
  height: number | null;
  created_at: string;
}

export interface ServicePackage {
  id: string;
  slug: string;
  name: string;
  price_cents: number;
  tagline: string | null;
  description: string | null;
  inclusions: string[];
  disclaimer: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface SiteSettings {
  bio: string;
  portrait_url: string;
  stats: { label: string; value: string }[];
  stats_disclaimer: string;
  social: { instagram: string; facebook: string; pinterest: string };
  newsletter_enabled: boolean;
  promo_headline: string;
  promo_text: string;
  contact_email: string;
  contact_phone: string;
  faqs: { question: string; answer: string }[];
  travel_policy: string;
  service_area_policy: string;
}

export type OrderStatus =
  | 'pending_payment'
  | 'payment_received'
  | 'awaiting_scheduling'
  | 'scheduled'
  | 'content_in_progress'
  | 'ready_for_publication'
  | 'published'
  | 'completed'
  | 'cancelled'
  | 'refunded';

export interface Order {
  id: string;
  status: OrderStatus;
  package_id: string | null;
  package_slug: string | null;
  business_name: string;
  business_category: string | null;
  contact_name: string;
  contact_email: string;
  contact_phone: string | null;
  business_address: string | null;
  business_website: string | null;
  social_links: string[];
  business_description: string | null;
  notes: string | null;
  photos_urls: string[];
  eligibility_confirmed: boolean;
  stripe_session_id: string | null;
  stripe_payment_intent_id: string | null;
  published_article_id: string | null;
  scheduled_visit_date: string | null;
  internal_notes: string | null;
  created_at: string;
  updated_at: string;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending_payment: 'Pending Payment',
  payment_received: 'Payment Received',
  awaiting_scheduling: 'Awaiting Scheduling',
  scheduled: 'Scheduled',
  content_in_progress: 'Content in Progress',
  ready_for_publication: 'Ready for Publication',
  published: 'Published',
  completed: 'Completed',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
};

export const ORDER_STATUS_ORDER: OrderStatus[] = [
  'pending_payment',
  'payment_received',
  'awaiting_scheduling',
  'scheduled',
  'content_in_progress',
  'ready_for_publication',
  'published',
  'completed',
  'cancelled',
  'refunded',
];

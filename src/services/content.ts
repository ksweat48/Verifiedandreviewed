import { supabase } from './supabase';
import type { Article, Category, ExperienceAttribute, ServicePackage, SiteSettings } from '../types';

export const DEFAULT_SETTINGS: SiteSettings = {
  bio: '',
  portrait_url: '',
  stats: [],
  stats_disclaimer: '',
  social: { instagram: '', facebook: '', pinterest: '' },
  newsletter_enabled: true,
  promo_headline: 'Get Your Business Verified & Reviewed',
  promo_text:
    "Let me experience your business, tell your story, and give your business the exposure it deserves.\n\nWhether you're a new business looking to get noticed or an established business ready to reach a wider audience, Verified & Reviewed provides professional content and social media exposure that helps people discover what makes your business special.",
  contact_email: '',
  contact_phone: '',
  faqs: [],
  travel_policy: '',
  service_area_policy: '',
};

function normalizeSettings(data: Record<string, unknown> | null): SiteSettings {
  if (!data) return DEFAULT_SETTINGS;
  return { ...DEFAULT_SETTINGS, ...(data as Partial<SiteSettings>) };
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const { data, error } = await supabase.from('site_settings').select('data').eq('id', 1).maybeSingle();
  if (error) throw error;
  return normalizeSettings(data?.data ?? null);
}

export async function getCategories(): Promise<Category[]> {
  const { data, error } = await supabase
    .from('categories')
    .select('id, slug, name, sort_order, is_active')
    .order('sort_order');
  if (error) throw error;
  return data ?? [];
}

export async function getExperienceAttributes(): Promise<ExperienceAttribute[]> {
  const { data, error } = await supabase
    .from('experience_attributes')
    .select('*')
    .order('sort_order');
  if (error) throw error;
  return data ?? [];
}

export async function getServicePackages(): Promise<ServicePackage[]> {
  const { data, error } = await supabase
    .from('service_packages')
    .select('*')
    .order('sort_order');
  if (error) throw error;
  return data ?? [];
}

export interface ArticleQueryOptions {
  categorySlug?: string;
  limit?: number;
  offset?: number;
  featured?: boolean;
  excludeId?: string;
}

function articleSelect() {
  return `
    id, slug, headline, business_name, badge, excerpt, cover_image_url, cover_image_alt,
    city, state, visit_date, is_paid_coverage, disclosure_text, status, is_featured,
    published_at, author_name, author_image_url, business_phone, business_email,
    business_website, business_address, directions_url, seo_title, seo_description,
    og_image_url, worth_verdict, worth_verdict_text, worth_the_trip_stamp,
    evaluation_cleanliness, evaluation_customer_service, evaluation_health_options,
    evaluation_ambiance, evaluation_bonus, evaluation_safety_accessibility,
    category_id, body, created_at, updated_at,
    categories ( id, slug, name )
  `;
}

export async function getPublishedArticles(options: ArticleQueryOptions = {}): Promise<{ articles: Article[]; total: number }> {
  let query = supabase
    .from('articles')
    .select(articleSelect(), { count: 'exact' })
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  if (options.categorySlug) {
    query = query.eq('categories.slug', options.categorySlug);
  }
  if (options.featured) {
    query = query.eq('is_featured', true);
  }
  if (options.excludeId) {
    query = query.neq('id', options.excludeId);
  }
  if (options.limit !== undefined) {
    query = query.range(options.offset ?? 0, (options.offset ?? 0) + options.limit - 1);
  }

  const { data, error, count } = await query;
  if (error) throw error;
  return { articles: (data as unknown as Article[]) ?? [], total: count ?? 0 };
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const { data, error } = await supabase
    .from('articles')
    .select(
      `${articleSelect()},
      article_experience_attributes ( attribute_id, value_text, value_boolean ),
      article_media ( media_id, sort_order, media_assets ( * ) )`
    )
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();
  if (error) throw error;
  if (!data) return null;
  const article = data as unknown as Article;
  article.article_media?.sort((a, b) => a.sort_order - b.sort_order);
  return article;
}

export async function subscribeToNewsletter(email: string): Promise<void> {
  const { error } = await supabase.from('newsletter_subscribers').insert({ email: email.trim().toLowerCase() });
  if (error) {
    if (error.code === '23505') {
      throw new Error('This email is already subscribed.');
    }
    throw error;
  }
}

export function formatArticleDate(iso: string | null): string {
  if (!iso) return '';
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

import { useEffect, useState } from 'react';
import { useSeo } from '../hooks/useSeo';
import { getArticleBySlug } from '../services/content';
import type { Article } from '../types';

/**
 * Injects JSON-LD structured data and canonical/OG tags for a published
 * article. Kept separate from ArticlePage to stay within single-responsibility.
 */
export default function ArticleSeo({ slug }: { slug: string }) {
  const [article, setArticle] = useState<Article | null>(null);

  useSeo({
    title: article ? article.seo_title || `${article.headline} | Verified & Reviewed` : undefined,
    description: article ? article.seo_description || article.excerpt || undefined : undefined,
    image: article?.og_image_url || article?.cover_image_url || undefined,
    type: 'article',
    jsonLd: article ? buildJsonLd(article) : null,
  });

  useEffect(() => {
    getArticleBySlug(slug).then(setArticle).catch(() => {});
  }, [slug]);

  return null;
}

function buildJsonLd(article: Article): Record<string, unknown> {
  const images = [article.og_image_url, article.cover_image_url].filter(Boolean) as string[];
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.headline,
    description: article.seo_description || article.excerpt || undefined,
    image: images.length > 0 ? images : undefined,
    datePublished: article.published_at ?? undefined,
    dateModified: article.updated_at,
    author: {
      '@type': 'Person',
      name: article.author_name,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Verified & Reviewed',
    },
    about: {
      '@type': 'LocalBusiness',
      name: article.business_name,
      address: article.business_address
        ? { '@type': 'PostalAddress', streetAddress: article.business_address, addressLocality: article.city, addressRegion: article.state }
        : undefined,
    },
    // Honest disclosure of paid coverage, never fake ratings
    isAccessibleForFree: true,
  };
}

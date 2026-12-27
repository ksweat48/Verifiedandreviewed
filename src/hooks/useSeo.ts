import { useEffect } from 'react';
import { SITE_URL } from '../utils/siteUrl';

interface MetaProps {
  title?: string;
  description?: string;
  image?: string;
  type?: string;
  jsonLd?: Record<string, unknown> | null;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(url: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}

/**
 * Client-side SEO updates for SPA pages. This app is deployed to Netlify,
 * which prerenders public pages for crawlers; these updates keep the
 * document head correct for in-app navigation and social shares.
 */
export function useSeo({ title, description, image, type = 'website', jsonLd }: MetaProps) {
  useEffect(() => {
    if (title) document.title = title;
    const fullTitle = title ?? document.title;
    if (description) setMeta('name', 'description', description);
    setMeta('property', 'og:title', fullTitle);
    if (description) setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', window.location.href);
    if (image) {
      setMeta('property', 'og:image', image.startsWith('http') ? image : `${SITE_URL}${image}`);
      setMeta('name', 'twitter:image', image.startsWith('http') ? image : `${SITE_URL}${image}`);
    }
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    if (description) setMeta('name', 'twitter:description', description);
    setCanonical(window.location.href);

    let script: HTMLScriptElement | null = null;
    if (jsonLd) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = 'vr-jsonld';
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
    return () => {
      script?.remove();
    };
  }, [title, description, image, type, jsonLd]);
}

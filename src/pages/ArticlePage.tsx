import { useEffect, useState } from 'react';
import { Accessibility, ArrowUpRight, Armchair, Calendar, Car, ChevronDown, DoorOpen, Globe, Heart, Info, Lamp, Mail, MapPin, PawPrint, Phone, Share2, ShoppingBag, Sparkles, Trees, Users, Wifi, Zap } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { BadgeDisplay } from '../components/BadgeDisplay';
import ArticleCard from '../components/ArticleCard';
import ArticleSeo from '../components/ArticleSeo';
import FadeUp from '../components/FadeUp';
import { getArticleBySlug, getExperienceAttributes, getPublishedArticles, formatArticleDate } from '../services/content';
import { EVALUATION_WEIGHTS, getVerifiedRating } from '../types';
import type { Article, ExperienceAttribute, EvaluationField } from '../types';

const ICONS: Record<string, typeof Info> = {
  'door-open': DoorOpen,
  sparkles: Sparkles,
  zap: Zap,
  heart: Heart,
  car: Car,
  accessibility: Accessibility,
  users: Users,
  'paw-print': PawPrint,
  trees: Trees,
  armchair: Armchair,
  wifi: Wifi,
  'shopping-bag': ShoppingBag,
  lamp: Lamp,
  info: Info,
};

const EVALUATION_LABELS: Record<EvaluationField, string> = {
  evaluation_cleanliness: 'Cleanliness & Hygiene',
  evaluation_customer_service: 'Customer Service',
  evaluation_health_options: 'Health-Conscious Options',
  evaluation_ambiance: 'Ambiance & Environment',
  evaluation_bonus: 'Bonus Factors',
  evaluation_safety_accessibility: 'Safety & Accessibility',
};

interface AttributeRow {
  label: string;
  icon: string;
  display: string;
  positive: boolean;
}

function buildAttributeRows(article: Article, attributes: ExperienceAttribute[]): AttributeRow[] {
  if (!article.article_experience_attributes) return [];
  const byId = new Map(attributes.map((attribute) => [attribute.id, attribute]));
  return article.article_experience_attributes.map((value) => {
    const attribute = byId.get(value.attribute_id);
    if (!attribute) return null;
    let display = '';
    let positive = true;
    if (attribute.field_type === 'boolean') {
      if (value.value_boolean === null || value.value_boolean === undefined) return null;
      display = value.value_boolean ? 'Available' : 'Not available';
      positive = value.value_boolean;
    } else if (attribute.field_type === 'select') {
      if (!value.value_text) return null;
      display = value.value_text;
      positive = !/not available|needs improvement|slow/i.test(value.value_text);
    } else {
      if (!value.value_text?.trim()) return null;
      display = value.value_text;
    }
    return { label: attribute.label, icon: attribute.icon, display, positive };
  }).filter((row): row is AttributeRow => row !== null);
}

function sanitizeBodyHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  doc.querySelectorAll('script, style, iframe[src^="javascript"], object, embed, form').forEach((element) => element.remove());
  doc.querySelectorAll('*').forEach((element) => {
    [...element.attributes].forEach((attribute) => {
      const name = attribute.name.toLowerCase();
      const value = attribute.value.toLowerCase().replace(/\s/g, '');
      if (name.startsWith('on') || (name === 'href' && value.startsWith('javascript:')) || (name === 'src' && value.startsWith('javascript:'))) {
        element.removeAttribute(attribute.name);
      }
    });
  });
  return doc.body.innerHTML;
}

function WorthLabel() {
  return <span className="border border-straw px-3 py-2 text-[9px] font-semibold uppercase tracking-widest2 text-straw">Worth the trip</span>;
}

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [attributes, setAttributes] = useState<ExperienceAttribute[]>([]);
  const [related, setRelated] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [shared, setShared] = useState(false);
  const [methodologyOpen, setMethodologyOpen] = useState(false);

  useEffect(() => {
    async function load() {
      if (!slug) return;
      setLoading(true);
      setNotFound(false);
      try {
        const loadedArticle = await getArticleBySlug(slug);
        if (!loadedArticle) {
          setNotFound(true);
        } else {
          setArticle(loadedArticle);
          document.title = loadedArticle.seo_title || `${loadedArticle.headline} | Verified & Reviewed`;
          const [loadedAttributes, relatedResult] = await Promise.all([
            getExperienceAttributes(),
            getPublishedArticles({ categorySlug: loadedArticle.categories?.slug, limit: 4, excludeId: loadedArticle.id }),
          ]);
          setAttributes(loadedAttributes);
          setRelated(relatedResult.articles.slice(0, 3));
        }
      } catch (error) {
        console.error(error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return <main className="flex min-h-[50vh] items-center justify-center"><div className="h-8 w-8 animate-spin-slow rounded-full border-2 border-saffron border-t-transparent" /></main>;
  }

  if (notFound || !article) {
    return <main className="mx-auto max-w-2xl px-5 py-32 text-center"><h1 className="text-3xl font-bold text-bottle">This story could not be found.</h1><p className="mt-4 text-sm leading-7 text-cedar">It may have moved or is not yet published.</p><Link to="/reviews" className="btn-primary mt-8">Browse reviews</Link></main>;
  }

  const attributeRows = buildAttributeRows(article, attributes);
  const verifiedRating = article.badge === 'verified' ? getVerifiedRating(article) : null;

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article.headline, url });
        return;
      } catch {
        // Continue to clipboard when sharing is dismissed or unavailable.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShared(true);
      window.setTimeout(() => setShared(false), 2000);
    } catch {
      setShared(false);
    }
  }

  return (
    <main>
      <ArticleSeo slug={slug!} />
      <article>
        <header className="mx-auto max-w-4xl px-5 pb-12 pt-16 sm:px-8 md:pb-16 md:pt-24">
          <div className="flex flex-wrap items-center gap-4">
            <BadgeDisplay badge={article.badge} size="md" />
            {article.categories && <Link to={`/category/${article.categories.slug}`} className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">{article.categories.name}</Link>}
          </div>
          <h1 className="mt-7 max-w-4xl text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-bottle md:text-7xl">{article.headline}</h1>
          <p className="mt-6 text-sm font-semibold uppercase tracking-editorial text-cedar">{article.business_name}{article.city && article.state ? ` · ${article.city}, ${article.state}` : ''}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-xs text-cedar">
            <span className="flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-full bg-bottle text-[10px] font-bold text-cream">D</span> Reviewed by {article.author_name}</span>
            {article.published_at && <time dateTime={article.published_at} className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-saffron" />{formatArticleDate(article.published_at)}</time>}
            {article.visit_date && <span>Visited {new Date(`${article.visit_date}T00:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>}
            <button type="button" onClick={handleShare} className="editorial-link text-[10px] uppercase"><Share2 className="h-3.5 w-3.5" />{shared ? 'Link copied' : 'Share'}</button>
          </div>
          {article.is_paid_coverage && <div className="mt-8 border-l-2 border-saffron bg-paper px-5 py-4 text-sm leading-7 text-cedar"><strong className="text-bottle">Paid coverage disclosure.</strong> {article.disclosure_text || 'This article was produced as part of a paid business coverage package. The views and experiences expressed remain the honest assessment of the author.'}</div>}
        </header>

        {article.cover_image_url && <div className="mx-auto max-w-journal px-5 sm:px-8 lg:px-12"><img src={article.cover_image_url} alt={article.cover_image_alt || article.headline} className="aspect-[1.9/1] w-full object-cover" fetchPriority="high" /></div>}

        <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-24">
          {article.body && <div className="prose-editorial" dangerouslySetInnerHTML={{ __html: sanitizeBodyHtml(article.body) }} />}

          {article.article_media && article.article_media.length > 0 && <section className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {article.article_media.map(({ media_id, media_assets }) => media_assets.kind === 'image' ? (
              <figure key={media_id} className="group sm:even:pt-12">
                <img src={media_assets.url} alt={media_assets.alt_text || article.business_name} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                {media_assets.caption && <figcaption className="mt-3 text-xs leading-5 text-cedar">{media_assets.caption}</figcaption>}
              </figure>
            ) : (
              <div key={media_id} className="aspect-video overflow-hidden bg-bottle sm:col-span-2">
                {media_assets.embed_url ? <iframe src={media_assets.embed_url} title={media_assets.caption || 'Video'} className="h-full w-full" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /> : <video src={media_assets.url} controls className="h-full w-full" preload="metadata" />}
              </div>
            ))}
          </section>}

          {attributeRows.length > 0 && <FadeUp><section className="mt-20 border-t border-bottle/20 pt-7">
            <p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">At a glance</p>
            <h2 className="mt-4 text-3xl font-bold text-bottle">The experience report.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-cedar">Observed details from this experience, documented by Davida.</p>
            <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
              {attributeRows.map((row) => {
                const Icon = ICONS[row.icon] ?? Info;
                return <div key={row.label} className="flex items-start gap-3 border-t border-bottle/10 pt-4"><Icon className={`mt-0.5 h-4 w-4 flex-shrink-0 ${row.positive ? 'text-saffron' : 'text-cedar'}`} /><div><p className="text-sm font-semibold text-bottle">{row.label}</p><p className="mt-1 text-xs text-cedar">{row.display}</p></div></div>;
              })}
            </div>
          </section></FadeUp>}

          {verifiedRating !== null && <section className="mt-20 border-t border-bottle/20 pt-7">
            <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div><p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">Weighted assessment</p><h2 className="mt-4 text-3xl font-bold text-bottle">Verified firsthand.</h2><p className="mt-3 max-w-md text-sm leading-7 text-cedar">A complete assessment based on the categories Davida documented during this visit.</p></div>
              <div className="text-left sm:text-right"><span className="text-6xl font-bold tracking-[-0.05em] text-bottle">{verifiedRating.toFixed(2)}</span><span className="ml-2 text-sm text-cedar">/ 5.00</span></div>
            </div>
            <button type="button" onClick={() => setMethodologyOpen((value) => !value)} className="editorial-link mt-7 text-[10px] uppercase" aria-expanded={methodologyOpen}>{methodologyOpen ? 'Hide methodology' : 'View methodology'} <ChevronDown className={`h-3.5 w-3.5 transition-transform ${methodologyOpen ? 'rotate-180' : ''}`} /></button>
            {methodologyOpen && <div className="mt-6 grid grid-cols-1 gap-3 border-t border-bottle/10 pt-5 sm:grid-cols-2">{(Object.entries(EVALUATION_WEIGHTS) as [EvaluationField, number][]).map(([field, weight]) => <div key={field} className="flex items-center justify-between gap-4 text-xs text-cedar"><span>{EVALUATION_LABELS[field]}</span><span className="font-semibold text-bottle">{Math.round(weight * 100)}%</span></div>)}</div>}
          </section>}

          {article.worth_verdict !== 'none' && <section className="relative mt-20 overflow-hidden bg-bottle px-6 py-12 text-cream sm:px-10 md:py-16">
            {article.worth_the_trip_stamp && article.worth_verdict === 'worth_it' && <span className="absolute right-6 top-6"><WorthLabel /></span>}
            <p className="text-[10px] font-semibold uppercase tracking-widest2 text-straw">Davida’s final verdict</p>
            <h2 className="mt-5 max-w-xl text-4xl font-bold leading-tight text-cream md:text-5xl">Was it worth the trip?</h2>
            <p className="mt-7 text-2xl font-bold text-straw">{article.worth_verdict === 'worth_it' ? 'Absolutely.' : 'Not this time.'}</p>
            {article.worth_verdict_text && <p className="mt-4 max-w-xl text-sm leading-8 text-cream/75">{article.worth_verdict_text}</p>}
          </section>}

          {(article.business_address || article.business_phone || article.business_email || article.business_website) && <section className="mt-20 border-t border-bottle/20 pt-7"><p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">Plan a visit</p><h2 className="mt-4 text-3xl font-bold text-bottle">Visit {article.business_name}.</h2><div className="mt-7 space-y-4 text-sm text-cedar">{article.business_address && <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-saffron" />{article.business_address}</p>}{article.business_phone && <a href={`tel:${article.business_phone}`} className="flex items-center gap-3 transition-colors hover:text-saffron"><Phone className="h-4 w-4 flex-shrink-0 text-saffron" />{article.business_phone}</a>}{article.business_email && <a href={`mailto:${article.business_email}`} className="flex items-center gap-3 transition-colors hover:text-saffron"><Mail className="h-4 w-4 flex-shrink-0 text-saffron" />{article.business_email}</a>}{article.business_website && <a href={article.business_website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition-colors hover:text-saffron"><Globe className="h-4 w-4 flex-shrink-0 text-saffron" />{article.business_website.replace(/^https?:\/\//, '')}</a>}</div><div className="mt-7 flex flex-wrap gap-5">{article.directions_url && <a href={article.directions_url} target="_blank" rel="noopener noreferrer" className="editorial-link text-[10px] uppercase">Get directions <ArrowUpRight className="h-3.5 w-3.5" /></a>}{article.business_website && <a href={article.business_website} target="_blank" rel="noopener noreferrer" className="editorial-link text-[10px] uppercase">Visit website <ArrowUpRight className="h-3.5 w-3.5" /></a>}</div></section>}
        </div>

        {related.length > 0 && <section className="border-t border-bottle/15 bg-paper"><div className="mx-auto max-w-journal px-5 py-16 sm:px-8 md:py-24 lg:px-12"><div className="mb-10 flex items-end justify-between"><h2 className="text-3xl font-bold text-bottle">More to explore.</h2><Link to="/reviews" className="editorial-link text-[10px] uppercase">All reviews <ArrowUpRight className="h-3.5 w-3.5" /></Link></div><div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">{related.map((relatedArticle, index) => <ArticleCard key={relatedArticle.id} article={relatedArticle} index={index} editorial />)}</div></div></section>}
      </article>
    </main>
  );
}

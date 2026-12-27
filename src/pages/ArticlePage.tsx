import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin, Phone, Mail, Globe, ArrowRight, Calendar,
  Share2, Check, Info, DoorOpen, Sparkles, Zap, Heart, Car,
  Accessibility, Users, PawPrint, Trees, Armchair, Wifi,
  CalendarCheck, ShoppingBag, Lamp, DollarSign,
} from 'lucide-react';
import { BadgeDisplay } from '../components/BadgeDisplay';
import ArticleCard from '../components/ArticleCard';
import FadeUp from '../components/FadeUp';
import ArticleSeo from '../components/ArticleSeo';
import { getArticleBySlug, getPublishedArticles, formatArticleDate } from '../services/content';
import type { Article, ExperienceAttribute } from '../types';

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
  'calendar-check': CalendarCheck,
  'shopping-bag': ShoppingBag,
  lamp: Lamp,
  'dollar-sign': DollarSign,
  info: Info,
};

interface AttributeRow {
  label: string;
  icon: string;
  display: string;
  positive: boolean;
}

function buildAttributeRows(article: Article, attributes: ExperienceAttribute[]): AttributeRow[] {
  if (!article.article_experience_attributes) return [];
  const byId = new Map(attributes.map((a) => [a.id, a]));
  return article.article_experience_attributes
    .map((val) => {
      const attr = byId.get(val.attribute_id);
      if (!attr) return null;
      let display = '';
      let positive = true;
      if (attr.field_type === 'boolean') {
        if (val.value_boolean === null || val.value_boolean === undefined) return null;
        display = val.value_boolean ? 'Yes' : 'No';
        positive = val.value_boolean;
      } else if (attr.field_type === 'select') {
        if (!val.value_text) return null;
        display = val.value_text;
        positive = !/not available|needs improvement|slow/i.test(val.value_text);
      } else {
        if (!val.value_text?.trim()) return null;
        display = val.value_text;
      }
      return { label: attr.label, icon: attr.icon, display, positive };
    })
    .filter((r): r is AttributeRow => r !== null);
}

function sanitizeBodyHtml(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  // Remove script/style/iframe-onerror style vectors
  doc.querySelectorAll('script, style, iframe[src^="javascript"], object, embed, form').forEach((el) => el.remove());
  doc.querySelectorAll('*').forEach((el) => {
    [...el.attributes].forEach((attr) => {
      const name = attr.name.toLowerCase();
      const value = attr.value.toLowerCase().replace(/\s/g, '');
      if (name.startsWith('on') || (name === 'href' && value.startsWith('javascript:')) || (name === 'src' && value.startsWith('javascript:'))) {
        el.removeAttribute(attr.name);
      }
    });
  });
  return doc.body.innerHTML;
}

export default function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [attributes, setAttributes] = useState<ExperienceAttribute[]>([]);
  const [related, setRelated] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [shared, setShared] = useState(false);

  useEffect(() => {
    async function load() {
      if (!slug) return;
      setLoading(true);
      setNotFound(false);
      try {
        const a = await getArticleBySlug(slug);
        if (!a) {
          setNotFound(true);
        } else {
          setArticle(a);
          document.title = a.seo_title || `${a.headline} | Verified & Reviewed`;
          const [attrs, rel] = await Promise.all([
            import('../services/content').then((m) => m.getExperienceAttributes()),
            getPublishedArticles({ categorySlug: a.categories?.slug, limit: 4, excludeId: a.id }),
          ]);
          setAttributes(attrs);
          setRelated(rel.articles.slice(0, 3));
        }
      } catch (err) {
        console.error(err);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [slug]);

  if (loading) {
    return (
      <main className="py-32 flex justify-center">
        <div className="h-8 w-8 border-2 border-coral-400 border-t-transparent rounded-full animate-spin-slow" />
      </main>
    );
  }

  if (notFound || !article) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-24 text-center">
        <h1 className="font-serif text-3xl text-ink-900 mb-4">Article not found</h1>
        <p className="text-ink-600 mb-8">This review may have been moved or is not yet published.</p>
        <Link to="/reviews" className="btn-primary">Browse all reviews</Link>
      </main>
    );
  }

  const attrRows = buildAttributeRows(article, attributes);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: article!.headline, url });
        return;
      } catch {
        /* fall through to clipboard */
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch {
      /* ignore */
    }
  }

  return (
    <main>
      <ArticleSeo slug={slug!} />
      <article>
        {/* Header */}
        <header className="bg-white border-b border-ink-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 md:py-14">
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <BadgeDisplay badge={article.badge} size="md" />
              {article.categories && (
                <Link
                  to={`/category/${article.categories.slug}`}
                  className="text-xs uppercase tracking-widest2 font-medium text-coral-600 hover:text-coral-700 transition-colors"
                >
                  {article.categories.name}
                </Link>
              )}
            </div>
            <h1 className="font-serif text-3xl md:text-5xl font-semibold text-ink-900 leading-tight mb-5">
              {article.headline}
            </h1>
            <p className="text-lg text-ink-600 font-medium mb-4">{article.business_name}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-500">
              <span className="flex items-center gap-1.5">
                {article.author_image_url ? (
                  <img src={article.author_image_url} alt="" className="h-6 w-6 rounded-full object-cover" />
                ) : (
                  <span className="h-6 w-6 rounded-full bg-coral-100 text-coral-600 flex items-center justify-center text-xs font-semibold">
                    D
                  </span>
                )}
                {article.author_name}
              </span>
              <time dateTime={article.published_at ?? undefined} className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {formatArticleDate(article.published_at)}
              </time>
              {article.visit_date && (
                <span className="flex items-center gap-1.5">
                  Visited {new Date(article.visit_date + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
              )}
              {article.city && article.state && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> {article.city}, {article.state}
                </span>
              )}
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 text-coral-600 hover:text-coral-700 transition-colors"
              >
                {shared ? <Check className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
                {shared ? 'Link copied' : 'Share'}
              </button>
            </div>
            {article.is_paid_coverage && (
              <div className="mt-6 flex items-start gap-2 bg-coral-50 border border-coral-200 rounded-sm px-4 py-3 text-sm text-ink-800">
                <Info className="h-4 w-4 text-coral-600 flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Paid coverage disclosure:</strong>{' '}
                  {article.disclosure_text ||
                    'This article was produced as part of a paid business coverage package. The views and experiences expressed remain the honest assessment of the author.'}
                </p>
              </div>
            )}
          </div>
        </header>

        {/* Cover image */}
        {article.cover_image_url && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 -mt-1 py-8 md:py-10">
            <img
              src={article.cover_image_url}
              alt={article.cover_image_alt || article.headline}
              className="w-full aspect-[16/9] object-cover rounded-sm"
            />
          </div>
        )}

        {/* Body */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 md:py-12">
          {article.body && (
            <div
              className="prose-editorial"
              dangerouslySetInnerHTML={{ __html: sanitizeBodyHtml(article.body) }}
            />
          )}

          {/* Gallery */}
          {article.article_media && article.article_media.length > 0 && (
            <section className="mt-12">
              <h2 className="font-serif text-2xl font-semibold text-ink-900 mb-6">Photo Gallery</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {article.article_media.map(({ media_id, media_assets }) =>
                  media_assets.kind === 'image' ? (
                    <figure key={media_id} className="group">
                      <img
                        src={media_assets.url}
                        alt={media_assets.alt_text || article.business_name}
                        loading="lazy"
                        className="w-full aspect-[4/3] object-cover rounded-sm transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      {media_assets.caption && (
                        <figcaption className="text-xs text-ink-500 mt-2 italic">{media_assets.caption}</figcaption>
                      )}
                    </figure>
                  ) : (
                    <div key={media_id} className="sm:col-span-2 aspect-video rounded-sm overflow-hidden bg-ink-900">
                      {media_assets.embed_url ? (
                        <iframe
                          src={media_assets.embed_url}
                          title={media_assets.caption || 'Video'}
                          className="w-full h-full"
                          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <video src={media_assets.url} controls className="w-full h-full" preload="metadata" />
                      )}
                    </div>
                  )
                )}
              </div>
            </section>
          )}

          {/* Experience Report */}
          {attrRows.length > 0 && (
            <FadeUp>
              <section className="mt-12 card-line rounded-sm p-6 md:p-8">
                <h2 className="font-serif text-2xl font-semibold text-ink-900 mb-2">Experience Report</h2>
                <p className="text-sm text-ink-500 mb-6">
                  Observed details from this experience, documented by the author.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                  {attrRows.map((row) => {
                    const Icon = ICONS[row.icon] ?? Info;
                    return (
                      <div key={row.label} className="flex items-center gap-3">
                        <span className={`flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center ${
                          row.positive ? 'bg-coral-50 text-coral-600' : 'bg-ink-100 text-ink-500'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ink-900">{row.label}</p>
                          <p className="text-xs text-ink-600">{row.display}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </FadeUp>
          )}

          {/* Business info */}
          {(article.business_address || article.business_phone || article.business_email || article.business_website) && (
            <section className="mt-10 bg-white border border-ink-100 rounded-sm p-6 md:p-8">
              <h2 className="font-serif text-xl font-semibold text-ink-900 mb-5">Visit {article.business_name}</h2>
              <div className="space-y-3 text-sm text-ink-700">
                {article.business_address && (
                  <p className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-coral-500 flex-shrink-0 mt-0.5" />
                    {article.business_address}
                  </p>
                )}
                {article.business_phone && (
                  <p className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-coral-500 flex-shrink-0" />
                    <a href={`tel:${article.business_phone}`} className="hover:text-coral-600 transition-colors">{article.business_phone}</a>
                  </p>
                )}
                {article.business_email && (
                  <p className="flex items-center gap-2.5">
                    <Mail className="h-4 w-4 text-coral-500 flex-shrink-0" />
                    <a href={`mailto:${article.business_email}`} className="hover:text-coral-600 transition-colors">{article.business_email}</a>
                  </p>
                )}
                {article.business_website && (
                  <p className="flex items-center gap-2.5">
                    <Globe className="h-4 w-4 text-coral-500 flex-shrink-0" />
                    <a href={article.business_website} target="_blank" rel="noopener noreferrer" className="hover:text-coral-600 transition-colors">
                      {article.business_website.replace(/^https?:\/\//, '')}
                    </a>
                  </p>
                )}
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                {article.directions_url && (
                  <a href={article.directions_url} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 text-sm">
                    <MapPin className="h-4 w-4" /> Get Directions
                  </a>
                )}
                {article.business_website && (
                  <a href={article.business_website} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 text-sm">
                    <Globe className="h-4 w-4" /> Visit Website
                  </a>
                )}
              </div>
            </section>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="bg-white border-t border-ink-100 py-12 md:py-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink-900 mb-8">More to explore</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {related.map((a, i) => (
                  <ArticleCard key={a.id} article={a} index={i} />
                ))}
              </div>
              <div className="text-center mt-10">
                <Link to="/reviews" className="btn-secondary">
                  All reviews <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </article>
    </main>
  );
}

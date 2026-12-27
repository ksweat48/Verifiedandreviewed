import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Quote } from 'lucide-react';
import ArticleCard from '../components/ArticleCard';
import { BadgeDisplay } from '../components/BadgeDisplay';
import FadeUp from '../components/FadeUp';
import NewsletterForm from '../components/NewsletterForm';
import { getPublishedArticles, getCategories, getSiteSettings, formatArticleDate, DEFAULT_SETTINGS } from '../services/content';
import type { Article, Category, SiteSettings } from '../types';

export default function HomePage() {
  const [featured, setFeatured] = useState<Article | null>(null);
  const [latest, setLatest] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'Verified & Reviewed — Real experiences. Honest reviews.';
    async function load() {
      try {
        const [featuredRes, latestRes, cats, s] = await Promise.all([
          getPublishedArticles({ featured: true, limit: 1 }),
          getPublishedArticles({ limit: 6 }),
          getCategories(),
          getSiteSettings(),
        ]);
        setFeatured(featuredRes.articles[0] ?? null);
        setLatest(latestRes.articles.filter((a) => !featuredRes.articles[0] || a.id !== featuredRes.articles[0].id).slice(0, 6));
        setCategories(cats);
        setSettings(s);
      } catch (err) {
        console.error('Failed to load homepage content:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const hasContent = featured || latest.length > 0;

  return (
    <main>
      {/* Editorial masthead */}
      <section className="border-b border-ink-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16 text-center">
          <p className="eyebrow mb-4">A local business publication by Davida Bostic</p>
          <h1 className="font-serif text-4xl md:text-6xl font-semibold text-ink-900 mb-4 max-w-3xl mx-auto leading-tight">
            Real experiences. Honest reviews. Meaningful exposure.
          </h1>
          <p className="text-ink-600 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Discover local businesses through authentic editorial coverage — professional photography,
            firsthand stories, and honest assessments.
          </p>
        </div>
      </section>

      {loading ? (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-24 flex justify-center">
          <div className="h-8 w-8 border-2 border-coral-400 border-t-transparent rounded-full animate-spin-slow" />
        </div>
      ) : !hasContent ? (
        /* Elegant empty state — no fictional reviews */
        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 md:py-28 text-center">
          <Quote className="h-10 w-10 text-coral-300 mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl text-ink-900 mb-4">
            Something good is on the way.
          </h2>
          <p className="text-ink-600 leading-relaxed mb-8">
            Verified &amp; Reviewed is a new kind of local publication — thoughtful, honest editorial
            coverage of real businesses. The first reviews are being crafted right now.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/get-featured" className="btn-primary">
              Get Your Business Featured
            </Link>
            <Link to="/about" className="btn-secondary">
              Meet Davida
            </Link>
          </div>
        </section>
      ) : (
        <>
          {/* Section A: Featured Review */}
          {featured && (
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
              <FadeUp>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <Link to={`/reviews/${featured.slug}`} className="block overflow-hidden rounded-sm aspect-[4/3] bg-ink-100 group">
                    {featured.cover_image_url ? (
                      <img
                        src={featured.cover_image_url}
                        alt={featured.cover_image_alt || featured.headline}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center bg-ink-50">
                        <span className="font-serif text-4xl text-ink-200">V&amp;R</span>
                      </div>
                    )}
                  </Link>
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="eyebrow">Featured Review</span>
                      <BadgeDisplay badge={featured.badge} />
                    </div>
                    <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900 mb-3 leading-tight">
                      <Link to={`/reviews/${featured.slug}`} className="hover:text-coral-600 transition-colors">
                        {featured.headline}
                      </Link>
                    </h2>
                    <p className="text-sm text-ink-600 font-medium mb-3">
                      {featured.business_name}
                      {featured.city && featured.state && (
                        <span className="text-ink-500"> · {featured.city}, {featured.state}</span>
                      )}
                      {featured.categories && (
                        <span className="text-ink-500"> · {featured.categories.name}</span>
                      )}
                    </p>
                    {featured.excerpt && (
                      <p className="text-ink-700 leading-relaxed mb-5">{featured.excerpt}</p>
                    )}
                    <p className="text-xs text-ink-500 mb-6">
                      <time dateTime={featured.published_at ?? undefined}>
                        {formatArticleDate(featured.published_at)}
                      </time>
                    </p>
                    <Link to={`/reviews/${featured.slug}`} className="btn-primary">
                      Read Full Review <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </FadeUp>
            </section>
          )}

          {/* Section B: Latest Reviews */}
          {latest.length > 0 && (
            <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
              <div className="flex items-end justify-between mb-8">
                <div>
                  <p className="eyebrow mb-2">Fresh from the field</p>
                  <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900">Latest Reviews</h2>
                </div>
                <Link to="/reviews" className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-coral-600 hover:text-coral-700 transition-colors">
                  View all <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {latest.map((a, i) => (
                  <ArticleCard key={a.id} article={a} index={i} />
                ))}
              </div>
              <div className="sm:hidden mt-8 text-center">
                <Link to="/reviews" className="btn-secondary">View all reviews</Link>
              </div>
            </section>
          )}

          {/* Section C: Explore by Category */}
          {categories.length > 0 && (
            <section className="bg-white border-y border-ink-100 py-12 md:py-16">
              <div className="max-w-6xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-10">
                  <p className="eyebrow mb-2">Browse the archive</p>
                  <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900">Explore by Category</h2>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/category/${c.slug}`}
                      className="px-5 py-2.5 rounded-full border border-ink-200 text-sm font-medium text-ink-700 bg-cream hover:bg-coral-500 hover:border-coral-500 hover:text-white transition-all duration-200"
                    >
                      {c.name}
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Section D: Get Your Business Verified & Reviewed */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
            <FadeUp>
              <div className="bg-ink-900 rounded-sm px-6 py-12 md:px-16 md:py-16 text-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" aria-hidden="true">
                  <Sparkles className="absolute -top-4 -left-4 h-40 w-40 text-coral-400" />
                </div>
                <div className="relative">
                  <p className="eyebrow !text-coral-400 mb-4">For business owners</p>
                  <h2 className="font-serif text-3xl md:text-5xl font-semibold text-white mb-6 leading-tight">
                    {settings.promo_headline}
                  </h2>
                  <div className="max-w-2xl mx-auto space-y-4 text-ink-200 leading-relaxed mb-8">
                    {settings.promo_text.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                  <Link to="/get-featured" className="btn-primary bg-coral-500 hover:bg-coral-400 !px-8 !py-3.5 text-base">
                    Explore Our Services <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </FadeUp>
          </section>

          {/* Section E: Meet Davida Bostic */}
          <section className="bg-white border-t border-ink-100 py-12 md:py-20">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
                <div className="lg:col-span-2">
                  {settings.portrait_url ? (
                    <img
                      src={settings.portrait_url}
                      alt="Davida Bostic"
                      loading="lazy"
                      className="w-full aspect-[4/5] object-cover rounded-sm"
                    />
                  ) : (
                    <div className="w-full aspect-[4/5] bg-ink-50 rounded-sm flex items-center justify-center">
                      <span className="font-serif text-2xl text-ink-300">Davida Bostic</span>
                    </div>
                  )}
                </div>
                <div className="lg:col-span-3">
                  <p className="eyebrow mb-3">The creator behind the reviews</p>
                  <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink-900 mb-5">
                    Meet Davida Bostic
                  </h2>
                  {settings.bio && (
                    <p className="text-ink-700 leading-relaxed mb-6 whitespace-pre-line">{settings.bio}</p>
                  )}
                  {settings.stats.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                      {settings.stats.map((stat, i) => (
                        <div key={i} className="border-l-2 border-coral-400 pl-4">
                          <p className="font-serif text-2xl md:text-3xl font-semibold text-ink-900">{stat.value}</p>
                          <p className="text-xs text-ink-500 uppercase tracking-wide mt-1">{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  )}
                  {settings.stats_disclaimer && (
                    <p className="text-xs text-ink-400 mb-6 leading-relaxed">{settings.stats_disclaimer}</p>
                  )}
                  <Link to="/about" className="btn-secondary">
                    About Davida <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Section F: Stay Connected */}
          <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
            <FadeUp>
              <div className="card-line rounded-sm p-8 md:p-12 text-center max-w-2xl mx-auto">
                <p className="eyebrow mb-3">Stay Connected</p>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink-900 mb-4">
                  Never miss a review
                </h2>
                <p className="text-ink-600 text-sm leading-relaxed mb-6">
                  Follow along on social media or join the newsletter to get new reviews delivered to your inbox.
                </p>
                {settings.newsletter_enabled && (
                  <NewsletterForm />
                )}
                <div className="flex items-center justify-center gap-3 mt-8">
                  {settings.social.instagram && (
                    <a href={settings.social.instagram} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 text-sm">
                      Instagram
                    </a>
                  )}
                  {settings.social.facebook && (
                    <a href={settings.social.facebook} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 text-sm">
                      Facebook
                    </a>
                  )}
                  {settings.social.pinterest && (
                    <a href={settings.social.pinterest} target="_blank" rel="noopener noreferrer" className="btn-secondary !py-2 text-sm">
                      Pinterest
                    </a>
                  )}
                </div>
              </div>
            </FadeUp>
          </section>
        </>
      )}
    </main>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import { BadgeDisplay } from '../components/BadgeDisplay';
import FadeUp from '../components/FadeUp';
import { getPublishedArticles } from '../services/content';
import type { Article } from '../types';

function WorthLabel() {
  return <span className="border border-straw bg-bottle/90 px-3 py-2 text-[9px] font-semibold uppercase tracking-widest2 text-straw">Worth the trip</span>;
}

export default function HomePage() {
  const [featured, setFeatured] = useState<Article | null>(null);
  const [latest, setLatest] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const heroImageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    document.title = 'Verified & Reviewed — Worth the trip?';
    async function load() {
      try {
        const [featuredResult, latestResult] = await Promise.all([
          getPublishedArticles({ featured: true, limit: 1 }),
          getPublishedArticles({ limit: 7 }),
        ]);
        const selected = featuredResult.articles[0] ?? null;
        setFeatured(selected);
        setLatest(latestResult.articles.filter((article) => !selected || article.id !== selected.id).slice(0, 6));
      } catch (error) {
        console.error('Failed to load homepage content:', error);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  useEffect(() => {
    const image = heroImageRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!image || reducedMotion.matches) return;

    let frame = 0;
    const updateParallax = () => {
      frame = 0;
      const maxOffset = window.innerWidth < 768 ? 32 : 56;
      const offset = Math.min(window.scrollY * 0.12, maxOffset);
      image.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
    };
    const handleScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const hasContent = Boolean(featured || latest.length);

  return (
    <main>
      <section className="relative isolate h-[500px] overflow-hidden bg-cream sm:h-[540px] lg:h-[570px]" aria-labelledby="hero-title">
        <img
          ref={heroImageRef}
          src="/Vibrant_Sunlit_Spring_Restaurant.png"
          alt="A sunlit spring restaurant dining room with green arches and fresh flowers"
          className="absolute inset-0 h-full w-full origin-center object-cover object-[50%_center] will-change-transform"
          fetchPriority="high"
          loading="eager"
        />
        <div className="absolute inset-0 bg-bottle/10" aria-hidden="true" />
        <div className="relative flex h-full items-center justify-center px-4 text-center sm:px-8 lg:px-12">
          <div className="-translate-y-5 animate-hero-reveal sm:-translate-y-6 lg:-translate-y-12">
            <h1 id="hero-title" className="text-[clamp(40px,11vw,46px)] font-bold leading-[0.95] tracking-[-0.05em] text-bottle sm:text-[72px] md:text-[88px] lg:text-[104px]">Worth the trip?</h1>
            <p className="mt-4 text-[13px] font-semibold uppercase tracking-widest2 text-bottle sm:text-[16px] lg:text-[17px]">With Davida Bostic</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#latest-reviews"
                className="inline-flex h-12 items-center justify-center border border-bottle bg-bottle px-5 text-[12px] font-semibold uppercase tracking-editorial text-cream transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-cedar focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:px-6 sm:text-[14px]"
              >
                Explore reviews ↓
              </a>
              <Link
                to="/get-featured"
                className="inline-flex h-12 items-center justify-center border border-bottle bg-cream px-5 text-[12px] font-semibold uppercase tracking-editorial text-bottle transition-[background-color,color,transform] duration-300 hover:-translate-y-0.5 hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2 focus-visible:ring-offset-cream sm:px-6 sm:text-[14px]"
              >
                Get Featured
              </Link>
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <div className="flex min-h-[35vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin-slow rounded-full border-2 border-saffron border-t-transparent" />
        </div>
      ) : !hasContent ? (
        <section className="mx-auto max-w-2xl px-5 pb-32 text-center sm:px-8">
          <Quote className="mx-auto mb-7 h-8 w-8 text-saffron" />
          <h2 className="text-3xl font-bold text-bottle md:text-4xl">Something good is on the way.</h2>
          <p className="mt-5 text-sm leading-7 text-cedar">The first visual stories are being crafted now. Come back soon to see where Davida has been.</p>
        </section>
      ) : (
        <>
          {featured && (
            <section className="mx-auto max-w-journal px-5 sm:px-8 lg:px-12">
              <FadeUp>
                <Link to={`/reviews/${featured.slug}`} className="group relative block overflow-hidden bg-cedar">
                  <div className="aspect-[1.9/1] min-h-[360px] sm:min-h-0">
                    {featured.cover_image_url ? (
                      <img
                        src={featured.cover_image_url}
                        alt={featured.cover_image_alt || featured.headline}
                        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
                        fetchPriority="high"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-cedar">
                        <span className="font-monoMark text-5xl text-cream/60">V&amp;R</span>
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-0 left-0 max-w-[min(410px,85%)] bg-bottle px-5 py-5 text-cream sm:px-7 sm:py-6">
                    <BadgeDisplay badge={featured.badge} inverse />
                    <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{featured.headline}</h2>
                    <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-editorial text-straw">
                      Read review <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  {featured.worth_the_trip_stamp && featured.worth_verdict === 'worth_it' && (
                    <span className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8"><WorthLabel /></span>
                  )}
                </Link>
              </FadeUp>
            </section>
          )}

          {latest.length > 0 && (
            <section id="latest-reviews" className="scroll-mt-8 mx-auto max-w-journal px-5 pb-20 pt-12 sm:px-8 sm:pt-14 md:pb-28 lg:px-12 lg:pt-16">
              <FadeUp>
                <div className="mb-10 flex items-end justify-between border-b border-bottle/20 pb-4">
                  <h2 className="text-[28px] font-bold text-bottle md:text-[36px] lg:text-[40px]">Latest reviews</h2>
                  <Link to="/reviews" className="editorial-link text-[10px] uppercase">
                    View all <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </FadeUp>
              <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-24">
                {latest.map((article, index) => <ArticleCard key={article.id} article={article} index={index} />)}
              </div>
            </section>
          )}

          <section className="bg-bottle text-cream">
            <div className="mx-auto flex max-w-journal flex-col gap-8 px-5 py-14 sm:px-8 md:flex-row md:items-center md:justify-between md:py-20 lg:px-12">
              <h2 className="max-w-xl text-3xl font-bold leading-tight md:text-5xl">Get your business featured.</h2>
              <Link to="/get-featured" className="inline-flex items-center gap-2 self-start border-b border-straw pb-2 text-xs font-semibold uppercase tracking-editorial text-straw transition-colors hover:text-cream">
                Work with Davida <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </>
      )}
    </main>
  );
}

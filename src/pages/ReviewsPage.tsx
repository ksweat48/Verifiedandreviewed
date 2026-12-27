import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';
import { getCategories, getPublishedArticles } from '../services/content';
import type { Article, Category } from '../types';

const PAGE_SIZE = 9;

export default function ReviewsPage() {
  const { slug: categorySlug } = useParams<{ slug?: string }>();
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      setLoading(true);
      setError('');
      try {
        const [result, categoryList] = await Promise.all([
          getPublishedArticles({ categorySlug, limit: PAGE_SIZE }),
          getCategories(),
        ]);
        setArticles(result.articles);
        setTotal(result.total);
        setCategories(categoryList);
        const activeCategory = categoryList.find((category) => category.slug === categorySlug);
        document.title = activeCategory ? `${activeCategory.name} — Reviews | Verified & Reviewed` : 'Reviews | Verified & Reviewed';
      } catch (loadError) {
        console.error(loadError);
        setError('We had trouble loading the review archive. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [categorySlug]);

  const activeCategory = categories.find((category) => category.slug === categorySlug);

  return (
    <main className="mx-auto max-w-journal px-5 py-16 sm:px-8 md:py-24 lg:px-12">
      <header className="max-w-3xl border-b border-bottle/20 pb-10">
        {categorySlug && (
          <Link to="/reviews" className="editorial-link mb-8 text-[10px] uppercase">
            <ChevronLeft className="h-3.5 w-3.5" /> All reviews
          </Link>
        )}
        <p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">The archive</p>
        <h1 className="mt-4 text-5xl font-bold tracking-[-0.04em] text-bottle md:text-7xl">{activeCategory?.name || 'Reviews'}</h1>
        {!loading && total > 0 && <p className="mt-5 text-xs uppercase tracking-editorial text-cedar">{total} {total === 1 ? 'story' : 'stories'}</p>}
      </header>

      <nav className="flex flex-wrap gap-x-6 gap-y-3 py-8" aria-label="Review categories">
        <Link to="/reviews" className={`text-xs font-semibold uppercase tracking-editorial transition-colors ${!categorySlug ? 'text-saffron' : 'text-cedar hover:text-saffron'}`}>All</Link>
        {categories.map((category) => (
          <Link key={category.id} to={`/category/${category.slug}`} className={`text-xs font-semibold uppercase tracking-editorial transition-colors ${categorySlug === category.slug ? 'text-saffron' : 'text-cedar hover:text-saffron'}`}>
            {category.name}
          </Link>
        ))}
      </nav>

      {loading ? (
        <div className="flex min-h-[35vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin-slow rounded-full border-2 border-saffron border-t-transparent" />
        </div>
      ) : error ? (
        <div className="py-24 text-center text-sm text-cedar">{error}</div>
      ) : articles.length === 0 ? (
        <div className="max-w-md py-24">
          <h2 className="text-3xl font-bold text-bottle">Nothing here yet.</h2>
          <p className="mt-4 text-sm leading-7 text-cedar">{activeCategory ? `No reviews in ${activeCategory.name} have been published yet.` : 'The first stories are on the way.'}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-24">
            {articles.map((article, index) => <ArticleCard key={article.id} article={article} index={index} editorial />)}
          </div>
          {total > articles.length && (
            <div className="mt-20 text-center">
              <Link to="/reviews" className="editorial-link text-[10px] uppercase">More stories <ArrowUpRight className="h-3.5 w-3.5" /></Link>
            </div>
          )}
        </>
      )}
    </main>
  );
}

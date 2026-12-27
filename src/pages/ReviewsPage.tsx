import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import ArticleCard from '../components/ArticleCard';
import { getPublishedArticles, getCategories } from '../services/content';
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
        const [res, cats] = await Promise.all([
          getPublishedArticles({ categorySlug, limit: PAGE_SIZE }),
          getCategories(),
        ]);
        setArticles(res.articles);
        setTotal(res.total);
        setCategories(cats);
        const cat = cats.find((c) => c.slug === categorySlug);
        document.title = cat
          ? `${cat.name} — Reviews | Verified & Reviewed`
          : 'Reviews | Verified & Reviewed';
      } catch (err) {
        console.error(err);
        setError('We had trouble loading reviews. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [categorySlug]);

  const activeCategory = categories.find((c) => c.slug === categorySlug);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-16">
      <div className="mb-10">
        {categorySlug && (
          <Link to="/reviews" className="inline-flex items-center gap-1 text-sm text-ink-500 hover:text-coral-600 transition-colors mb-4">
            <ChevronLeft className="h-4 w-4" /> All reviews
          </Link>
        )}
        <p className="eyebrow mb-2">The review archive</p>
        <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink-900">
          {activeCategory ? activeCategory.name : 'Reviews'}
        </h1>
        {!loading && (
          <p className="text-ink-500 text-sm mt-3">
            {total} {total === 1 ? 'article' : 'articles'} published
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2.5 mb-10">
        <Link
          to="/reviews"
          className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
            !categorySlug
              ? 'bg-ink-900 text-white border-ink-900'
              : 'bg-white text-ink-700 border-ink-200 hover:border-ink-900'
          }`}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/category/${c.slug}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
              categorySlug === c.slug
                ? 'bg-ink-900 text-white border-ink-900'
                : 'bg-white text-ink-700 border-ink-200 hover:border-ink-900'
            }`}
          >
            {c.name}
          </Link>
        ))}
      </div>

      {loading ? (
        <div className="py-24 flex justify-center">
          <div className="h-8 w-8 border-2 border-coral-400 border-t-transparent rounded-full animate-spin-slow" />
        </div>
      ) : error ? (
        <div className="py-20 text-center">
          <p className="text-ink-600">{error}</p>
        </div>
      ) : articles.length === 0 ? (
        <div className="py-20 text-center max-w-md mx-auto">
          <h2 className="font-serif text-2xl text-ink-900 mb-3">Nothing here yet</h2>
          <p className="text-ink-600 text-sm leading-relaxed">
            {activeCategory
              ? `No reviews in ${activeCategory.name} have been published yet. Check back soon, or browse all reviews.`
              : 'No reviews have been published yet. The first ones are on the way.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {articles.map((a, i) => (
            <ArticleCard key={a.id} article={a} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}

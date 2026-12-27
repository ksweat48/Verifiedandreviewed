import { Link } from 'react-router-dom';
import { MapPin, ArrowRight } from 'lucide-react';
import { BadgeDisplay } from './BadgeDisplay';
import FadeUp from './FadeUp';
import { formatArticleDate } from '../services/content';
import type { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  index?: number;
}

export default function ArticleCard({ article, index = 0 }: ArticleCardProps) {
  return (
    <FadeUp delay={(index % 3) * 80} className="h-full">
      <article className="group h-full flex flex-col card-line rounded-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
        <Link to={`/reviews/${article.slug}`} className="block overflow-hidden aspect-[4/3] bg-ink-100">
          {article.cover_image_url ? (
            <img
              src={article.cover_image_url}
              alt={article.cover_image_alt || article.headline}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="h-full w-full flex items-center justify-center bg-ink-50">
              <span className="font-serif text-3xl text-ink-200">V&amp;R</span>
            </div>
          )}
        </Link>
        <div className="flex flex-col flex-1 p-5 md:p-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <BadgeDisplay badge={article.badge} />
            {article.categories && (
              <span className="text-xs uppercase tracking-widest2 text-ink-500 font-medium">
                {article.categories.name}
              </span>
            )}
          </div>
          <h3 className="font-serif text-xl font-semibold text-ink-900 leading-snug mb-2">
            <Link to={`/reviews/${article.slug}`} className="hover:text-coral-600 transition-colors">
              {article.headline}
            </Link>
          </h3>
          <p className="text-sm text-ink-600 font-medium mb-2">{article.business_name}</p>
          {article.excerpt && (
            <p className="text-sm text-ink-600 leading-relaxed line-clamp-3 mb-4">{article.excerpt}</p>
          )}
          <div className="mt-auto flex items-center justify-between pt-4 border-t border-ink-100">
            <span className="flex items-center gap-1 text-xs text-ink-500">
              {article.city && article.state && (
                <>
                  <MapPin className="h-3.5 w-3.5" />
                  {article.city}, {article.state}
                  <span className="mx-1">·</span>
                </>
              )}
              <time dateTime={article.published_at ?? undefined}>
                {formatArticleDate(article.published_at)}
              </time>
            </span>
            <Link
              to={`/reviews/${article.slug}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-coral-600 hover:text-coral-700 transition-colors"
              aria-label={`Read full review of ${article.business_name}`}
            >
              Read <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </article>
    </FadeUp>
  );
}

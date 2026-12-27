import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BadgeDisplay } from './BadgeDisplay';
import FadeUp from './FadeUp';
import type { Article } from '../types';

interface ArticleCardProps {
  article: Article;
  index?: number;
  editorial?: boolean;
}

export default function ArticleCard({ article, index = 0, editorial = false }: ArticleCardProps) {
  const imageRatio = editorial ? (index % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]') : 'aspect-[4/3]';

  return (
    <FadeUp delay={(index % 3) * 90} className="h-full">
      <article className={`group h-full ${editorial && index % 3 === 1 ? 'md:pt-16' : ''}`}>
        <Link to={`/reviews/${article.slug}`} className={`block overflow-hidden bg-ink-100 ${imageRatio}`}>
          {article.cover_image_url ? (
            <img
              src={article.cover_image_url}
              alt={article.cover_image_alt || article.headline}
              loading={index < 2 ? 'eager' : 'lazy'}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-cedar">
              <span className="font-monoMark text-4xl text-cream/50">V&amp;R</span>
            </div>
          )}
        </Link>
        <div className="pt-5">
          <div className="mb-3 flex items-center gap-3">
            <BadgeDisplay badge={article.badge} />
            {article.is_paid_coverage && <span className="text-[9px] uppercase tracking-widest2 text-cedar">Paid coverage</span>}
          </div>
          <h3 className="max-w-md text-xl font-bold leading-tight text-bottle md:text-2xl">
            <Link to={`/reviews/${article.slug}`} className="transition-colors hover:text-saffron">
              {article.headline}
            </Link>
          </h3>
          <p className="mt-2 text-xs uppercase tracking-editorial text-cedar">{article.business_name}</p>
          <Link to={`/reviews/${article.slug}`} className="editorial-link mt-4 text-[10px] uppercase">
            Read review <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </article>
    </FadeUp>
  );
}

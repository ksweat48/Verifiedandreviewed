import { BookOpen, ShieldCheck } from 'lucide-react';
import type { Badge } from '../types';

interface BadgeDisplayProps {
  badge: Badge;
  size?: 'sm' | 'md' | 'lg';
}

const SIZES = {
  sm: 'text-[10px] px-2 py-0.5 gap-1',
  md: 'text-xs px-3 py-1 gap-1.5',
  lg: 'text-sm px-4 py-1.5 gap-2',
};

export function BadgeDisplay({ badge, size = 'sm' }: BadgeDisplayProps) {
  if (badge === 'none') return null;
  const sizeClass = SIZES[size];
  if (badge === 'verified') {
    return (
      <span
        className={`inline-flex items-center ${sizeClass} font-semibold uppercase tracking-widest2 rounded-full bg-coral-500 text-white`}
        title="Personally visited and experienced by Davida Bostic"
      >
        <ShieldCheck className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
        Verified &amp; Reviewed
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center ${sizeClass} font-medium uppercase tracking-widest2 rounded-full border border-ink-300 bg-white text-ink-700`}
      title="Editorial feature by Davida Bostic"
    >
      <BookOpen className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
      Reviewed
    </span>
  );
}

export function BadgeExplainer() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div className="card-line rounded-sm p-5">
        <BadgeDisplay badge="reviewed" size="md" />
        <p className="text-sm text-ink-600 mt-3 leading-relaxed">
          An editorial feature written and published by Davida Bostic. It does not imply an in-person visit
          or firsthand testing.
        </p>
      </div>
      <div className="card-line rounded-sm p-5 border-coral-200">
        <BadgeDisplay badge="verified" size="md" />
        <p className="text-sm text-ink-600 mt-3 leading-relaxed">
          Davida personally visited, experienced, and documented this business firsthand.
        </p>
      </div>
    </div>
  );
}

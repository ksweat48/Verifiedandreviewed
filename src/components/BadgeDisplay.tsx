import { ShieldCheck } from 'lucide-react';
import type { Badge } from '../types';

interface BadgeDisplayProps {
  badge: Badge;
  size?: 'sm' | 'md' | 'lg';
  inverse?: boolean;
}

const SIZES = {
  sm: 'text-[9px] px-2 py-1 gap-1',
  md: 'text-[10px] px-3 py-1.5 gap-1.5',
  lg: 'text-xs px-4 py-2 gap-2',
};

export function BadgeDisplay({ badge, size = 'sm', inverse = false }: BadgeDisplayProps) {
  if (badge === 'none') return null;
  const sizeClass = SIZES[size];

  if (badge === 'verified') {
    return (
      <span
        className={`inline-flex items-center ${sizeClass} font-semibold uppercase tracking-widest2 ${inverse ? 'bg-cream text-bottle' : 'bg-bottle text-cream'}`}
        title="Personally visited and experienced by Davida Bostic"
      >
        <ShieldCheck className={size === 'sm' ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
        Verified &amp; Reviewed
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center ${sizeClass} border font-semibold uppercase tracking-widest2 ${inverse ? 'border-cream/50 text-cream' : 'border-bottle/40 text-bottle'}`}
      title="Editorial feature by Davida Bostic"
    >
      Reviewed
    </span>
  );
}

export function BadgeExplainer() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      <div className="border-t border-bottle/25 pt-4">
        <BadgeDisplay badge="reviewed" size="md" />
        <p className="mt-4 text-sm leading-7 text-cedar">
          An editorial feature written and published by Davida Bostic. It does not imply an in-person visit or firsthand testing.
        </p>
      </div>
      <div className="border-t border-saffron pt-4">
        <BadgeDisplay badge="verified" size="md" />
        <p className="mt-4 text-sm leading-7 text-cedar">
          Davida personally visited, experienced and documented this business firsthand.
        </p>
      </div>
    </div>
  );
}

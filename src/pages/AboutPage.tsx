import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BadgeExplainer } from '../components/BadgeDisplay';
import FadeUp from '../components/FadeUp';
import { getSiteSettings, DEFAULT_SETTINGS } from '../services/content';
import type { SiteSettings } from '../types';

export default function AboutPage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    document.title = 'About Davida Bostic | Verified & Reviewed';
    getSiteSettings().then(setSettings).catch(() => {});
  }, []);

  return (
    <main>
      <section className="mx-auto max-w-journal px-5 pb-20 pt-16 sm:px-8 md:pb-32 md:pt-24 lg:px-12">
        <div className="grid items-end gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <FadeUp>
            {settings.portrait_url ? (
              <img src={settings.portrait_url} alt="Davida Bostic" className="w-full object-cover" />
            ) : (
              <div className="flex aspect-[4/5] items-end bg-cedar p-8 text-cream"><span className="text-3xl font-bold">Davida Bostic</span></div>
            )}
          </FadeUp>
          <FadeUp delay={100}>
            <p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">About Davida</p>
            <h1 className="mt-5 max-w-2xl text-5xl font-bold leading-[0.98] tracking-[-0.05em] text-bottle md:text-7xl">A good story starts with showing up.</h1>
            <div className="mt-8 max-w-xl space-y-5 text-sm leading-8 text-cedar">
              {settings.bio ? settings.bio.split('\n\n').map((paragraph, index) => <p key={index}>{paragraph}</p>) : (
                <>
                  <p>Davida Bostic follows the details that make a place worth remembering: the welcome, the atmosphere, the care and the feeling you take with you when you leave.</p>
                  <p>Verified &amp; Reviewed is her visual journal of businesses, places and experiences explored with curiosity and shared with honesty.</p>
                </>
              )}
            </div>
            <Link to="/reviews" className="editorial-link mt-8 text-[10px] uppercase">Explore the journal <ArrowUpRight className="h-3.5 w-3.5" /></Link>
          </FadeUp>
        </div>
      </section>

      {settings.stats.length > 0 && (
        <section className="border-y border-bottle/15 bg-paper">
          <div className="mx-auto grid max-w-journal gap-8 px-5 py-12 sm:grid-cols-3 sm:px-8 md:py-16 lg:px-12">
            {settings.stats.map((stat, index) => (
              <div key={index} className="border-l border-saffron pl-5">
                <p className="text-3xl font-bold text-bottle md:text-4xl">{stat.value}</p>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-editorial text-cedar">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-32">
        <FadeUp>
          <p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">The editorial lens</p>
          <h2 className="mt-5 text-4xl font-bold tracking-[-0.04em] text-bottle md:text-5xl">Not every story needs a score.</h2>
          <div className="mt-7 space-y-5 text-sm leading-8 text-cedar">
            <p>Reviewed means Davida has created an editorial feature to help a business be discovered. Verified &amp; Reviewed means she has personally visited, experienced and documented it firsthand.</p>
            <p>When a firsthand experience has enough detail to support it, the Experience Report and weighted assessment offer a clearer view of what was observed. The Worth the Trip verdict belongs to Davida alone, and it is never attached automatically to a paid feature.</p>
          </div>
        </FadeUp>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 md:py-24">
          <div className="mb-10">
            <p className="text-[10px] font-semibold uppercase tracking-widest2 text-saffron">Two kinds of coverage</p>
            <h2 className="mt-4 text-3xl font-bold text-bottle md:text-4xl">The difference is firsthand experience.</h2>
          </div>
          <BadgeExplainer />
        </div>
      </section>
    </main>
  );
}

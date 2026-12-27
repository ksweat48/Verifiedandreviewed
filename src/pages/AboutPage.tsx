import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import FadeUp from '../components/FadeUp';
import NewsletterForm from '../components/NewsletterForm';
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
      <section className="bg-white border-b border-ink-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-2">
              {settings.portrait_url ? (
                <img
                  src={settings.portrait_url}
                  alt="Davida Bostic"
                  className="w-full aspect-[4/5] object-cover rounded-sm"
                />
              ) : (
                <div className="w-full aspect-[4/5] bg-ink-50 rounded-sm flex items-center justify-center">
                  <span className="font-serif text-2xl text-ink-300">Davida Bostic</span>
                </div>
              )}
            </div>
            <div className="lg:col-span-3">
              <p className="eyebrow mb-3">About</p>
              <h1 className="font-serif text-4xl md:text-5xl font-semibold text-ink-900 mb-6">
                Davida Bostic
              </h1>
              <div className="text-ink-700 leading-relaxed space-y-4 mb-8">
                {settings.bio ? (
                  settings.bio.split('\n\n').map((p, i) => <p key={i}>{p}</p>)
                ) : (
                  <p>
                    Davida Bostic is a professional business reviewer and content creator covering local
                    businesses through authentic editorial features, professional photography, and honest
                    firsthand experiences.
                  </p>
                )}
              </div>
              {settings.stats.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-6">
                  {settings.stats.map((stat, i) => (
                    <div key={i} className="border-l-2 border-coral-400 pl-4">
                      <p className="font-serif text-2xl md:text-3xl font-semibold text-ink-900">{stat.value}</p>
                      <p className="text-xs text-ink-500 uppercase tracking-wide mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              )}
              {settings.stats_disclaimer && (
                <p className="text-xs text-ink-400 mb-8 leading-relaxed">{settings.stats_disclaimer}</p>
              )}
              <div className="flex flex-wrap gap-3">
                <Link to="/reviews" className="btn-primary">
                  Read the Reviews <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/get-featured" className="btn-secondary">
                  Get Your Business Featured
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
        <FadeUp>
          <div className="card-line rounded-sm p-8 md:p-12 max-w-2xl mx-auto text-center">
            <p className="eyebrow mb-3">Stay Connected</p>
            <h2 className="font-serif text-2xl md:text-3xl font-semibold text-ink-900 mb-4">Follow the journey</h2>
            <p className="text-ink-600 text-sm leading-relaxed mb-6">
              New reviews, behind-the-scenes moments, and local favorites — straight to your inbox or feed.
            </p>
            {settings.newsletter_enabled && <NewsletterForm />}
          </div>
        </FadeUp>
      </section>
    </main>
  );
}

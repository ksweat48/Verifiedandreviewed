import { Link } from 'react-router-dom';
import { Instagram, Facebook, Globe } from 'lucide-react';
import type { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
}

export default function Footer({ settings }: FooterProps) {
  const socials = [
    { name: 'Instagram', url: settings.social.instagram, icon: Instagram },
    { name: 'Facebook', url: settings.social.facebook, icon: Facebook },
    { name: 'Pinterest', url: settings.social.pinterest, icon: Globe },
  ].filter((s) => s.url);

  return (
    <footer className="bg-ink-900 text-ink-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img src="/logo-coral.png" alt="" className="h-8 w-8 object-contain" />
              <span className="font-serif text-lg font-semibold text-white">
                Verified <span className="text-coral-400">&amp;</span> Reviewed
              </span>
            </div>
            <p className="text-sm text-ink-300 leading-relaxed">
              Real experiences. Honest reviews. Meaningful exposure.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest2 text-ink-400 mb-4">Explore</h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-coral-400 transition-colors">Home</Link></li>
              <li><Link to="/reviews" className="hover:text-coral-400 transition-colors">Reviews</Link></li>
              <li><Link to="/about" className="hover:text-coral-400 transition-colors">About Davida</Link></li>
              <li><Link to="/get-featured" className="hover:text-coral-400 transition-colors">Get Featured</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest2 text-ink-400 mb-4">Connect</h3>
            {socials.length > 0 && (
              <div className="flex items-center gap-3 mb-4">
                {socials.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    className="p-2 rounded-full border border-ink-700 text-ink-300 hover:text-coral-400 hover:border-coral-500 transition-colors"
                  >
                    <s.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
            {(settings.contact_email || settings.contact_phone) && (
              <div className="text-sm text-ink-300 space-y-1">
                {settings.contact_email && (
                  <a href={`mailto:${settings.contact_email}`} className="block hover:text-coral-400 transition-colors">
                    {settings.contact_email}
                  </a>
                )}
                {settings.contact_phone && <span className="block">{settings.contact_phone}</span>}
              </div>
            )}
            <div className="mt-4 pt-4 border-t border-ink-800">
              <Link to="/admin" className="text-xs text-ink-500 hover:text-coral-400 transition-colors">
                Admin Login
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-ink-800 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-400">
          <span>© {new Date().getFullYear()} Verified &amp; Reviewed. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-coral-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-coral-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

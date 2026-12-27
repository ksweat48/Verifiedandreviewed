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
  ].filter((social) => social.url);

  return (
    <footer className="bg-ink-900 text-ink-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <Link to="/" className="inline-block mb-5" aria-label="Verified & Reviewed home">
              <img src="/header-logo-for-dark-bg.png" alt="Verified & Reviewed" className="w-[220px] h-auto" />
            </Link>
            <p className="max-w-xs text-sm text-ink-200 leading-relaxed">
              All Experiences Verified &amp; Reviewed to Know If It Was Worth the Trip.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest2 text-gold mb-4">Explore</h3>
            <ul className="space-y-3 text-sm text-ink-100">
              <li><Link to="/" className="hover:text-coral-300 transition-colors">Home</Link></li>
              <li><Link to="/reviews" className="hover:text-coral-300 transition-colors">Reviews</Link></li>
              <li><Link to="/about" className="hover:text-coral-300 transition-colors">About Davida</Link></li>
              <li><Link to="/get-featured" className="hover:text-coral-300 transition-colors">Get Featured</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest2 text-gold mb-4">Connect</h3>
            {socials.length > 0 && (
              <div className="flex items-center gap-3 mb-4">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="p-2 rounded-full border border-ink-700 text-ink-200 hover:text-coral-300 hover:border-coral-500 transition-colors"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
            {(settings.contact_email || settings.contact_phone) && (
              <div className="text-sm text-ink-200 space-y-1">
                {settings.contact_email && <a href={`mailto:${settings.contact_email}`} className="block hover:text-coral-300 transition-colors">{settings.contact_email}</a>}
                {settings.contact_phone && <span className="block">{settings.contact_phone}</span>}
              </div>
            )}
            <div className="mt-5 pt-5 border-t border-ink-800">
              <Link to="/admin" className="text-xs text-ink-400 hover:text-coral-300 transition-colors">Admin Login</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-ink-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-400">
          <span>© {new Date().getFullYear()} Verified &amp; Reviewed. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <Link to="/privacy" className="hover:text-coral-300 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-coral-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

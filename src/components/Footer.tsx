import { Link } from 'react-router-dom';
import { Facebook, Globe, Instagram, Mail } from 'lucide-react';
import type { SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
}

export default function Footer({ settings }: FooterProps) {
  const socials = [
    { name: 'Instagram', url: settings.social.instagram, icon: Instagram },
    { name: 'Pinterest', url: settings.social.pinterest, icon: Globe },
    { name: 'Facebook', url: settings.social.facebook, icon: Facebook },
  ].filter((social) => social.url);

  return (
    <footer className="mt-auto bg-bottle text-cream">
      <div className="mx-auto max-w-journal px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        <div className="grid gap-12 md:grid-cols-[1.4fr_0.7fr_0.9fr] md:gap-16">
          <div>
            <div className="mb-7 flex items-center gap-4">
              <img src="/Bottle_green_V%26R_monogram_icon.png" alt="" className="h-12 w-12" />
              <p className="max-w-[220px] text-sm font-semibold uppercase leading-relaxed tracking-editorial text-cream">
                Verified <span className="text-saffron">&amp;</span> Reviewed
              </p>
            </div>
            <p className="max-w-sm text-sm leading-7 text-cream/70">
              All Experiences Verified &amp; Reviewed to Know If It Was Worth the Trip.
            </p>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-widest2 text-straw">Explore</p>
            <nav className="flex flex-col items-start gap-3 text-sm text-cream/80">
              <Link to="/reviews" className="transition-colors hover:text-straw">Reviews</Link>
              <Link to="/about" className="transition-colors hover:text-straw">About</Link>
              <Link to="/get-featured" className="transition-colors hover:text-straw">Get Featured</Link>
              <Link to="/privacy" className="transition-colors hover:text-straw">Privacy Policy</Link>
              <Link to="/terms" className="transition-colors hover:text-straw">Terms of Service</Link>
            </nav>
          </div>

          <div>
            <p className="mb-5 text-[10px] font-semibold uppercase tracking-widest2 text-straw">Connect</p>
            {socials.length > 0 && (
              <div className="mb-5 flex items-center gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="border border-cream/30 p-2.5 text-cream transition-colors hover:border-straw hover:text-straw"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
            {settings.contact_email && (
              <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-2 text-sm text-cream/75 transition-colors hover:text-straw">
                <Mail className="h-4 w-4" />
                {settings.contact_email}
              </a>
            )}
            <Link to="/admin" className="mt-8 inline-block text-[10px] uppercase tracking-editorial text-cream/40 transition-colors hover:text-straw">
              Admin Login
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/15 pt-5 text-[10px] uppercase tracking-editorial text-cream/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Verified &amp; Reviewed</span>
          <span>Worth the trip?</span>
        </div>
      </div>
    </footer>
  );
}

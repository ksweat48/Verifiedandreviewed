import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/reviews', label: 'Reviews' },
  { to: '/about', label: 'About Davida' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-xs font-semibold uppercase tracking-widest2 transition-colors duration-200 ${
      isActive ? 'text-coral-600' : 'text-ink-700 hover:text-ink-900'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-ink-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between min-h-20 md:min-h-24">
          <Link to="/" className="block shrink-0" onClick={() => setOpen(false)} aria-label="Verified & Reviewed home">
            <img src="/header-logo-for-light-bg.png" alt="Verified & Reviewed" className="w-[190px] md:w-[235px] h-auto" />
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass}>
                {link.label}
              </NavLink>
            ))}
            <Link to="/get-featured" className="btn-primary !py-3 !px-5 text-xs uppercase tracking-widest2">
              Get Featured
            </Link>
          </nav>

          <button
            type="button"
            className="md:hidden p-2 text-ink-800 hover:text-coral-600 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="md:hidden border-t border-ink-200 bg-cream px-4 pt-3 pb-6 space-y-1" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `block px-3 py-3 rounded-sm text-xs font-semibold uppercase tracking-widest2 ${
                  isActive ? 'text-coral-600 bg-coral-50' : 'text-ink-800 hover:bg-ink-50'
                }`
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/get-featured" className="btn-primary w-full mt-3 text-xs uppercase tracking-widest2" onClick={() => setOpen(false)}>
            Get Featured
          </Link>
        </nav>
      )}
    </header>
  );
}

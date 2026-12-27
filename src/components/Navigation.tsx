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
    `text-sm tracking-wide transition-colors duration-200 ${
      isActive ? 'text-coral-600 font-semibold' : 'text-ink-700 hover:text-ink-900'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur border-b border-ink-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
            <img src="/logo-coral.png" alt="Verified & Reviewed logo" className="h-9 w-9 object-contain" />
            <span className="font-serif text-lg md:text-xl font-semibold text-ink-900 tracking-tight">
              Verified <span className="text-coral-500">&amp;</span> Reviewed
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/get-featured"
              className="btn-primary !py-2.5 !px-5 text-sm"
            >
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
        <nav className="md:hidden border-t border-ink-100 bg-cream px-4 pt-2 pb-6 space-y-1" aria-label="Mobile navigation">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `block px-3 py-3 rounded-sm text-base ${
                  isActive ? 'text-coral-600 font-semibold bg-coral-50' : 'text-ink-800 hover:bg-ink-50'
                }`
              }
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/get-featured"
            className="btn-primary w-full mt-3"
            onClick={() => setOpen(false)}
          >
            Get Featured
          </Link>
        </nav>
      )}
    </header>
  );
}

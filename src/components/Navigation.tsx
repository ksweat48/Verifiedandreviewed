import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/reviews', label: 'Reviews' },
  { to: '/about', label: 'About' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-xs font-semibold uppercase tracking-editorial transition-colors duration-200 after:absolute after:-bottom-2 after:left-0 after:h-px after:bg-saffron after:transition-all after:duration-300 ${
      isActive ? 'text-saffron after:w-full' : 'text-bottle hover:text-saffron after:w-0 hover:after:w-full'
    }`;

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="relative z-40 border-b border-bottle/15 bg-cream">
      <div className="mx-auto flex min-h-[64px] max-w-journal items-center justify-between px-5 py-2 sm:min-h-[80px] sm:px-8 sm:py-3 lg:px-12">
        <Link to="/" className="block w-[185px] sm:w-[225px]" onClick={closeMenu} aria-label="Verified & Reviewed home">
          <img src="/Verified_&_Reviewed_logo_lockup.png" alt="Verified & Reviewed" className="h-auto w-full" />
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <Link to="/get-featured" className="editorial-link text-xs uppercase">
            Get Featured <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </nav>

        <button
          type="button"
          className="p-2 text-bottle transition-colors hover:text-saffron md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-bottle/15 bg-cream px-5 py-5 md:hidden" aria-label="Mobile navigation">
          <div className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={linkClass} onClick={closeMenu}>
                {link.label}
              </NavLink>
            ))}
            <Link to="/get-featured" className="editorial-link text-xs uppercase" onClick={closeMenu}>
              Get Featured <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

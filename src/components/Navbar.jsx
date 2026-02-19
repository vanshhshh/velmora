import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import AmbientModeToggle from './AmbientModeToggle';

const links = [
  { label: 'Home', path: '/' },
  { label: 'Listings', path: '/listings' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

function isDarkHeroRoute(pathname) {
  return pathname === '/' || pathname === '/listings' || pathname.startsWith('/listings/');
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const lightMode = !scrolled && isDarkHeroRoute(location.pathname);

  const shellClass = lightMode
    ? 'border-transparent bg-transparent'
    : 'border-charcoal/10 bg-cream/92 backdrop-blur-sm';

  const textClass = lightMode ? 'text-cream' : 'text-charcoal';
  const subduedTextClass = lightMode ? 'text-cream/70' : 'text-charcoal/55';

  return (
    <header className={`fixed top-0 z-50 w-full border-b transition-all duration-700 ease-out ${shellClass}`}>
      <div className="layout-shell flex h-20 items-center justify-between">
        <Link to="/" className="flex flex-col leading-tight">
          <span className={`font-heading text-xl tracking-[0.12em] transition-colors duration-700 ${textClass}`}>
            Velmora Estates
          </span>
          <span className={`text-[10px] uppercase tracking-[0.2em] transition-colors duration-700 ${subduedTextClass}`}>
            Legacy Properties. Timeless Value.
          </span>
        </Link>

        <div className="hidden items-center gap-10 lg:flex">
          <nav className="flex items-center gap-7">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `nav-link-editorial ${
                    isActive ? 'is-active' : ''
                  } ${lightMode ? 'is-light' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <AmbientModeToggle light={lightMode} className="hidden lg:inline-flex" />
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`border px-3 py-2 text-[10px] uppercase tracking-[0.2em] transition-all duration-500 lg:hidden ${
            lightMode
              ? 'border-cream/45 text-cream'
              : 'border-charcoal/25 text-charcoal'
          }`}
          aria-label="Toggle menu"
        >
          Menu
        </button>
      </div>

      {open && (
        <nav className="border-t border-charcoal/10 bg-cream lg:hidden">
          <div className="layout-shell space-y-4 py-5">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `block text-xs uppercase tracking-[0.2em] ${
                    isActive ? 'text-muted-gold' : 'text-charcoal/78'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <AmbientModeToggle light={false} className="inline-flex" />
          </div>
        </nav>
      )}
    </header>
  );
}

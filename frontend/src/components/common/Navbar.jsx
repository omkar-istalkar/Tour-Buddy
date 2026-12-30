import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { assetUrl } from '../../data/packages.js';

const links = [
  { label: 'Home', to: '/', hash: '' },
  { label: 'Packages', to: '/#packages', hash: 'packages' },
  { label: 'About Us', to: '/#about', hash: 'about' },
  { label: 'Gallery', to: '/#gallery', hash: 'gallery' },
  { label: 'Contact', to: '/#contact', hash: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  // Auth pages get a solid navbar from first render; home keeps the
  // transparent-over-hero → solid-on-scroll behaviour.
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy for home sections
  useEffect(() => {
    const sections = ['home', ...links.slice(1).map((l) => l.hash)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [location.pathname]);

  const go = (to, hash) => {
    setOpen(false);
    if (location.pathname !== '/' || !hash) {
      navigate(to);
      return;
    }
    const el = document.getElementById(hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else navigate(to);
  };

  const solid = scrolled || open || !isHome;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? 'bg-navy/90 backdrop-blur-md shadow-lg shadow-navy-deep/30 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8" aria-label="Main navigation">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => go('/', '')}>
          <img src={assetUrl('/images/logo.png')} alt="TourBuddy logo" className="h-10 w-auto" />
          <span className="font-serif text-2xl font-bold tracking-tight text-white">
            Tour<span className="text-sunset-soft italic">Buddy</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => {
            const isActive = active === (link.hash || 'home');
            return (
              <li key={link.label}>
                <button
                  onClick={() => go(link.to, link.hash)}
                  className={`group relative pb-1 text-sm font-medium tracking-wide transition-colors ${
                    solid ? 'text-white/85 hover:text-white' : 'text-white/85 hover:text-white'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-gradient-to-r from-sunset to-sunset-soft transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </button>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <NavLink
            to="/login"
            className="rounded-full border border-white/60 px-5 py-2 text-sm font-semibold text-white transition hover:border-sunset hover:text-sunset-soft"
          >
            Login
          </NavLink>
          <NavLink
            to="/signup"
            className="rounded-full bg-gradient-to-r from-sunset to-sunset-soft px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-sunset/30 transition hover:brightness-110"
          >
            Sign Up
          </NavLink>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden bg-navy/95 backdrop-blur-md lg:hidden"
          >
            <ul className="space-y-1 px-6 py-5">
              {links.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => go(link.to, link.hash)}
                    className="block w-full rounded-lg px-3 py-2.5 text-left text-base font-medium text-white/90 transition hover:bg-white/10"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li className="flex gap-3 pt-3">
                <NavLink
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full border border-white/60 px-5 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="flex-1 rounded-full bg-gradient-to-r from-sunset to-sunset-soft px-5 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Sign Up
                </NavLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { assetUrl, packages } from '../../data/packages.js';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Packages', to: '/#packages' },
  { label: 'About Us', to: '/#about' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'Contact', to: '/#contact' },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-white">
      {/* mountain silhouettes */}
      <svg className="pointer-events-none absolute bottom-0 left-0 h-40 w-full opacity-20" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden>
        <path d="M0 160 L0 90 L180 30 L320 110 L480 20 L640 100 L820 40 L980 120 L1160 50 L1320 110 L1440 70 L1440 160 Z" fill="#174C50" />
        <path d="M0 160 L0 120 L240 60 L420 130 L620 70 L820 140 L1040 80 L1240 140 L1440 100 L1440 160 Z" fill="#082B3A" />
      </svg>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <img src={assetUrl('/images/logo.png')} alt="TourBuddy logo" className="h-10 w-auto" />
            <span className="font-serif text-2xl font-bold">
              Tour<span className="text-sunset-soft italic">Buddy</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-white/65">
            Your travel companion for discovering incredible destinations with
            well-planned packages and a smooth booking experience.
          </p>
        </div>

        <nav aria-label="Footer quick links">
          <h3 className="font-serif text-lg font-semibold text-sunset-soft">Quick Links</h3>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link to={l.to} className="text-sm text-white/70 transition hover:text-sunset-soft">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer packages">
          <h3 className="font-serif text-lg font-semibold text-sunset-soft">Travel Packages</h3>
          <ul className="mt-4 space-y-2.5">
            {packages.map((p) => (
              <li key={p.id}>
                <Link to={`/packages/${p.id}`} className="text-sm text-white/70 transition hover:text-sunset-soft">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-serif text-lg font-semibold text-sunset-soft">Contact</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sunset" aria-hidden />
              <span>TourBuddy Travels, India</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-sunset" aria-hidden />
              <span>+91 00000 00000</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sunset" aria-hidden />
              <span>hello@tourbuddy.example</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-5 text-center text-xs text-white/50 lg:px-8">
          © {new Date().getFullYear()} TourBuddy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

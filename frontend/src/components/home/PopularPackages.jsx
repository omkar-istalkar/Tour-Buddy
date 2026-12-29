import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { packages } from '../../data/packages.js';
import PackageCard from './PackageCard.jsx';

export default function PopularPackages() {
  return (
    <section id="packages" className="relative overflow-hidden bg-cream py-24 lg:py-32" aria-labelledby="packages-heading">
      {/* decorative mountain silhouettes + fog */}
      <svg className="mountain-silhouette h-36 opacity-[0.07] lg:h-48" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden>
        <path d="M0 200 L0 120 L200 50 L380 140 L560 60 L760 150 L960 70 L1160 150 L1340 90 L1440 130 L1440 200 Z" fill="#082B3A" />
      </svg>
      <div className="pointer-events-none absolute -left-24 top-24 h-64 w-[36rem] rounded-full bg-sunset/10 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-24 h-64 w-[36rem] rounded-full bg-forest/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sunset">Handpicked for you</p>
            <h2 id="packages-heading" className="mt-3 font-serif text-4xl font-bold text-navy sm:text-5xl">
              Popular <span className="italic text-forest">Travel Packages</span>
            </h2>
          </div>
          <Link
            to="/packages"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-forest transition hover:text-sunset"
          >
            View All Packages
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, i) => (
            <PackageCard key={pkg.id} pkg={pkg} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

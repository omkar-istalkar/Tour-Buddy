import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Heart, Users } from 'lucide-react';
import { assetUrl, inr } from '../../data/packages.js';

export default function PackageCard({ pkg, index = 0 }) {
  const [favourite, setFavourite] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md shadow-navy/5 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-navy/20"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={assetUrl(pkg.image)}
          alt={`${pkg.title} — ${pkg.destination}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-navy backdrop-blur-sm">
          {pkg.destination}
        </span>
        <button
          type="button"
          onClick={() => setFavourite((v) => !v)}
          aria-label={favourite ? `Remove ${pkg.title} from favourites` : `Add ${pkg.title} to favourites`}
          aria-pressed={favourite}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-white/90 backdrop-blur-sm transition hover:scale-110"
        >
          <Heart
            className={`h-4.5 w-4.5 transition-colors ${favourite ? 'fill-sunset text-sunset' : 'text-navy'}`}
            aria-hidden
          />
        </button>
        <p className="absolute bottom-4 left-4 right-4 font-serif text-lg font-semibold italic text-white">
          {pkg.title}
        </p>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-4 text-xs font-medium text-ink/60">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-sunset" aria-hidden />
            {pkg.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-sunset" aria-hidden />
            Min. {pkg.minTravellers} traveller{pkg.minTravellers > 1 ? 's' : ''}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/65">{pkg.tagline}</p>

        <div className="mt-auto flex items-end justify-between pt-5">
          <div>
            <p className="text-xs text-ink/50">per person</p>
            <p className="font-serif text-2xl font-bold text-navy">{inr(pkg.price)}</p>
          </div>
          <Link
            to={`/packages/${pkg.id}`}
            className="group/btn inline-flex items-center gap-1.5 rounded-full bg-navy px-4.5 py-2.5 text-sm font-semibold text-white transition hover:bg-forest"
          >
            View Details
            <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { assetUrl, galleryDestinations } from '../../data/packages.js';

export default function GallerySection() {
  const [active, setActive] = useState(null);

  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    if (active === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') setActive((i) => (i + 1) % galleryDestinations.length);
      if (e.key === 'ArrowLeft') setActive((i) => (i - 1 + galleryDestinations.length) % galleryDestinations.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [active, close]);

  const current = active !== null ? galleryDestinations[active] : null;

  return (
    <section id="gallery" className="bg-cream py-24 lg:py-32" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sunset">Destinations</p>
          <h2 id="gallery-heading" className="mt-3 font-serif text-4xl font-bold text-navy sm:text-5xl">
            Travel <span className="italic text-forest">Gallery</span>
          </h2>
          <p className="mt-4 text-ink/60">
            Glimpses of the places our travellers love most. Select an image to preview.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
          {galleryDestinations.map((dest, i) => (
            <motion.button
              key={dest.name}
              type="button"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              onClick={() => setActive(i)}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl text-left"
              aria-label={`Preview ${dest.name} photo`}
            >
              <img
                src={assetUrl(dest.image)}
                alt={`${dest.name} travel destination`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <span className="absolute bottom-3.5 left-4 font-serif text-lg font-semibold italic text-white sm:text-xl">
                {dest.name}
              </span>
              <span className="absolute right-3.5 top-3.5 grid h-8 w-8 place-items-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Images className="h-4 w-4" aria-hidden />
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* accessible preview modal */}
      {current && (
        <div
          className="lightbox-backdrop fixed inset-0 z-[60] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`${current.name} photo preview`}
          onClick={close}
        >
          <motion.figure
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="relative max-h-[85vh] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={assetUrl(current.image)}
              alt={`${current.name} travel destination`}
              className="mx-auto max-h-[75vh] w-auto rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="mt-4 text-center font-serif text-xl italic text-white">
              {current.name}
            </figcaption>
            <button
              type="button"
              onClick={close}
              aria-label="Close preview"
              className="absolute -top-12 right-0 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/30"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setActive((active - 1 + galleryDestinations.length) % galleryDestinations.length)}
              aria-label="Previous photo"
              className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/30 sm:-left-14"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => setActive((active + 1) % galleryDestinations.length)}
              aria-label="Next photo"
              className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/30 sm:-right-14"
            >
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </motion.figure>
        </div>
      )}
    </section>
  );
}

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { assetUrl } from '../../data/packages.js';

export default function AboutSection() {
  return (
    <section id="about" className="relative overflow-hidden bg-navy py-24 lg:py-32" aria-labelledby="about-heading">
      {/* subtle orange accents */}
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-sunset/15 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-forest/40 blur-3xl" aria-hidden />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-deep/60 ring-1 ring-white/10">
            <img
              src={assetUrl('/images/about/about-bus.jpg')}
              alt="Tour bus travelling through a winding mountain road at sunset"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/50 via-transparent to-transparent" />
          </div>
          {/* decorative frame accent */}
          <div className="absolute -bottom-5 -right-5 -z-10 h-full w-full rounded-[2rem] border-2 border-sunset/40" aria-hidden />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sunset-soft">About Us</p>
          <h2 id="about-heading" className="mt-4 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
            Your Journey, <span className="italic text-sunset-soft">Our Passion</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg">
            TourBuddy helps you discover incredible destinations with well-planned
            travel packages, transparent details and a smooth booking experience.
          </p>
          <Link
            to="/packages"
            className="group mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sunset to-sunset-soft px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-sunset/25 transition hover:brightness-110"
          >
            Explore Packages
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

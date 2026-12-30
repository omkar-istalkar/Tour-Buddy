import { motion, useReducedMotion } from 'framer-motion';
import { assetUrl } from '../../data/packages.js';
import TravelPostcards from './TravelPostcards.jsx';

// Reusable two-column auth shell: travel illustration + form panel.
// Used by Login now and Signup later.
export default function AuthLayout({ children }) {
  const reduce = useReducedMotion();

  return (
    <section className="auth-map-bg flex min-h-[calc(100svh-76px)] items-center justify-center px-4 pb-10 pt-24 sm:px-6 lg:px-10">
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 36 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="auth-card"
      >
        {/* left: travel scrapbook illustration */}
        <div className="auth-visual">
          <TravelPostcards />
        </div>

        {/* right: form panel (divider is absolutely positioned inside) */}
        <div className="auth-form-panel">
          <span className="auth-divider" aria-hidden />

          {/* compact postcard strip for mobile/tablet */}
          <div className="mb-8 flex items-end justify-center gap-3 lg:hidden" aria-hidden>
            {['/images/packages/kerala.jpg', '/images/packages/kashmir.jpg', '/images/packages/jaipur.jpg'].map((src, i) => (
              <div
                key={src}
                className="polaroid w-20 sm:w-24"
                style={{ transform: `rotate(${[-6, 3, -3][i]}deg)` }}
              >
                <img src={assetUrl(src)} alt="" loading="lazy" />
              </div>
            ))}
          </div>

          {children}
        </div>
      </motion.div>
    </section>
  );
}

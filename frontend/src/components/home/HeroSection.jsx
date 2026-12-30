import { useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, BedDouble, Compass, Headset, Map, ShieldCheck } from 'lucide-react';
import { assetUrl } from '../../data/packages.js';

const features = [
  { icon: Map, label: 'Curated Packages' },
  { icon: BedDouble, label: 'Comfortable Stay' },
  { icon: ShieldCheck, label: 'Safe Transport' },
  { icon: Headset, label: 'Travel Support' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.25 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  }),
};

// Flight path control points, in percent of the hero box.
// Kept in the upper-right area, clear of the heading and CTAs on the left.
const FLIGHT = {
  p0: [50, 15],
  p1: [66, 7],
  p2: [84, 9],
  p3: [95, 19],
};
const FLIGHT_D = `M ${FLIGHT.p0[0]} ${FLIGHT.p0[1]} C ${FLIGHT.p1[0]} ${FLIGHT.p1[1]}, ${FLIGHT.p2[0]} ${FLIGHT.p2[1]}, ${FLIGHT.p3[0]} ${FLIGHT.p3[1]}`;

// Sample the cubic bezier so the aircraft stays glued to the dashed path.
function flightKeyframes() {
  const w = window.innerWidth || 1440;
  const h = window.innerHeight || 900;
  const [x0, y0] = FLIGHT.p0;
  const [x1, y1] = FLIGHT.p1;
  const [x2, y2] = FLIGHT.p2;
  const [x3, y3] = FLIGHT.p3;
  const left = [];
  const top = [];
  const rotate = [];
  const opacity = [];
  const times = [];
  const STEPS = 24;
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    const mt = 1 - t;
    const x = mt ** 3 * x0 + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t ** 3 * x3;
    const y = mt ** 3 * y0 + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t ** 3 * y3;
    // tangent for rotation, converted to px so the angle is visually correct
    const dx =
      3 * mt * mt * (x1 - x0) + 6 * mt * t * (x2 - x1) + 3 * t * t * (x3 - x2);
    const dy =
      3 * mt * mt * (y1 - y0) + 6 * mt * t * (y2 - y1) + 3 * t * t * (y3 - y2);
    left.push(`${x}%`);
    top.push(`${y}%`);
    rotate.push((Math.atan2(dy * h, dx * w) * 180) / Math.PI);
    opacity.push(i === 0 || i === STEPS ? 0 : 1);
    times.push(t);
  }
  return { left, top, rotate, opacity, times };
}

export default function HeroSection() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  // scroll parallax on the photographic background
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  // subtle mouse parallax (desktop only)
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const bgX = useTransform(sx, [-0.5, 0.5], [-12, 12]);
  const bgMouseY = useTransform(sy, [-0.5, 0.5], [-6, 6]);

  const flight = useMemo(() => flightKeyframes(), []);

  const onMouseMove = (e) => {
    if (reduce || window.innerWidth < 1024) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={ref}
      className="relative flex min-h-[100svh] items-center overflow-hidden"
      onMouseMove={onMouseMove}
      aria-label="Welcome to TourBuddy"
    >
      {/* ===== cinematic photographic background ===== */}
      <motion.div className="absolute inset-0" style={{ y: bgY, x: bgX }} aria-hidden>
        <motion.img
          src={assetUrl('/images/hero/hero-main.jpg')}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{ y: bgMouseY }}
          animate={reduce ? {} : { scale: [1, 1.07, 1] }}
          transition={{ duration: 40, repeat: Infinity, ease: 'easeInOut' }}
          fetchPriority="high"
        />
      </motion.div>

      {/* atmosphere overlays */}
      <div className="hero-scene pointer-events-none absolute inset-0" aria-hidden>
        <div className="hero-sky-glow" />
        <div className="hero-cloud" style={{ top: '10%', left: 0, width: '22vmin', height: '7vmin', animationDuration: '70s', animationDelay: '-20s' }} />
        <div className="hero-cloud" style={{ top: '20%', left: 0, width: '14vmin', height: '5vmin', animationDuration: '55s', animationDelay: '-40s', opacity: 0.7 }} />
        <div className="hero-cloud" style={{ top: '6%', left: 0, width: '28vmin', height: '8vmin', animationDuration: '85s', animationDelay: '-60s', opacity: 0.5 }} />
        <div className="hero-fog-band fog-1" />
        <div className="hero-fog-band fog-2" />
        <div className="hero-fog-band fog-3" />

        {/* dashed flight path, top-right, clear of the heading */}
        <svg className="flight-path" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
          <path className="flight-dash" d={FLIGHT_D} vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* passenger aircraft following the path */}
      <motion.img
        src={assetUrl('/images/decorative/plane.png')}
        alt=""
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-10 w-20 drop-shadow-[0_1px_4px_rgba(6,31,43,0.45)] md:w-36 lg:w-44"
        style={{ x: '-50%', y: '-50%' }}
        initial={
          reduce
            ? false
            : {
                left: flight.left[0],
                top: flight.top[0],
                rotate: flight.rotate[0],
                opacity: 0,
              }
        }
        animate={
          reduce
            ? { left: '72%', top: '12%', opacity: 0.9 }
            : { left: flight.left, top: flight.top, rotate: flight.rotate, opacity: flight.opacity }
        }
        transition={{ duration: 18, times: flight.times, repeat: Infinity, ease: 'linear' }}
      />

      {/* legibility gradients blended into the landscape */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-deep/75 via-navy-deep/30 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy-deep/70 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy-deep/30 to-transparent" aria-hidden />

      {/* ===== content ===== */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-36 pt-32 sm:px-8 lg:pb-44">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-sunset-soft"
        >
          <Compass className="h-4 w-4" aria-hidden /> Tours & Travels
        </motion.p>

        <h1 className="max-w-3xl font-serif text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          <motion.span variants={fadeUp} initial="hidden" animate="show" custom={1} className="block">
            Explore the World,
          </motion.span>
          <motion.span variants={fadeUp} initial="hidden" animate="show" custom={2} className="block italic text-sunset-soft">
            One Journey at a Time
          </motion.span>
        </h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg"
        >
          Discover handpicked travel packages, exciting destinations and seamless booking for your next adventure.
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={4}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#packages"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sunset to-sunset-soft px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-sunset/30 transition hover:brightness-110"
          >
            Explore Packages
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 rounded-full border border-white/50 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-sunset hover:text-sunset-soft"
          >
            Book Your Trip
          </Link>
        </motion.div>

        {/* glass features panel */}
        <motion.ul
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={5}
          className="glass-panel mt-12 flex max-w-2xl flex-wrap gap-x-8 gap-y-4 rounded-2xl px-6 py-5"
        >
          {features.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2.5 text-sm font-medium text-white">
              <Icon className="h-4.5 w-4.5 text-sunset-soft" aria-hidden />
              {label}
            </li>
          ))}
        </motion.ul>
      </div>

      {/* scroll indicator */}
      <motion.a
        href="#packages"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-28 left-1/2 z-10 -translate-x-1/2"
        aria-label="Scroll to packages"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/50 p-1.5">
          <span className="scroll-dot block h-2 w-1 rounded-full bg-white" />
        </span>
      </motion.a>

      {/* curved cinematic transition into the cream section */}
      <svg className="hero-curve" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden>
        <path d="M0 120 C 360 0, 1080 0, 1440 120 L1440 120 L0 120 Z" fill="#F8F5EE" />
      </svg>
    </section>
  );
}

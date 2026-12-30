import { useMemo } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { assetUrl } from '../../data/packages.js';

// NOTE: packages/{kashmir,jaipur,kerala}.jpg filenames do NOT match their
// contents — verified visually: kashmir.jpg shows Jaipur, jaipur.jpg shows
// Kerala backwaters, kerala.jpg shows Kashmir. Paths below point at the file
// that actually contains the named destination.
const postcards = [
  {
    name: 'Kashmir',
    image: '/images/packages/kerala.jpg', // file actually shows Kashmir
    rotate: -7,
    pos: 'left-[2%] top-[9%] w-[38%]',
    floatDelay: 0,
    floatDuration: 6.5,
  },
  {
    name: 'Jaipur',
    image: '/images/packages/kashmir.jpg', // file actually shows Jaipur (Hawa Mahal)
    rotate: 4,
    pos: 'left-[46%] top-[4%] w-[34%]',
    floatDelay: 1.2,
    floatDuration: 7.4,
  },
  {
    name: 'Kerala',
    image: '/images/packages/jaipur.jpg', // file actually shows Kerala backwaters
    rotate: -3,
    pos: 'left-[6%] top-[50%] w-[36%]',
    floatDelay: 2.1,
    floatDuration: 5.8,
  },
];

// flight path across the upper area of the illustration
const FLIGHT_D = 'M 4 58 C 22 42, 44 56, 62 36 C 76 24, 87 32, 95 20';

const FLIGHT_CUBICS = [
  { p0: [4, 58], p1: [22, 42], p2: [44, 56], p3: [62, 36] },
  { p0: [62, 36], p1: [76, 24], p2: [87, 32], p3: [95, 20] },
];

function flightKeyframes() {
  const w = 600; // aspect-corrected units for tangent angle only
  const h = 400;
  const cubic = (c, t) => {
    const mt = 1 - t;
    return [
      mt ** 3 * c.p0[0] + 3 * mt * mt * t * c.p1[0] + 3 * mt * t * t * c.p2[0] + t ** 3 * c.p3[0],
      mt ** 3 * c.p0[1] + 3 * mt * mt * t * c.p1[1] + 3 * mt * t * t * c.p2[1] + t ** 3 * c.p3[1],
    ];
  };
  const deriv = (c, t) => {
    const mt = 1 - t;
    return [
      3 * mt * mt * (c.p1[0] - c.p0[0]) + 6 * mt * t * (c.p2[0] - c.p1[0]) + 3 * t * t * (c.p3[0] - c.p2[0]),
      3 * mt * mt * (c.p1[1] - c.p0[1]) + 6 * mt * t * (c.p2[1] - c.p1[1]) + 3 * t * t * (c.p3[1] - c.p2[1]),
    ];
  };
  const left = [];
  const top = [];
  const rotate = [];
  const opacity = [];
  const times = [];
  const STEPS = 48;
  const PER = STEPS / FLIGHT_CUBICS.length;
  for (let i = 0; i <= STEPS; i++) {
    const seg = Math.min(Math.floor(i / PER), FLIGHT_CUBICS.length - 1);
    const t = (i - seg * PER) / PER;
    const c = FLIGHT_CUBICS[seg];
    const [x, y] = cubic(c, t);
    const [dx, dy] = deriv(c, t);
    left.push(`${x}%`);
    top.push(`${y}%`);
    rotate.push((Math.atan2(dy * h, dx * w) * 180) / Math.PI);
    opacity.push(i === 0 || i === STEPS ? 0 : 1);
    times.push(i / STEPS);
  }
  return { left, top, rotate, opacity, times };
}

function Leaf({ className }) {
  return (
    <svg className={className} viewBox="0 0 200 200" aria-hidden>
      <path
        d="M100 10 C 140 50 160 100 150 160 C 100 170 50 150 20 100 C 40 60 70 30 100 10 Z"
        fill="currentColor"
      />
      <path
        d="M100 30 L 140 120 M100 30 L 60 120 M100 30 L 100 170"
        stroke="#F8F5EE"
        strokeWidth="3"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

// dark teal passenger-airplane silhouette, nose pointing +x
function AirplaneIcon() {
  return (
    <svg viewBox="0 0 48 32" className="h-full w-full" aria-hidden>
      <path d="M46 16 L18 9 L11 16 L18 23 Z" fill="#174C50" />
      <path d="M18 16 L5 4 L10 16 L5 28 Z" fill="#174C50" opacity="0.9" />
      <path d="M25 16 L14 11 L17 16 L14 21 Z" fill="#174C50" opacity="0.9" />
    </svg>
  );
}

export default function TravelPostcards() {
  const reduce = useReducedMotion();
  const flight = useMemo(() => flightKeyframes(), []);

  return (
    <div
      className="auth-map-bg relative h-full min-h-[420px] overflow-hidden lg:min-h-0"
      style={{
        backgroundImage: `url(${assetUrl('/images/auth/vintage-map.jpg')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* cream veil so the map texture sits softly behind the postcards */}
      <div className="absolute inset-0 bg-cream/45" aria-hidden />

      {/* botanical leaves behind the photographs */}
      <Leaf className="absolute -left-10 -top-10 h-64 w-64 text-forest/25" />
      <Leaf className="absolute -bottom-8 right-[30%] h-52 w-52 rotate-[24deg] text-forest/20" />

      {/* faint compass rose decoration */}
      <svg className="absolute right-[6%] top-[52%] h-24 w-24 opacity-25" viewBox="0 0 100 100" aria-hidden>
        <circle cx="50" cy="50" r="46" fill="none" stroke="#174C50" strokeWidth="1.5" />
        <circle cx="50" cy="50" r="34" fill="none" stroke="#174C50" strokeWidth="0.8" strokeDasharray="3 4" />
        <path d="M50 12 L55 45 L50 40 L45 45 Z" fill="#174C50" />
        <path d="M50 88 L55 55 L50 60 L45 55 Z" fill="#174C50" opacity="0.5" />
        <path d="M12 50 L45 45 L40 50 L45 55 Z" fill="#174C50" opacity="0.5" />
        <path d="M88 50 L55 45 L60 50 L55 55 Z" fill="#174C50" opacity="0.5" />
      </svg>

      {/* vintage golden compass, bottom-left */}
      <svg
        viewBox="0 0 100 100"
        className="absolute bottom-[3%] left-[2%] z-10 h-28 w-28 drop-shadow-lg md:h-36 md:w-36"
        role="img"
        aria-label="Vintage compass"
      >
        <defs>
          <radialGradient id="compass-face" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#FDF6E3" />
            <stop offset="100%" stopColor="#E8D9B0" />
          </radialGradient>
        </defs>
        <circle cx="50" cy="50" r="47" fill="url(#compass-face)" stroke="#B8860B" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="40" fill="none" stroke="#B8860B" strokeWidth="0.8" strokeDasharray="2 4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
          <line
            key={a}
            x1="50" y1="12" x2="50" y2={a % 90 === 0 ? '22' : '17'}
            stroke="#8a6d1f" strokeWidth="1.4"
            transform={`rotate(${a} 50 50)`}
          />
        ))}
        <g className="compass-needle">
          <path d="M50 20 L55 50 L50 46 L45 50 Z" fill="#FF8C00" />
          <path d="M50 80 L55 50 L50 54 L45 50 Z" fill="#174C50" />
        </g>
        <circle cx="50" cy="50" r="4" fill="#082B3A" />
      </svg>

      {/* polaroid postcards */}
      {postcards.map((card, i) => (
        <motion.figure
          key={card.name}
          initial={{ opacity: 0, y: 40, rotate: card.rotate * 2 }}
          animate={
            reduce
              ? { opacity: 1, y: 0, rotate: card.rotate }
              : {
                  opacity: 1,
                  y: [0, -9, 0],
                  rotate: card.rotate,
                  transition: {
                    opacity: { delay: 0.3 + i * 0.18, duration: 0.6 },
                    y: {
                      delay: 0.9 + i * 0.18 + card.floatDelay,
                      duration: card.floatDuration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    },
                    rotate: { delay: 0.3 + i * 0.18, duration: 0.7, type: 'spring', stiffness: 120, damping: 14 },
                  },
                }
          }
          className={`polaroid group absolute ${card.pos} cursor-default`}
          style={{ zIndex: 10 + i }}
          whileHover={reduce ? {} : { y: -14, rotate: 0, scale: 1.06, zIndex: 30, transition: { type: 'spring', stiffness: 200, damping: 18 } }}
        >
          <img src={assetUrl(card.image)} alt={`${card.name} travel destination`} loading="lazy" />
          <figcaption className="handwritten absolute inset-x-0 bottom-2 text-center text-2xl leading-none">
            {card.name}
          </figcaption>
        </motion.figure>
      ))}

      {/* dashed flight path + dark teal airplane silhouette, upper-right */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        <path className="auth-flight-dash" d={FLIGHT_D} vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.div
        className="absolute left-0 top-0 z-20 w-10 md:w-14"
        style={{ x: '-50%', y: '-50%' }}
        initial={{ left: flight.left[0], top: flight.top[0], rotate: flight.rotate[0], opacity: 0 }}
        animate={
          reduce
            ? { left: '68%', top: '40%', opacity: 0.9 }
            : { left: flight.left, top: flight.top, rotate: flight.rotate, opacity: flight.opacity }
        }
        transition={{ duration: 20, times: flight.times, repeat: Infinity, ease: 'linear' }}
      >
        <AirplaneIcon />
      </motion.div>
    </div>
  );
}

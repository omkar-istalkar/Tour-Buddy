import { motion } from 'framer-motion';
import { CalendarCheck2, Headset, Home, Map } from 'lucide-react';

const features = [
  {
    icon: Map,
    title: 'Handpicked Tours',
    desc: 'Every package is curated route-by-route so you experience the best each destination has to offer.',
  },
  {
    icon: CalendarCheck2,
    title: 'Easy and Secure Booking',
    desc: 'A simple, transparent booking flow with clear pricing and no hidden charges.',
  },
  {
    icon: Home,
    title: 'Comfortable Stays',
    desc: 'Carefully selected hotels and stays that balance comfort, location and value.',
  },
  {
    icon: Headset,
    title: 'Travel Support',
    desc: 'Assistance through planning and your journey, so help is always within reach.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24" aria-labelledby="why-heading">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sunset">Why TourBuddy</p>
          <h2 id="why-heading" className="mt-3 font-serif text-4xl font-bold text-navy sm:text-5xl">
            Travel <span className="italic text-forest">Made Simple</span>
          </h2>
          <p className="mt-4 text-ink/60">
            We handle the planning so you can focus on the journey.
          </p>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="relative flex flex-col items-center px-4 text-center"
            >
              {i > 0 && (
                <span className="absolute -left-5 top-6 hidden h-16 w-px bg-gradient-to-b from-transparent via-sunset/40 to-transparent lg:block" aria-hidden />
              )}
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-sunset/10 text-sunset ring-1 ring-sunset/20">
                <Icon className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-navy">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink/60">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

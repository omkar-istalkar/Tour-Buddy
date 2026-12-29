import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Phone, Send } from 'lucide-react';

export default function ContactSection() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: wire to backend contact endpoint
    setSent(true);
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-white py-24 lg:py-32" aria-labelledby="contact-heading">
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-sunset/10 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-sunset">Get in Touch</p>
            <h2 id="contact-heading" className="mt-3 font-serif text-4xl font-bold text-navy sm:text-5xl">
              Plan Your <span className="italic text-forest">Next Adventure</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ink/60">
              Have a question about a package or want help planning a custom
              trip? Send us a message and we’ll get back to you.
            </p>

            <ul className="mt-9 space-y-5">
              {[
                { icon: MapPin, label: 'Visit us', value: 'TourBuddy Travels, India' },
                { icon: Phone, label: 'Call us', value: '+91 00000 00000' },
                { icon: Mail, label: 'Email us', value: 'hello@tourbuddy.example' },
              ].map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-sunset/10 text-sunset">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">{label}</p>
                    <p className="text-sm font-medium text-navy">{value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            onSubmit={onSubmit}
            className="rounded-3xl border border-navy/10 bg-cream p-7 shadow-xl shadow-navy/5 sm:p-9"
          >
            {sent ? (
              <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-forest/10 text-forest">
                  <Send className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-navy">Message Sent</h3>
                <p className="mt-2 text-sm text-ink/60">Thanks for reaching out — we’ll be in touch soon.</p>
              </div>
            ) : (
              <>
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-navy">Name</span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-sunset focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-navy">Email</span>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-sunset focus:outline-none"
                    />
                  </label>
                </div>
                <label className="mt-5 block">
                  <span className="mb-1.5 block text-sm font-medium text-navy">Subject</span>
                  <input
                    type="text"
                    placeholder="How can we help?"
                    className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-sunset focus:outline-none"
                  />
                </label>
                <label className="mt-5 block">
                  <span className="mb-1.5 block text-sm font-medium text-navy">Message</span>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell us about your trip…"
                    className="w-full resize-none rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/35 focus:border-sunset focus:outline-none"
                  />
                </label>
                <button
                  type="submit"
                  className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sunset to-sunset-soft px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sunset/25 transition hover:brightness-110 sm:w-auto"
                >
                  Send Message
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </button>
              </>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

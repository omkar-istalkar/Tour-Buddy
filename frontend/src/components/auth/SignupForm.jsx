import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';

// TODO: replace with the real registration API call.
// Payload contract for the future backend:
// { firstName, lastName, email, password, phoneNumber }
// Public signup must create regular User accounts only — role is enforced server-side.
async function register() {
  throw new Error('Registration integration pending');
}

const fieldAnim = (i) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.35 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[6-9]\d{9}$/;

const inputBase =
  'auth-input w-full rounded-xl border border-navy/15 bg-white py-3 text-sm text-ink placeholder:text-ink/35';

export default function SignupForm() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', phone: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((p) => ({ ...p, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.firstName.trim()) next.firstName = 'First name is required.';
    if (!form.lastName.trim()) next.lastName = 'Last name is required.';
    if (!form.email.trim()) next.email = 'Email is required.';
    else if (!EMAIL_RE.test(form.email)) next.email = 'Enter a valid email address.';
    if (!form.password) next.password = 'Password is required.';
    else if (form.password.length < 8) next.password = 'Password must be at least 8 characters.';
    const digits = form.phone.replace(/\D/g, '');
    if (!digits) next.phone = 'Phone number is required.';
    else if (!PHONE_RE.test(digits)) next.phone = 'Enter a valid 10-digit Indian mobile number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await register({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        password: form.password,
        phoneNumber: `+91${form.phone.replace(/\D/g, '')}`,
      });
    } catch {
      setStatus('Registration integration is pending — the backend API is not connected yet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const err = (key) =>
    errors[key] ? (
      <p id={`${key}-error`} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
        {errors[key]}
      </p>
    ) : null;

  return (
    <div className="w-full max-w-md">
      <motion.div {...fieldAnim(0)} className="flex w-full justify-end">
        <Link
          to="/login"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 transition hover:text-forest"
        >
          Already have an account?{' '}
          <span className="font-semibold text-forest group-hover:text-sunset">Log In</span>
        </Link>
      </motion.div>

      <motion.div {...fieldAnim(1)} className="mt-4 w-full text-center">
        <h1 className="font-serif text-4xl font-bold text-navy sm:text-[2.75rem]">Create Account</h1>
        <div className="auth-underline mx-auto mt-3" aria-hidden />
        <p className="mt-4 text-sm text-ink/60">
          Join TourBuddy to book trips and manage your journeys.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <motion.div {...fieldAnim(2)} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="firstName" className="mb-1.5 block text-sm font-medium text-navy">
              First Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40" aria-hidden />
              <input
                id="firstName"
                name="firstName"
                type="text"
                autoComplete="given-name"
                placeholder="First name"
                value={form.firstName}
                onChange={set('firstName')}
                className={`${inputBase} pl-11 pr-4 ${errors.firstName ? 'is-invalid' : ''}`}
                aria-invalid={!!errors.firstName}
                aria-describedby={errors.firstName ? 'firstName-error' : undefined}
              />
            </div>
            {err('firstName')}
          </div>

          <div>
            <label htmlFor="lastName" className="mb-1.5 block text-sm font-medium text-navy">
              Last Name
            </label>
            <div className="relative">
              <User className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40" aria-hidden />
              <input
                id="lastName"
                name="lastName"
                type="text"
                autoComplete="family-name"
                placeholder="Last name"
                value={form.lastName}
                onChange={set('lastName')}
                className={`${inputBase} pl-11 pr-4 ${errors.lastName ? 'is-invalid' : ''}`}
                aria-invalid={!!errors.lastName}
                aria-describedby={errors.lastName ? 'lastName-error' : undefined}
              />
            </div>
            {err('lastName')}
          </div>
        </motion.div>

        <motion.div {...fieldAnim(3)}>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-navy">
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40" aria-hidden />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={set('email')}
              className={`${inputBase} pl-11 pr-4 ${errors.email ? 'is-invalid' : ''}`}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
          </div>
          {err('email')}
        </motion.div>

        <motion.div {...fieldAnim(4)}>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-navy">
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40" aria-hidden />
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={set('password')}
              className={`${inputBase} pl-11 pr-12 ${errors.password ? 'is-invalid' : ''}`}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? 'password-error' : undefined}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-ink/45 transition hover:bg-navy/5 hover:text-forest"
            >
              {showPassword ? <EyeOff className="h-4.5 w-4.5" aria-hidden /> : <Eye className="h-4.5 w-4.5" aria-hidden />}
            </button>
          </div>
          {err('password')}
        </motion.div>

        <motion.div {...fieldAnim(5)}>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-navy">
            Phone Number
          </label>
          <div className="relative flex items-stretch">
            <span className="flex items-center gap-1.5 rounded-l-xl border border-r-0 border-navy/15 bg-navy/5 px-4 text-sm font-medium text-navy">
              <Phone className="h-4 w-4 text-ink/50" aria-hidden />
              +91
            </span>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="98765 43210"
              maxLength={10}
              value={form.phone}
              onChange={(e) => set('phone')({ target: { value: e.target.value.replace(/\D/g, '') } })}
              className={`${inputBase} rounded-l-none pl-3 pr-4 ${errors.phone ? 'is-invalid' : ''}`}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
          </div>
          {err('phone')}
        </motion.div>

        <motion.div {...fieldAnim(6)} className="space-y-4 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-forest/25 transition hover:bg-navy hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Please wait…' : 'Create Account'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </button>

          <p className="text-center text-sm text-ink/60">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-sunset underline-offset-4 hover:text-[#d97706] hover:underline">
              Log In
            </Link>
          </p>
        </motion.div>
      </form>

      {status && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="mt-5 rounded-xl border border-sunset/40 bg-sunset/10 px-4 py-3 text-center text-xs font-medium text-navy"
        >
          {status}
        </motion.p>
      )}
    </div>
  );
}

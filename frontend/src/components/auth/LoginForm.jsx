import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail } from 'lucide-react';

// TODO: replace handleSubmit body with the real auth API call.
// Keep this function as the single integration point for backend login.
async function authenticate() {
  // TODO: call the backend — e.g. await api.post('/auth/login', credentials)
  throw new Error('Authentication integration pending');
}

const fieldAnim = (i) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.35 + i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
});

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // 'pending' message from API integration
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const next = {};
    if (!email.trim()) next.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Enter a valid email address.';
    if (!password) next.password = 'Password is required.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;
    setIsSubmitting(true);
    try {
      await authenticate({ email: email.trim(), password });
      // future: store token / redirect based on role returned by backend
    } catch {
      setStatus('Authentication integration is pending — the backend API is not connected yet.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md">
      <motion.div {...fieldAnim(0)} className="flex w-full justify-end">
        <Link
          to="/"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink/60 transition hover:text-forest"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
          Back to Home
        </Link>
      </motion.div>

      <motion.div {...fieldAnim(1)} className="mt-4 w-full text-center">
        <h1 className="font-serif text-4xl font-bold text-navy sm:text-[2.75rem]">Log In</h1>
        <div className="auth-underline mx-auto mt-3" aria-hidden />
        <p className="mt-4 text-sm text-ink/60">
          Welcome back — sign in to view your bookings and trips.
        </p>
      </motion.div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
        <motion.div {...fieldAnim(2)}>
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
              value={email}
              onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined })); }}
              className={`auth-input w-full rounded-xl border border-navy/15 bg-white py-3 pl-11 pr-4 text-sm text-ink placeholder:text-ink/35 ${errors.email ? 'is-invalid' : ''}`}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
          </div>
          {errors.email && (
            <p id="email-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.email}
            </p>
          )}
        </motion.div>

        <motion.div {...fieldAnim(3)}>
          <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-navy">
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink/40" aria-hidden />
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined })); }}
              className={`auth-input w-full rounded-xl border border-navy/15 bg-white py-3 pl-11 pr-12 text-sm text-ink placeholder:text-ink/35 ${errors.password ? 'is-invalid' : ''}`}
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
          {errors.password && (
            <p id="password-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {errors.password}
            </p>
          )}
        </motion.div>

        <motion.div {...fieldAnim(4)} className="space-y-4 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-forest/25 transition hover:bg-navy hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? 'Please wait…' : 'Log In'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </button>

          <Link
            to="/signup"
            className="flex w-full items-center justify-center rounded-full border-2 border-forest/70 px-7 py-3 text-sm font-semibold text-forest transition hover:border-forest hover:bg-forest/5 active:scale-[0.98]"
          >
            Create Account
          </Link>

          <p className="text-center text-sm text-ink/60">
            Don't have an account?{' '}
            <Link to="/signup" className="font-semibold text-sunset underline-offset-4 hover:text-[#d97706] hover:underline">
              Sign Up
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

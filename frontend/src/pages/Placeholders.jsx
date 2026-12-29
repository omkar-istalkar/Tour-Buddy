import { Link } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';
import Navbar from '../components/common/Navbar.jsx';
import Footer from '../components/common/Footer.jsx';

function Placeholder({ title, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar />
      <main className="flex flex-1 items-center justify-center px-5 pt-24 pb-16">
        <div className="w-full max-w-lg rounded-3xl border border-navy/10 bg-white p-10 text-center shadow-xl shadow-navy/5">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-sunset/10 text-sunset">
            <Construction className="h-7 w-7" aria-hidden />
          </span>
          <h1 className="mt-5 font-serif text-3xl font-bold text-navy">{title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-ink/60">
            {children ?? 'This page is coming soon as part of the TourBuddy build-out.'}
          </p>
          <Link
            to="/"
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-forest"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden />
            Back to Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function Packages() {
  return <Placeholder title="All Packages">Browse every curated TourBuddy package here once the catalogue page is built.</Placeholder>;
}

export function PackageDetails() {
  return <Placeholder title="Package Details">Detailed itinerary, inclusions and booking for this package will live here.</Placeholder>;
}

export function Login() {
  return <Placeholder title="Login">Sign in to access your bookings and saved trips. Authentication is not implemented yet.</Placeholder>;
}

export function Signup() {
  return <Placeholder title="Create Account">Join TourBuddy to book trips and manage your journeys. Registration is not implemented yet.</Placeholder>;
}

import Navbar from '../components/common/Navbar.jsx';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import SignupForm from '../components/auth/SignupForm.jsx';

export default function Signup() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar />
      <main className="flex-1">
        <AuthLayout>
          <SignupForm />
        </AuthLayout>
      </main>
      <footer className="py-6 text-center text-xs text-ink/50">
        © {new Date().getFullYear()} TourBuddy. All rights reserved.
      </footer>
    </div>
  );
}

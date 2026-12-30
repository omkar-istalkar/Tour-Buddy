import Navbar from '../components/common/Navbar.jsx';
import AuthLayout from '../components/auth/AuthLayout.jsx';
import LoginForm from '../components/auth/LoginForm.jsx';

export default function Login() {
  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Navbar />
      <main className="flex-1">
        <AuthLayout>
          <LoginForm />
        </AuthLayout>
      </main>
      <footer className="py-6 text-center text-xs text-ink/50">
        © {new Date().getFullYear()} TourBuddy. All rights reserved.
      </footer>
    </div>
  );
}

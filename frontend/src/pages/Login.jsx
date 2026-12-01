import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GlassCard, Button, Input } from "../components/ui";
import { useAuthStore } from "../store/authStore";

export default function Login() {
  const navigate = useNavigate();
  const login = useAuthStore((s) => s.login);

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/chat");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-margin-mobile">
      <GlassCard className="w-full max-w-md p-8">
        <h1 className="font-headline text-headline-md text-white mb-2">Welcome back</h1>
        <p className="text-on-surface-variant text-sm mb-6">
          Sign in to continue to Legal AI Chat Bot
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            required
          />
          <Input
            label="Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="••••••••"
            required
          />
          <div className="text-right">
            <Link to="/forgot-password" className="text-xs text-on-surface-variant hover:text-white transition-colors">
              Forgot password?
            </Link>
          </div>
          {error && <p className="text-error text-sm">{error}</p>}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <p className="text-on-surface-variant text-sm mt-6 text-center">
          Don't have an account?{" "}
          <Link to="/register" className="text-white font-semibold hover:underline">
            Sign up
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}
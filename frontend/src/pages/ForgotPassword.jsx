import { useState } from "react";
import { Link } from "react-router-dom";
import { GlassCard, Button, Input } from "../components/ui";
import { useAuthStore } from "../store/authStore";

export default function ForgotPassword() {
  const forgotPassword = useAuthStore((s) => s.forgotPassword);

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await forgotPassword(email);
      setMessage(res.message);
      setSubmitted(true);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-margin-mobile">
      <GlassCard className="w-full max-w-md p-8">
        <h1 className="font-headline text-headline-md text-white mb-2">Reset your password</h1>
        <p className="text-on-surface-variant text-sm mb-6">
          Enter your email and we'll send you a link to reset your password.
        </p>

        {submitted ? (
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <p className="text-sm text-on-surface">{message}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />

            {error && <p className="text-error text-sm">{error}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>
        )}

        <p className="text-on-surface-variant text-sm mt-6 text-center">
          Remembered your password?{" "}
          <Link to="/login" className="text-white font-semibold hover:underline">
            Back to Sign In
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}
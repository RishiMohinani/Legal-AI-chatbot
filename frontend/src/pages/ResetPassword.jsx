import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { GlassCard, Button, Input } from "../components/ui";
import { useAuthStore } from "../store/authStore";

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const resetPassword = useAuthStore((s) => s.resetPassword);

  const [form, setForm] = useState({ password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      await resetPassword(token, form.password);
      setSuccess(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Reset link is invalid or expired.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-margin-mobile">
      <GlassCard className="w-full max-w-md p-8">
        <h1 className="font-headline text-headline-md text-white mb-2">Set a new password</h1>
        <p className="text-on-surface-variant text-sm mb-6">
          Choose a strong new password for your account.
        </p>

        {success ? (
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <p className="text-sm text-on-surface">
              Password reset successful. Redirecting you to sign in...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="New Password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="At least 8 characters"
              required
              minLength={8}
            />
            <Input
              label="Confirm New Password"
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              required
              minLength={8}
            />

            {error && <p className="text-error text-sm">{error}</p>}

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Resetting..." : "Reset Password"}
            </Button>
          </form>
        )}

        <p className="text-on-surface-variant text-sm mt-6 text-center">
          <Link to="/login" className="text-white font-semibold hover:underline">
            Back to Sign In
          </Link>
        </p>
      </GlassCard>
    </div>
  );
}
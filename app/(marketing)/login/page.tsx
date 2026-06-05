"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [magicLinkSent, setMagicLinkSent] = useState(false);
  const [error, setError] = useState("");

  const supabase = createClient();

  async function handlePasswordLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      const role = data.user?.user_metadata?.role;
      router.push(role === "admin" ? "/admin" : "/portal");
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleMagicLink() {
    if (!email) {
      setError("Please enter your email address first.");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const { error: authError } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/api/auth/callback`,
        },
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      setMagicLinkSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (magicLinkSent) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4 py-20">
        <div className="w-full max-w-md">
          <div className="mb-8 flex justify-center">
            <Logo />
          </div>
          <div className="bcn-card p-8 text-center">
            <h2 className="text-lg font-semibold text-ink">Check your email</h2>
            <p className="mt-2 text-sm text-ink-muted">
              We sent a sign-in link to{" "}
              <strong className="text-ink">{email}</strong>. Click the link in
              the email to access your account.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[60vh] items-center justify-center px-4 py-20">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo />
        </div>
        <div className="bcn-card p-8">
          <div className="mb-6 text-center">
            <h1 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
              Welcome back
            </h1>
            <p className="mt-1.5 text-sm text-ink-muted">
              Sign in to your customer portal
            </p>
          </div>

          {error && (
            <div className="mb-4 rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-3 py-2 text-sm text-ink">
              {error}
            </div>
          )}

          <form onSubmit={handlePasswordLogin} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-ink-muted"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-3 py-2 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-patina focus:ring-2 focus:ring-[var(--color-surface2)]"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-ink-muted"
                >
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-patina hover:text-patina-hot"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-[var(--color-surface2)] bg-[var(--color-base)] px-3 py-2 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-patina focus:ring-2 focus:ring-[var(--color-surface2)]"
                placeholder="Your password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-patina w-full text-sm disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[var(--color-surface2)]" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-[var(--color-surface1)] px-3 text-xs text-ink-faint">
                or
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleMagicLink}
            disabled={loading}
            className="btn-ghost w-full text-sm disabled:opacity-50"
          >
            Send Magic Link
          </button>
        </div>
      </div>
    </div>
  );
}

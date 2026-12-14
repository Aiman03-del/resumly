"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { GENERIC_LOGIN_ERROR } from "@/lib/auth-errors";
import { safeRedirect } from "@/lib/safe-redirect";
import { Logo } from "@/components/logo";
import { PasswordInput } from "@/components/password-input";
import { toast } from "sonner";
import {
  AuthDivider,
  AuthShell,
  GoogleButton,
  authErrorClass,
  authInputClass,
  authLabelClass,
  authSubmitClass,
} from "../auth-ui";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const confirmationError = searchParams.get("error");
  const redirectTo = safeRedirect(searchParams.get("redirectTo"));
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (confirmationError === "confirmation_failed") {
      toast.error("Email confirmation failed", {
        description: "The link may have expired. Please sign up again.",
      });
    } else if (confirmationError === "oauth_failed") {
      toast.error("Google sign-in didn't finish", {
        description: "Please try again, or log in with your email and password.",
      });
    }
  }, [confirmationError]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      if (!response.ok) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null;
        setError(body?.error ?? GENERIC_LOGIN_ERROR);
        setLoading(false);
        return;
      }
    } catch {
      setError("We couldn't reach the server. Check your connection and try again.");
      setLoading(false);
      return;
    }

    window.dispatchEvent(new Event("resumly-auth-changed"));
    router.push(redirectTo);
    router.refresh();
  }

  return (
    <AuthShell
      eyebrow="WELCOME BACK"
      title="Log in to Resumly"
      subtitle="Pick up right where you left off — your resumes are waiting."
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-bold text-[#d92335] hover:underline">
            Sign up free
          </Link>
        </>
      }
    >
      <GoogleButton disabled={loading} />
      <AuthDivider />

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className={authLabelClass}>Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
            autoComplete="email"
            className={authInputClass}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="password" className={authLabelClass}>Password</label>
          <PasswordInput
            id="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            autoComplete="current-password"
            placeholder="Your password"
          />
        </div>

        {error && (
          <div role="alert" className={authErrorClass}>
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <button type="submit" disabled={loading} className={authSubmitClass}>
          {loading && <Loader2 size={17} className="animate-spin" />}
          {loading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </AuthShell>
  );
}

function LoginFallback() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-3 bg-[#f7f1e6]"
    >
      <Logo size={48} />
      <Loader2 size={20} className="animate-spin text-[#d92335]" />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginFallback />}>
      <LoginForm />
    </Suspense>
  );
}

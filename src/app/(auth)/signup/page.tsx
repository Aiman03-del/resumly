"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2, MailCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { PasswordInput } from "@/components/password-input";
import { PasswordStrengthMeter } from "@/components/password-strength-meter";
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

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [checkEmail, setCheckEmail] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setLoading(true);
    setError("");

    const supabase = createClient();
    const { data, error: signupError } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });

    if (signupError) {
      if (signupError.message.includes("User already registered")) {
        setError("An account with this email already exists. Try logging in instead.");
      } else if (signupError.message.includes("Password should be")) {
        setError("Password must be at least 6 characters.");
      } else {
        setError(signupError.message);
      }
      setLoading(false);
      return;
    }

    if (data.session) {
      toast.success("Account created");
      router.push("/dashboard");
      router.refresh();
    } else {
      setCheckEmail(true);
      setLoading(false);
    }
  }

  if (checkEmail) {
    return (
      <AuthShell
        eyebrow="ALMOST THERE"
        title="Check your email"
        subtitle="One click in that email and your account is ready."
        footer={
          <>
            Already confirmed?{" "}
            <Link href="/login" className="font-bold text-[#d92335] hover:underline">
              Log in
            </Link>
          </>
        }
      >
        <div className="flex flex-col items-center rounded-3xl bg-[#f7f1e6] px-5 py-7 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-[#f5a623] text-white">
            <MailCheck size={26} />
          </span>
          <p className="mt-4 text-[15px] leading-6 text-slate-600">
            We sent a confirmation link to{" "}
            <span className="font-bold break-all text-[#10132e]">{email}</span>. Click it to
            activate your account.
          </p>
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      eyebrow="FREE TO START"
      title="Create your account"
      subtitle="Start building a resume that gets you hired — no credit card needed."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-bold text-[#d92335] hover:underline">
            Log in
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
            autoComplete="new-password"
            placeholder="Create a password"
          />
          <PasswordStrengthMeter password={password} />
          <p className="mt-1.5 text-xs text-slate-500">
            At least 6 characters. The checklist is only a suggestion — it is not required.
          </p>
        </div>

        {error && (
          <div role="alert" className={authErrorClass}>
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        <button type="submit" disabled={loading} className={authSubmitClass}>
          {loading && <Loader2 size={17} className="animate-spin" />}
          {loading ? "Creating account..." : "Sign up free"}
        </button>
      </form>
    </AuthShell>
  );
}

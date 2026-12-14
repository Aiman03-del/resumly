"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "@/components/logo";
import { createClient } from "@/lib/supabase/client";

/** Shared V2 (cream / navy / red) pieces for the login and signup pages. */

export const authInputClass =
  "mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-[15px] text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10";

export const authLabelClass = "text-sm font-bold text-[#10132e]";

export function AuthShell({
  eyebrow,
  title,
  subtitle,
  children,
  footer,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="relative overflow-x-clip bg-[#f7f1e6] px-4 py-10 text-[#10132e] sm:px-6 sm:py-14">
      <div
        aria-hidden
        className="absolute -left-24 top-16 hidden size-64 rounded-full bg-[#f3e7d3] lg:block"
      />
      <div
        aria-hidden
        className="absolute -right-16 bottom-10 hidden size-48 rounded-full bg-[#f3e7d3] lg:block"
      />
      <div
        aria-hidden
        className="absolute right-[12%] top-10 hidden h-20 w-36 opacity-50 lg:block"
        style={{
          backgroundImage: "radial-gradient(#c9b896 1.5px, transparent 1.5px)",
          backgroundSize: "18px 18px",
        }}
      />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-[440px]"
      >
        <div className="rounded-[28px] border border-[#eadfce] bg-white p-6 shadow-[0_24px_60px_rgba(16,19,46,0.10)] sm:p-9">
          <Link href="/" aria-label="Resumly home" className="inline-flex items-center gap-2.5">
            <Logo size={40} priority />
            <span className="text-[22px] font-extrabold tracking-tight">Resumly</span>
            <span className="rounded-full bg-[#f6e8d2] px-3 py-1 text-xs font-extrabold text-[#d92335]">
              AI ✦
            </span>
          </Link>

          <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#f7f1e6] px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335]">
            <span className="size-2 rounded-full bg-[#d92335]" />
            {eyebrow}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight">{title}</h1>
          <p className="mt-2 text-[15px] leading-6 text-slate-500">{subtitle}</p>

          <div className="mt-7">{children}</div>
        </div>
        <p className="mt-5 text-center text-sm text-slate-500">{footer}</p>
      </motion.div>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <path
        fill="#FFC107"
        d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z"
      />
    </svg>
  );
}

/**
 * "Continue with Google" via Supabase OAuth. On success the browser leaves
 * for Google and comes back through /auth/callback. If the Google provider
 * is not enabled in Supabase yet, signInWithOAuth returns an error instead
 * of redirecting — surface a friendly toast and leave the email form usable.
 */
export function GoogleButton({ disabled = false }: { disabled?: boolean }) {
  const [loading, setLoading] = useState(false);

  async function handleGoogle() {
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: window.location.origin + "/auth/callback" },
      });
      if (error) {
        toast.error("Google sign-in isn't available yet", {
          description: "Please use your email and password for now.",
        });
        setLoading(false);
      }
      // No error: the browser is on its way to Google; keep the spinner.
    } catch {
      toast.error("Google sign-in isn't available yet", {
        description: "Please use your email and password for now.",
      });
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleGoogle}
      disabled={disabled || loading}
      className="flex w-full items-center justify-center gap-3 rounded-full border border-[#e4d8c3] bg-white px-5 py-3.5 text-[15px] font-bold text-[#10132e] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
    >
      {loading ? <Loader2 size={18} className="animate-spin" /> : <GoogleMark />}
      {loading ? "Redirecting to Google..." : "Continue with Google"}
    </button>
  );
}

export function AuthDivider() {
  return (
    <div className="my-6 flex items-center gap-3" aria-hidden="true">
      <span className="h-px flex-1 bg-[#eadfce]" />
      <span className="text-xs font-bold uppercase tracking-[0.12em] text-slate-400">
        or with email
      </span>
      <span className="h-px flex-1 bg-[#eadfce]" />
    </div>
  );
}

export const authSubmitClass =
  "flex w-full items-center justify-center gap-2 rounded-full bg-[#d92335] px-5 py-3.5 text-[15px] font-bold text-white shadow-[0_16px_35px_rgba(217,35,53,0.28)] transition hover:-translate-y-0.5 hover:bg-[#c31e30] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";

export const authErrorClass =
  "flex items-start gap-2 rounded-2xl border border-[#d92335]/25 bg-[#d92335]/5 px-4 py-3 text-sm font-medium text-[#b31b2b]";

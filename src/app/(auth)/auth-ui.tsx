"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Logo } from "@/components/logo";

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

export const authSubmitClass =
  "flex w-full items-center justify-center gap-2 rounded-full bg-[#d92335] px-5 py-3.5 text-[15px] font-bold text-white shadow-[0_16px_35px_rgba(217,35,53,0.28)] transition hover:-translate-y-0.5 hover:bg-[#c31e30] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0";

export const authErrorClass =
  "flex items-start gap-2 rounded-2xl border border-[#d92335]/25 bg-[#d92335]/5 px-4 py-3 text-sm font-medium text-[#b31b2b]";

import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Check,
  ChevronDown,
  Coins,
  FileCheck,
  Link2,
  Mail,
  Sparkles,
  Target,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { CREDIT_PACKS } from "@/lib/credit-packs";
import { AI_LIMITS, AI_FEATURE_LABELS, type AiRoute } from "@/lib/ai-limits";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Resumly is free to use. Buy AI credits once if you need more AI requests.",
};

const FREE_FEATURES = [
  "10 resume templates",
  "Custom colors and section order",
  "Profile photo upload",
  "Download as PDF",
  "Share with a public link",
  "Free daily AI requests",
];

const PACK_FEATURES = [
  "Works with every AI feature",
  "Credits never expire",
  "One-time payment, no subscription",
];

const AI_ICONS: Record<AiRoute, LucideIcon> = {
  polish: Sparkles,
  ats: FileCheck,
  "job-match": Target,
  "cover-letter": Mail,
  "project-link": Link2,
};

const AI_ROUTES = Object.keys(AI_LIMITS) as AiRoute[];

const STEPS = [
  {
    icon: CalendarClock,
    title: "Use your free daily limit",
    text: "Every AI feature has a free limit that resets each day.",
  },
  {
    icon: Zap,
    title: "Credits take over",
    text: "Once you pass a limit, each extra AI request uses 1 credit.",
  },
  {
    icon: Coins,
    title: "They never expire",
    text: "Buy once and use your credits whenever you need them.",
  },
];

const FAQS = [
  {
    q: "Do I need credits to build or download a resume?",
    a: "No. Building resumes, using templates and downloading PDFs is always free. Credits are only used for AI requests after you pass the free daily limit.",
  },
  {
    q: "Do credits expire?",
    a: "No. Your credits stay in your account until you use them.",
  },
  {
    q: "Which payment methods can I use?",
    a: "You can pay in BDT with bKash, Nagad or a card, or in USD with a card or PayPal.",
  },
  {
    q: "Is this a subscription?",
    a: "No. Every pack is a one-time payment. Nothing renews automatically.",
  },
];

const basePerCredit = CREDIT_PACKS[0].priceBdt / CREDIT_PACKS[0].credits;

export default function PricingPage() {
  return (
    <div className="overflow-x-clip bg-[#f7f1e6] text-[#10132e]">
      <div className="mx-auto max-w-[1300px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
            <span className="size-2 rounded-full bg-[#d92335]" />
            SIMPLE PRICING
          </span>
          <h1 className="mt-6 text-[42px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
            Free to build.{" "}
            <span className="relative inline-block text-[#d92335]">
              Pay only for extra AI.
              <span
                aria-hidden
                className="absolute -bottom-1.5 left-0 h-[5px] w-full rounded-full bg-[#f5a623]"
              />
            </span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-500">
            Everything you need to make a great resume is free. If you use AI a
            lot, grab a credit pack once and keep it — credits never expire.
          </p>
        </div>

        <div className="mb-20 grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)]">
            <p className="text-sm font-extrabold tracking-wide text-slate-500">FREE</p>
            <div className="mb-1 mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold tracking-tight">$0</span>
            </div>
            <p className="mb-6 text-sm text-slate-500">Forever, no card needed.</p>

            <ul className="mb-8 space-y-3 text-sm">
              {FREE_FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#f3e7d3] text-[#d92335]">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <Link
              href="/builder/new"
              className="mt-auto block rounded-full border border-[#e4d8c3] bg-[#f7f1e6] px-5 py-3 text-center text-sm font-bold transition hover:bg-[#f3e7d3]"
            >
              Get started
            </Link>
          </div>

          {CREDIT_PACKS.map((pack) => {
            const popular = pack.id === "standard";
            const perCredit = pack.priceBdt / pack.credits;
            const savings = Math.round((1 - perCredit / basePerCredit) * 100);

            return (
              <div
                key={pack.id}
                className={`relative flex flex-col rounded-[28px] p-7 ${
                  popular
                    ? "bg-[#10132e] text-white shadow-[0_28px_60px_rgba(16,19,46,0.3)] lg:-translate-y-2"
                    : "bg-white shadow-[0_20px_50px_rgba(16,19,46,0.07)]"
                }`}
              >
                {popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#f5a623] px-3.5 py-1 text-xs font-extrabold text-[#10132e]">
                    Most popular
                  </span>
                )}

                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`text-sm font-extrabold tracking-wide ${
                      popular ? "text-[#f5a623]" : "text-[#d92335]"
                    }`}
                  >
                    {pack.label.toUpperCase()}
                  </p>
                  {savings > 0 && (
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        popular ? "bg-white/10 text-white" : "bg-[#f3e7d3] text-[#10132e]"
                      }`}
                    >
                      Save {savings}%
                    </span>
                  )}
                </div>

                <div className="mb-1 mt-3 flex flex-wrap items-baseline gap-1">
                  <span className="text-4xl font-extrabold tracking-tight">৳{pack.priceBdt}</span>
                </div>
                <p className={`mb-1 text-sm ${popular ? "text-white/60" : "text-slate-500"}`}>
                  or ${pack.priceUsd} USD
                </p>
                <p className={`mb-6 text-xs ${popular ? "text-white/45" : "text-slate-400"}`}>
                  ৳{perCredit.toFixed(2)} per credit
                </p>

                <div className={`mb-6 rounded-2xl px-4 py-3 ${popular ? "bg-white/10" : "bg-[#f3e7d3]"}`}>
                  <p className="text-2xl font-extrabold leading-none">{pack.credits}</p>
                  <p className={`mt-1 text-xs ${popular ? "text-white/60" : "text-slate-500"}`}>
                    AI credits
                  </p>
                </div>

                <ul className="mb-8 space-y-3 text-sm">
                  {PACK_FEATURES.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
                          popular ? "bg-white/10 text-[#f5a623]" : "bg-[#f3e7d3] text-[#d92335]"
                        }`}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/settings?tab=usage"
                  className={`mt-auto block rounded-full px-5 py-3 text-center text-sm font-bold transition ${
                    popular
                      ? "bg-[#d92335] text-white hover:bg-[#c31e30]"
                      : "border border-[#e4d8c3] bg-[#f7f1e6] hover:bg-[#f3e7d3]"
                  }`}
                >
                  Buy {pack.label}
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mb-20">
          <h2 className="mb-10 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
            How credits work
          </h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {STEPS.map((step, index) => (
              <div
                key={step.title}
                className="rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)]"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-[#10132e] text-white">
                    <step.icon size={26} />
                  </span>
                  <span className="text-xs font-extrabold tracking-[0.12em] text-slate-400">
                    STEP {index + 1}
                  </span>
                </div>
                <p className="mb-1.5 text-lg font-extrabold tracking-tight">{step.title}</p>
                <p className="leading-7 text-slate-500">{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-20">
          <div className="mb-10 text-center">
            <h2 className="mb-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Free daily AI limits
            </h2>
            <p className="text-slate-500">Included with every account, reset every day.</p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {AI_ROUTES.map((route) => {
              const Icon = AI_ICONS[route];
              return (
                <div
                  key={route}
                  className="rounded-[28px] bg-white p-5 text-center shadow-[0_20px_50px_rgba(16,19,46,0.07)]"
                >
                  <span className="mx-auto mb-3 flex size-11 items-center justify-center rounded-2xl bg-[#f3e7d3] text-[#d92335]">
                    <Icon size={19} />
                  </span>
                  <p className="text-2xl font-extrabold">{AI_LIMITS[route]}</p>
                  <p className="mb-2 text-xs text-slate-400">per day</p>
                  <p className="text-sm font-bold">{AI_FEATURE_LABELS[route]}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mx-auto mb-20 max-w-2xl">
          <h2 className="mb-8 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
            Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((item) => (
              <details
                key={item.q}
                className="group rounded-[20px] bg-white shadow-[0_14px_35px_rgba(16,19,46,0.05)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-bold [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <ChevronDown
                    size={18}
                    className="shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                  />
                </summary>
                <p className="px-6 pb-5 leading-7 text-slate-500">{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-[#10132e] px-7 py-10 text-white shadow-[0_30px_70px_rgba(16,19,46,0.28)] sm:px-10 lg:px-12">
          <div className="min-w-0">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Start with the free plan
            </h2>
            <p className="mt-2 max-w-md text-white/60">
              Build your resume today. Add credits later only if you need more
              AI help.
            </p>
          </div>
          <Link
            href="/builder/new"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d92335] px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
          >
            Start Building — Free
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}

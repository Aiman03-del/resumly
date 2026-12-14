"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Download,
  LayoutTemplate,
  Sparkles,
  Target,
  WandSparkles,
} from "lucide-react";

const NAVY = "#10132e";
const RED = "#d92335";

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ResumeCard() {
  const reduce = useReducedMotion();
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
      <div
        aria-hidden
        className="absolute inset-x-6 top-8 bottom-[-18px] rotate-[2.5deg] rounded-[28px] bg-[#10132e] shadow-2xl sm:inset-x-10"
      />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 36, rotate: 1.5 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: 2.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[24px] bg-white shadow-[0_35px_80px_rgba(16,19,46,0.22)]"
      >
        <div className="flex items-center gap-4 bg-[#10132e] px-6 py-6 text-white sm:px-8">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#f5a623] text-lg font-extrabold sm:size-16">
            AS
          </div>
          <div className="min-w-0">
            <p className="truncate text-xl font-extrabold tracking-tight sm:text-2xl">
              Aiman Uddin Siam
            </p>
            <p className="mt-0.5 text-sm text-white/75">
              Frontend Developer · Chattogram
            </p>
            <p className="mt-1 truncate text-xs text-white/50">
              aiman.dev · GitHub · LinkedIn
            </p>
          </div>
        </div>

        <div className="space-y-5 px-6 py-6 text-left sm:px-8 sm:py-7">
          <section>
            <h3 className="border-b border-[#eadfce] pb-1.5 text-[11px] font-extrabold tracking-[0.14em] text-[#d92335]">
              SUMMARY
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Frontend developer building fast, polished React &amp; Next.js
              products for international clients.
            </p>
          </section>

          <section>
            <h3 className="border-b border-[#eadfce] pb-1.5 text-[11px] font-extrabold tracking-[0.14em] text-[#d92335]">
              EXPERIENCE
            </h3>
            <div className="mt-2 flex items-baseline justify-between gap-3">
              <p className="text-sm font-bold text-[#10132e] sm:text-[15px]">
                Web Developer Intern — Growthly IT
              </p>
              <span className="shrink-0 text-xs text-slate-400">2025–26</span>
            </div>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-[13px] leading-5 text-slate-500 marker:text-slate-300">
              <li>Shipped production interfaces used by clients in 3 countries</li>
              <li>Cut page load time 38% with image &amp; bundle optimisation</li>
              <li>Built reusable component library across 6 projects</li>
            </ul>
          </section>

          <section>
            <h3 className="border-b border-[#eadfce] pb-1.5 text-[11px] font-extrabold tracking-[0.14em] text-[#d92335]">
              SELECTED PROJECTS
            </h3>
            <p className="mt-2 text-[13px] leading-5 text-slate-500">
              FreshHire — fresher-only job board · CineOrbit — movie discovery{" "}
              <br className="hidden sm:block" />
              Falcon Warriors — eFootball tournaments · Wavvy — music streaming
            </p>
          </section>

          <div className="flex flex-wrap gap-2 border-t border-[#eadfce] pt-4">
            {["React", "Next.js", "TypeScript", "Tailwind", "Supabase"].map(
              (skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-[#f3e7d3] px-3 py-1 text-xs font-semibold text-[#10132e]"
                >
                  {skill}
                </span>
              ),
            )}
          </div>
          <p className="text-[13px] font-semibold text-[#10132e]">
            HSC, Humanities — Chattogram Board
          </p>
        </div>
      </motion.div>

      <motion.div
        animate={reduce ? undefined : { y: [0, -9, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 -mt-10 ml-2 w-fit sm:absolute sm:-left-10 sm:bottom-24 sm:ml-0 sm:mt-0"
      >
        <Link
          href="/ats-checker"
          className="flex items-center gap-3 rounded-3xl bg-white p-4 shadow-[0_24px_55px_rgba(16,19,46,0.2)] transition hover:-translate-y-0.5 sm:p-5"
        >
          <div className="flex size-[68px] items-center justify-center rounded-full bg-[#f3e7d3] text-[#10132e] sm:size-[76px]">
            <Target size={30} />
          </div>
          <div>
            <p className="text-[10px] font-bold tracking-[0.12em] text-slate-400">ATS CHECKER</p>
            <p className="mt-0.5 font-extrabold text-[#10132e]">Score your resume</p>
            <p className="mt-0.5 flex items-center gap-1 text-sm font-bold text-[#079669]">
              <Check size={15} strokeWidth={3} /> Free, no sign-up
            </p>
          </div>
        </Link>
      </motion.div>

      <motion.div
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        className="relative z-10 ml-auto -mt-6 w-[240px] max-w-[85%] rounded-3xl bg-[#10132e] p-5 text-white shadow-[0_28px_60px_rgba(16,19,46,0.35)] sm:absolute sm:-bottom-8 sm:-right-4 sm:mt-0 sm:w-[280px]"
      >
        <p className="flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.14em] text-[#f5a623]">
          <Sparkles size={12} /> AI POLISH
        </p>
        <p className="mt-2 font-bold">“Led redesign, +32% signups”</p>
        <p className="mt-1 text-xs text-white/55">Stronger verb · quantified result</p>
      </motion.div>
    </div>
  );
}

const bars = [
  { label: "Keywords", value: 92, color: "#079669" },
  { label: "Formatting", value: 88, color: "#2563eb" },
  { label: "Sections", value: 96, color: "#7c3aed" },
];

const templates = [
  { name: "Modern", color: NAVY },
  { name: "Creative", color: RED },
  { name: "Classic", color: "#07838a" },
  { name: "Minimal", color: "#f5a623" },
];

export function HomeV2() {
  const reduce = useReducedMotion();
  return (
    <div className="overflow-x-clip bg-[#f7f1e6] text-[#10132e]">
      {/* Hero */}
      <section className="relative">
        <div
          aria-hidden
          className="absolute left-[46%] top-10 hidden h-24 w-44 opacity-50 lg:block"
          style={{
            backgroundImage: "radial-gradient(#c9b896 1.5px, transparent 1.5px)",
            backgroundSize: "18px 18px",
          }}
        />
        <div className="mx-auto grid max-w-[1300px] items-center gap-16 px-5 pb-24 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:px-12 lg:pb-28 lg:pt-20">
          <div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 2.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
                <span className="size-2 rounded-full bg-[#d92335]" />
                AI-POWERED RESUME BUILDER
              </span>
              <h1 className="mt-6 text-[52px] font-extrabold leading-[0.98] tracking-[-0.035em] sm:text-7xl lg:text-[82px]">
                Build a resume
                <br />
                that gets you
                <br />
                <span className="relative inline-block text-[#d92335]">
                  hired.
                  <motion.span
                    aria-hidden
                    initial={reduce ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, delay: 3.25 }}
                    className="absolute -bottom-2 left-0 h-[6px] w-full origin-left rounded-full bg-[#f5a623]"
                  />
                </span>
              </h1>
              <p className="mt-8 max-w-[560px] text-lg leading-8 text-slate-500">
                Designer templates, AI-polished bullets and a free ATS check —
                everything you need to turn experience into a resume you can
                send with confidence.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/builder/new"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#d92335] px-7 py-4 font-bold text-white shadow-[0_16px_35px_rgba(217,35,53,0.3)] transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
                >
                  Create my resume
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/templates"
                  className="inline-flex items-center gap-2 rounded-full border border-[#e4d8c3] bg-white px-7 py-4 font-bold text-[#10132e] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="size-1.5 rounded-full bg-[#10132e]" />
                  See templates
                </Link>
              </div>

              <ul className="mt-9 flex flex-wrap gap-2.5">
                {[
                  { icon: LayoutTemplate, label: "10 ATS-friendly templates", href: "/templates" },
                  { icon: Target, label: "Free ATS checker", href: "/ats-checker" },
                  { icon: WandSparkles, label: "AI bullet polish", href: "#features" },
                ].map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-[#10132e] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                    >
                      <item.icon size={16} className="text-[#d92335]" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm font-bold">
                {["Free to start", "No credit card", "PDF export"].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={16} strokeWidth={3} /> {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="pb-10 lg:pb-6">
            <ResumeCard />
          </div>
        </div>
      </section>

      {/* What's inside strip */}
      <section className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="rounded-[28px] bg-white px-6 py-7 shadow-[0_18px_45px_rgba(16,19,46,0.07)] sm:px-10">
            <p className="text-center text-[11px] font-extrabold tracking-[0.16em] text-slate-400">
              WHAT&apos;S INSIDE RESUMLY
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-xl font-extrabold text-slate-400 sm:justify-between sm:px-4">
              {[
                { label: "10 templates", href: "/templates" },
                { label: "AI polish", href: "#features" },
                { label: "ATS Checker", href: "/ats-checker" },
                { label: "Job match", href: "#features" },
                { label: "Cover letters", href: "#features" },
                { label: "PDF export", href: "#features" },
              ].map((item) => (
                <Link key={item.label} href={item.href} className="transition hover:text-[#10132e]">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-[1300px] scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid items-end gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[56px]">
              Everything you need
              <br />
              <span className="text-[#d92335]">to get hired</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-md text-lg leading-8 text-slate-500 lg:ml-auto">
              One calm workspace for writing, design, ATS checks and export — no
              blank-page panic.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(16,19,46,0.12)] sm:p-9">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-[#d92335] text-white">
                <WandSparkles size={26} />
              </div>
              <h3 className="mt-6 text-2xl font-extrabold">AI Polishing</h3>
              <p className="mt-2 leading-7 text-slate-500">
                Turn rough bullets into strong, quantified achievements — in your
                voice, not a robot&apos;s.
              </p>
              <div className="mt-10 flex items-stretch gap-3">
                <div className="flex-1 rounded-2xl bg-[#f6e8d2] p-4">
                  <p className="text-[10px] font-extrabold tracking-widest text-slate-400">BEFORE</p>
                  <p className="mt-2 text-sm text-slate-500">“Made website pages”</p>
                </div>
                <ArrowRight className="my-auto shrink-0 text-[#d92335]" size={22} />
                <div className="flex-1 rounded-2xl bg-[#10132e] p-4 text-white">
                  <p className="flex items-center gap-1 text-[10px] font-extrabold tracking-widest text-[#f5a623]">
                    AFTER <Sparkles size={11} />
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-5">
                    “Shipped 12 pages, +32% signups”
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <article id="ats" className="h-full scroll-mt-28 rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(16,19,46,0.12)] sm:p-9">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-[#10132e] text-white">
                <Target size={26} />
              </div>
              <h3 className="mt-6 text-2xl font-extrabold">ATS Checker</h3>
              <p className="mt-2 leading-7 text-slate-500">
                Paste your resume, get a score out of 100 and a fix list in
                priority order — free, no sign-up, and your text stays in your
                browser.
              </p>
              <p className="mt-8 text-[10px] font-extrabold tracking-[0.14em] text-slate-400">
                EXAMPLE BREAKDOWN
              </p>
              <div className="mt-4 space-y-5">
                {bars.map((bar, i) => (
                  <div key={bar.label} className="grid grid-cols-[86px_1fr_42px] items-center gap-3 text-sm">
                    <span className="font-semibold">{bar.label}</span>
                    <span className="h-2.5 overflow-hidden rounded-full bg-[#f3e7d3]">
                      <motion.span
                        initial={reduce ? false : { width: 0 }}
                        whileInView={{ width: `${bar.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.15, ease: "easeOut" }}
                        className="block h-full rounded-full"
                        style={{ backgroundColor: bar.color, width: reduce ? `${bar.value}%` : undefined }}
                      />
                    </span>
                    <span className="text-right font-bold">{bar.value}%</span>
                  </div>
                ))}
              </div>
              <Link
                href="/ats-checker"
                className="group mt-8 inline-flex items-center gap-2 font-bold text-[#d92335]"
              >
                Try the free ATS Checker
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            {
              icon: LayoutTemplate,
              color: "#7c3aed",
              title: "10 Pro Templates",
              text: "Modern, Classic, Bold, Elegant and more — all ATS-safe.",
            },
            {
              icon: Download,
              color: "#07838a",
              title: "Instant PDF",
              text: "PDF, PNG and JPG export in one click, ready to send.",
            },
            {
              icon: Sparkles,
              color: "#f5a623",
              title: "Job Match",
              text: "Paste a job post and tailor keywords automatically.",
            },
          ].map((feature, i) => (
            <Reveal key={feature.title} delay={i * 0.08}>
              <article className="h-full rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(16,19,46,0.12)] sm:p-8">
                <div
                  className="flex size-14 items-center justify-center rounded-2xl text-white"
                  style={{ backgroundColor: feature.color }}
                >
                  <feature.icon size={26} />
                </div>
                <h3 className="mt-6 text-[22px] font-extrabold">{feature.title}</h3>
                <p className="mt-2 leading-7 text-slate-500">{feature.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Templates */}
      <section className="bg-[#10132e] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1300px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-start justify-between gap-8">
            <Reveal>
              <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[54px]">
                Templates that look
                <br />
                <span className="text-[#f5a623]">designed, not generated.</span>
              </h2>
              <p className="mt-4 text-lg text-white/60">
                Every layout is hand-tuned for readability, hierarchy and ATS parsing.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                href="/templates"
                className="group inline-flex items-center gap-2 rounded-full bg-[#d92335] px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
              >
                Browse all 10
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {templates.map((template, i) => (
              <Reveal key={template.name} delay={i * 0.08}>
                <Link
                  href="/templates"
                  className="group block overflow-hidden rounded-[22px] bg-white text-[#10132e] shadow-2xl transition duration-300 hover:-translate-y-2"
                >
                  <div
                    className="flex items-center gap-3 px-5 py-4 text-white"
                    style={{ backgroundColor: template.color }}
                  >
                    <span className="size-9 rounded-full bg-white" />
                    <span>
                      <span className="block text-sm font-extrabold">Your Name</span>
                      <span className="block text-[11px] text-white/75">Product Designer</span>
                    </span>
                  </div>
                  <div className="p-5">
                    <p className="font-extrabold">{template.name}</p>
                    <div className="mt-4 space-y-3" aria-hidden>
                      {[100, 82, 94, 68, 88, 76].map((width, line) => (
                        <span
                          key={line}
                          className="block h-2.5 rounded-full bg-[#f0e2cb] transition-all duration-500 group-hover:bg-[#e8d3ae]"
                          style={{ width: `${width}%` }}
                        />
                      ))}
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1 rounded-full bg-[#f3e7d3] px-3 py-1.5 text-xs font-bold text-[#07834f]">
                      ATS-safe <Check size={13} strokeWidth={3} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Steps + proof */}
      <section className="mx-auto max-w-[1300px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
        <Reveal>
          <h2 className="text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[54px]">
            From blank page to
            <br />
            <span className="text-[#d92335]">interview-ready</span>
          </h2>
        </Reveal>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <div aria-hidden className="absolute left-[12%] right-[4%] top-8 hidden h-0.5 bg-[#ddcfb6] md:block" />
          {[
            ["1", NAVY, "Pick a template", "Start from a designer layout that fits your field."],
            ["2", RED, "Add your story", "AI helps you write stronger, quantified bullets."],
            ["3", NAVY, "Download & apply", "Check your ATS score, export PDF, send with confidence."],
          ].map(([number, color, title, text], i) => (
            <Reveal key={number} delay={i * 0.1} className="relative">
              <div
                className="relative z-10 flex size-16 items-center justify-center rounded-full text-2xl font-extrabold text-white shadow-lg"
                style={{ backgroundColor: color }}
              >
                {number}
              </div>
              <h3 className="mt-6 text-[22px] font-extrabold">{title}</h3>
              <p className="mt-2 max-w-sm leading-7 text-slate-500">{text}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-[1.55fr_1fr]">
          <Reveal>
            <article className="flex h-full flex-col rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)] sm:p-9">
              <p className="text-[11px] font-extrabold tracking-[0.16em] text-[#d92335]">
                HOW THE ATS CHECK WORKS
              </p>
              <h3 className="mt-4 text-xl font-bold leading-8 sm:text-[22px]">
                Paste your resume and we score what applicant systems actually
                look for — then tell you what to fix first.
              </h3>
              <ul className="mt-5 grid gap-x-8 gap-y-3 text-[15px] font-semibold text-slate-600 sm:grid-cols-2">
                {[
                  "Contact details found",
                  "Clear section headings",
                  "Action verbs & numbers",
                  "Weak phrases flagged",
                  "Keyword match vs the job post",
                  "Length & bullet points",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check size={16} strokeWidth={3} className="shrink-0 text-[#079669]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/ats-checker"
                className="group mt-auto inline-flex items-center gap-2 pt-8 font-bold text-[#d92335]"
              >
                Check my resume free
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-[28px] bg-[#d92335] p-7 text-white shadow-[0_24px_55px_rgba(217,35,53,0.28)] sm:p-9">
              <p className="text-5xl font-extrabold tracking-tight">Free</p>
              <p className="mt-2 text-white/80">
                ATS checker with no sign-up — your text never leaves your browser
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/35 pt-6">
                <div>
                  <p className="text-2xl font-extrabold">10</p>
                  <p className="mt-1 text-sm text-white/75">ATS-friendly templates</p>
                </div>
                <div>
                  <p className="text-2xl font-extrabold">PDF</p>
                  <p className="mt-1 text-sm text-white/75">plus PNG &amp; JPG export</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-[#10132e] px-7 py-10 text-white shadow-[0_30px_70px_rgba(16,19,46,0.28)] sm:px-10 lg:px-12">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to build your resume?
              </h2>
              <p className="mt-2 text-white/60">
                Free to start. No credit card. Yours to download.
              </p>
            </div>
            <Link
              href="/builder/new"
              className="group inline-flex items-center gap-2 rounded-full bg-[#d92335] px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
            >
              Start building
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

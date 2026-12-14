import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Resumly and why we built an AI-assisted resume builder that keeps you in control.",
};

const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Framer Motion",
  "Supabase",
  "ImageKit",
  "OpenAI",
];

const PRINCIPLES = [
  {
    title: "You stay in control",
    text: "AI suggests wording; you decide what goes in. Every line of your resume is editable, always.",
  },
  {
    title: "Free means free",
    text: "Templates, building and PDF download cost nothing. Credits only cover extra AI requests.",
  },
  {
    title: "Built for real applications",
    text: "Clean layouts and an ATS check, so your resume reads well to both people and hiring software.",
  },
];

export default function AboutPage() {
  return (
    <div className="overflow-x-clip bg-[#f7f1e6] text-[#10132e]">
      <section className="mx-auto max-w-[1300px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
          <span className="size-2 rounded-full bg-[#d92335]" />
          ABOUT RESUMLY
        </span>
        <h1 className="mt-6 max-w-3xl text-[42px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
          A resume builder that{" "}
          <span className="relative inline-block text-[#d92335]">
            keeps you in control.
            <span
              aria-hidden
              className="absolute -bottom-1.5 left-0 h-[5px] w-full rounded-full bg-[#f5a623]"
            />
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
          Resumly helps you build a clean, professional resume in minutes. Pick
          a template, add your details, polish the wording with AI help, check
          it against ATS systems, then download or share the result.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PRINCIPLES.map((principle) => (
            <article
              key={principle.title}
              className="rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)] sm:p-8"
            >
              <h2 className="text-[22px] font-extrabold tracking-tight">{principle.title}</h2>
              <p className="mt-2 leading-7 text-slate-500">{principle.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <article className="rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)] sm:p-8">
            <p className="mb-5 text-[11px] font-extrabold tracking-[0.14em] text-[#d92335]">
              BUILT BY
            </p>
            <div className="mb-4 flex items-center gap-4">
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#f5a623] text-base font-extrabold text-[#10132e]">
                AS
              </span>
              <div className="min-w-0">
                <h2 className="text-lg font-extrabold tracking-tight">Aiman Uddin Siam</h2>
                <p className="text-sm text-slate-500">Frontend Developer · Chattogram</p>
              </div>
            </div>
            <p className="mb-6 leading-7 text-slate-500">
              Resumly was designed and built solo by Siam, a frontend developer
              building fast, polished React and Next.js products.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://aiman-uddin.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#d92335] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#c31e30]"
              >
                Portfolio <ExternalLink size={14} />
              </a>
              <a
                href="https://github.com/Aiman03-del"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e4d8c3] bg-[#f7f1e6] px-5 py-2.5 text-sm font-bold transition hover:bg-[#f3e7d3]"
              >
                GitHub <ExternalLink size={14} />
              </a>
            </div>
          </article>

          <article className="rounded-[28px] bg-[#10132e] p-7 text-white shadow-[0_28px_60px_rgba(16,19,46,0.3)] sm:p-8">
            <p className="mb-5 text-[11px] font-extrabold tracking-[0.14em] text-[#f5a623]">
              BUILT WITH
            </p>
            <div className="flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white/10 px-3.5 py-1.5 text-sm font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>
            <p className="mt-6 leading-7 text-white/60">
              Your account and resumes are stored in Supabase. AI features send
              only the text needed for that request — see the{" "}
              <Link href="/privacy" className="font-bold text-white underline underline-offset-4">
                Privacy Policy
              </Link>{" "}
              for the plain-English details.
            </p>
          </article>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-[#10132e] px-7 py-10 text-white shadow-[0_30px_70px_rgba(16,19,46,0.28)] sm:px-10 lg:px-12">
          <div className="min-w-0">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to build yours?
            </h2>
            <p className="mt-2 text-white/60">
              Free to start, finished in minutes, yours to download.
            </p>
          </div>
          <Link
            href="/builder/new"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d92335] px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
          >
            Create your resume
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}

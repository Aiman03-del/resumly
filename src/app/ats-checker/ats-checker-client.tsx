"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Briefcase,
  Check,
  FileText,
  Target,
} from "lucide-react";
import {
  analyzeResumeText,
  type AtsAnalysis,
  type AtsSeverity,
} from "@/lib/ats-score";

const SAMPLE_RESUME = `Alex Rahman
Frontend Developer — Dhaka, Bangladesh
alex.rahman@example.com · +880 1712-345678 · linkedin.com/in/alexrahman · github.com/alexrahman

Summary
Frontend developer with 3 years of experience building React and Next.js products for international clients. I specialise in accessible, responsive interfaces, performance optimisation and clean component architecture, and I care about measurable results: faster pages, higher conversion and fewer support tickets. Strong communication and problem solving skills, comfortable working directly with designers, product managers and clients in different time zones.

Experience
Frontend Developer — WebStudio Ltd, 2023–Present
• Built 14 production pages in React and TypeScript used by 40,000 monthly visitors
• Cut page load time 38% by optimising images, splitting bundles and lazy-loading below-the-fold sections
• Led a redesign that increased signups 32% in the first month after launch
• Mentored 3 junior developers and reviewed more than 120 pull requests
• Delivered a shared component library of 45 components reused across 6 client projects
• Improved SEO basics across client sites, lifting organic traffic 27% in one quarter
• Reduced form abandonment 18% by rebuilding checkout steps with clearer validation messages
• Partnered with designers on a design system that cut new-page build time from 3 days to 1 day
• Presented sprint demos to clients every 2 weeks and turned feedback into shipped improvements

Web Developer Intern — TechLab, 2022–2023
• Shipped 6 client websites with Next.js and Tailwind CSS, from Figma designs to production
• Improved Lighthouse performance scores from 61 to 94 across client sites
• Automated image resizing and compression, saving the team 5 hours every week
• Wrote documentation and onboarding guides used by 8 new team members
• Resolved 90+ front-end bugs reported by clients and the QA team

Projects
JobBoard — a job listing site for fresh graduates with search, filters and saved jobs, built with Next.js, TypeScript and Tailwind CSS. Reached 2,500 registered users in the first 3 months.
ShopLite — a small e-commerce front end with cart, checkout and order tracking, integrated with REST APIs for products, payments and delivery status updates. Handles 300+ orders a month for a local retailer with cash-on-delivery and mobile banking options.

Skills
React, Next.js, TypeScript, JavaScript, Tailwind CSS, HTML, CSS, Git, REST APIs, Figma, Responsive Design, Accessibility, SEO, Communication, Problem Solving

Education
BSc in Computer Science — University of Dhaka, 2018–2022
Relevant coursework: data structures, databases, software engineering, human-computer interaction.`;

const SAMPLE_JOB = `We are hiring a Frontend Developer with strong React, Next.js and TypeScript experience. You will build accessible, responsive interfaces with Tailwind CSS, integrate REST APIs and GraphQL, and write tests with Jest. Experience with performance optimisation, SEO and CI/CD pipelines is preferred. Strong communication and problem solving skills are required.`;

const severityStyle: Record<AtsSeverity, string> = {
  high: "bg-[#d92335]/10 text-[#d92335]",
  medium: "bg-[#f5a623]/15 text-[#9a6206]",
  low: "bg-[#f3e7d3] text-[#5b5e78]",
};

function scoreColor(score: number): string {
  if (score >= 70) return "#079669";
  if (score >= 50) return "#f5a623";
  return "#d92335";
}

function ScoreRing({ score }: { score: number }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative size-32 shrink-0" role="img" aria-label={`ATS score ${score} out of 100`}>
      <svg viewBox="0 0 120 120" className="size-full -rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="10" stroke="#f3e7d3" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          stroke={scoreColor(score)}
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - score / 100)}
          className="transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-extrabold leading-none text-[#10132e]">{score}</span>
        <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
          out of 100
        </span>
      </div>
    </div>
  );
}

export function AtsCheckerClient() {
  const [resume, setResume] = useState("");
  const [job, setJob] = useState("");
  const [result, setResult] = useState<AtsAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const resumeWords = useMemo(
    () => (resume.trim() ? resume.trim().split(/\s+/).length : 0),
    [resume],
  );

  function analyze(resumeText: string, jobText: string) {
    if (resumeText.trim().split(/\s+/).filter(Boolean).length < 20) {
      setError("Paste your full resume text first (at least a few lines), or try the sample below.");
      setResult(null);
      return;
    }
    setError(null);
    setResult(analyzeResumeText(resumeText, jobText));
    // On mobile the result sits below the form — bring it into view.
    requestAnimationFrame(() => {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function useSample() {
    setResume(SAMPLE_RESUME);
    setJob(SAMPLE_JOB);
    analyze(SAMPLE_RESUME, SAMPLE_JOB);
  }

  function clearAll() {
    setResume("");
    setJob("");
    setResult(null);
    setError(null);
  }

  return (
    <div className="overflow-x-clip bg-[#f7f1e6] text-[#10132e]">
      <section className="mx-auto max-w-[1300px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
            <span className="size-2 rounded-full bg-[#d92335]" />
            FREE · NO SIGN-UP
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
            ATS Checker
          </h1>
          <p className="mt-5 max-w-[620px] text-lg leading-8 text-slate-500">
            Paste your resume and get a score out of 100 with specific fixes —
            contact details, sections, action verbs, quantified results and,
            if you add a job post, keyword match. It runs entirely in your
            browser, so your text never leaves this device.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-2">
          {/* Inputs */}
          <div className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(16,19,46,0.07)] sm:p-8">
            <label htmlFor="ats-resume" className="flex items-center gap-2 font-extrabold">
              <FileText size={18} className="text-[#d92335]" />
              Your resume text
            </label>
            <p className="mt-1 text-sm text-slate-500">
              Copy the text from your resume and paste it here, headings and
              bullet points included.
            </p>
            <textarea
              id="ats-resume"
              value={resume}
              onChange={(event) => setResume(event.target.value)}
              rows={14}
              placeholder={"Your Name\nJob Title — City\nemail@example.com · +880 …\n\nSummary\n…\n\nExperience\n• Built …"}
              className="mt-4 w-full resize-y rounded-2xl border border-[#e4d8c3] bg-[#fffdf8] p-4 text-[15px] leading-6 text-[#10132e] outline-none transition placeholder:text-slate-400 focus:border-[#d92335] focus:ring-2 focus:ring-[#d92335]/20"
            />
            <p className="mt-2 text-xs font-semibold text-slate-400" aria-live="polite">
              {resumeWords} word{resumeWords === 1 ? "" : "s"}
              {resumeWords > 0 && resumeWords < 400 ? " — most resumes land between 400 and 900" : ""}
            </p>

            <label htmlFor="ats-job" className="mt-7 flex items-center gap-2 font-extrabold">
              <Briefcase size={18} className="text-[#10132e]" />
              Job description
              <span className="rounded-full bg-[#f3e7d3] px-2.5 py-0.5 text-[11px] font-extrabold text-[#5b5e78]">
                OPTIONAL
              </span>
            </label>
            <p className="mt-1 text-sm text-slate-500">
              Paste the job post to check keyword overlap and see which terms
              your resume is missing.
            </p>
            <textarea
              id="ats-job"
              value={job}
              onChange={(event) => setJob(event.target.value)}
              rows={6}
              placeholder="Paste the job description here…"
              className="mt-4 w-full resize-y rounded-2xl border border-[#e4d8c3] bg-[#fffdf8] p-4 text-[15px] leading-6 text-[#10132e] outline-none transition placeholder:text-slate-400 focus:border-[#d92335] focus:ring-2 focus:ring-[#d92335]/20"
            />

            {error && (
              <p role="alert" className="mt-4 flex items-start gap-2 rounded-2xl bg-[#d92335]/10 p-4 text-sm font-semibold text-[#d92335]">
                <AlertCircle size={17} className="mt-0.5 shrink-0" />
                {error}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => analyze(resume, job)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#d92335] px-7 py-4 font-bold text-white shadow-[0_16px_35px_rgba(217,35,53,0.3)] transition hover:-translate-y-0.5 hover:bg-[#c31e30] sm:flex-none"
              >
                <Target size={18} />
                Analyze my resume
              </button>
              <button
                type="button"
                onClick={useSample}
                className="inline-flex items-center justify-center rounded-full border border-[#e4d8c3] bg-white px-6 py-4 font-bold text-[#10132e] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                Try a sample
              </button>
              {(resume || job || result) && (
                <button
                  type="button"
                  onClick={clearAll}
                  className="inline-flex items-center justify-center rounded-full px-4 py-4 font-bold text-slate-500 transition hover:text-[#d92335]"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Results */}
          <div ref={resultRef} className="scroll-mt-24">
            {!result ? (
              <div className="rounded-3xl border-2 border-dashed border-[#e4d8c3] bg-white/60 p-8 text-center sm:p-10">
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#10132e] text-white">
                  <Target size={26} />
                </div>
                <h2 className="mt-5 text-2xl font-extrabold">Your score will appear here</h2>
                <p className="mx-auto mt-2 max-w-sm leading-7 text-slate-500">
                  We check contact details, section headings, length, bullet
                  points, action verbs, quantified results, weak phrases and
                  keyword match — then tell you exactly what to fix first.
                </p>
                <button
                  type="button"
                  onClick={useSample}
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#10132e] px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5"
                >
                  See it with a sample
                  <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <div aria-live="polite" className="space-y-6">
                <div className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(16,19,46,0.07)] sm:p-8">
                  <div className="flex flex-wrap items-center gap-6">
                    <ScoreRing score={result.score} />
                    <div className="min-w-0 flex-1 basis-52">
                      <p className="text-[11px] font-extrabold tracking-[0.14em] text-slate-400">
                        ATS SCORE
                      </p>
                      <p className="mt-2 text-lg font-bold leading-7">{result.verdict}</p>
                      <p className="mt-2 text-sm text-slate-500">
                        {result.wordCount} words checked
                        {result.matchedKeywords.length + result.missingKeywords.length > 0
                          ? ` · ${result.matchedKeywords.length} of ${result.matchedKeywords.length + result.missingKeywords.length} job keywords matched`
                          : " · add a job description for keyword matching"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 space-y-5 border-t border-[#eadfce] pt-7">
                    {result.categories.map((category) => {
                      const percent = Math.round((category.score / category.max) * 100);
                      return (
                        <div key={category.key}>
                          <div className="flex items-baseline justify-between gap-3 text-sm">
                            <span className="font-bold">{category.label}</span>
                            <span className="shrink-0 font-bold text-slate-500">
                              {category.score}/{category.max}
                            </span>
                          </div>
                          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-[#f3e7d3]">
                            <div
                              className="h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none"
                              style={{ width: `${percent}%`, backgroundColor: scoreColor(percent) }}
                            />
                          </div>
                          <p className="mt-1.5 text-[13px] text-slate-500">{category.note}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {(result.matchedKeywords.length > 0 || result.missingKeywords.length > 0) && (
                  <div className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(16,19,46,0.07)] sm:p-8">
                    <h2 className="text-xl font-extrabold">Job keywords</h2>
                    {result.matchedKeywords.length > 0 && (
                      <>
                        <p className="mt-4 text-[11px] font-extrabold tracking-[0.14em] text-[#079669]">
                          ALREADY IN YOUR RESUME
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {result.matchedKeywords.map((keyword) => (
                            <span key={keyword} className="inline-flex items-center gap-1 rounded-full bg-[#079669]/10 px-3 py-1.5 text-[13px] font-bold text-[#067a55]">
                              <Check size={13} strokeWidth={3} /> {keyword}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                    {result.missingKeywords.length > 0 && (
                      <>
                        <p className="mt-5 text-[11px] font-extrabold tracking-[0.14em] text-[#d92335]">
                          MISSING — ADD THE ONES THAT ARE TRUE FOR YOU
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {result.missingKeywords.map((keyword) => (
                            <span key={keyword} className="rounded-full bg-[#d92335]/10 px-3 py-1.5 text-[13px] font-bold text-[#d92335]">
                              {keyword}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {result.strengths.length > 0 && (
                  <div className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(16,19,46,0.07)] sm:p-8">
                    <h2 className="text-xl font-extrabold">What&apos;s already working</h2>
                    <ul className="mt-4 space-y-3">
                      {result.strengths.map((strength) => (
                        <li key={strength} className="flex items-start gap-2.5 leading-6 text-slate-600">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#079669]/12 text-[#079669]">
                            <Check size={12} strokeWidth={3.5} />
                          </span>
                          {strength}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(16,19,46,0.07)] sm:p-8">
                  <h2 className="text-xl font-extrabold">
                    {result.issues.length > 0 ? "What to fix, in order" : "Nothing to fix"}
                  </h2>
                  {result.issues.length === 0 ? (
                    <p className="mt-3 leading-7 text-slate-500">
                      Every check passed. Tailor the keywords to each job post
                      and you are ready to apply.
                    </p>
                  ) : (
                    <ul className="mt-4 space-y-3">
                      {result.issues.map((issue) => (
                        <li key={issue.title} className="rounded-2xl border border-[#eadfce] bg-[#fffdf8] p-4">
                          <div className="flex items-start justify-between gap-3">
                            <p className="font-bold leading-6">{issue.title}</p>
                            <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${severityStyle[issue.severity]}`}>
                              {issue.severity}
                            </span>
                          </div>
                          <p className="mt-1.5 text-sm leading-6 text-slate-500">{issue.detail}</p>
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-5 border-t border-[#eadfce] pt-4 text-[13px] leading-6 text-slate-400">
                    This is a deterministic checklist based on how applicant
                    tracking systems parse resumes — not a scan by any specific
                    employer&apos;s ATS, and no score can guarantee an interview.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-[#10132e] p-6 text-white sm:p-8">
                  <div>
                    <h2 className="text-xl font-extrabold">Rebuild it in Resumly</h2>
                    <p className="mt-1 text-sm text-white/60">
                      ATS-friendly templates, AI polish and PDF export.
                    </p>
                  </div>
                  <Link
                    href="/builder/new"
                    className="group inline-flex items-center gap-2 rounded-full bg-[#d92335] px-6 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
                  >
                    Start building
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

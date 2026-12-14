import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Resumly handles your account, resumes, AI requests and payments — in plain English.",
};

const SECTIONS: { title: string; body: ReactNode[] }[] = [
  {
    title: "What we collect",
    body: [
      "Account details: your email address and, if you sign in with Google, the name and profile details Google shares with us. We never see or store your Google password.",
      "Resume content: everything you type into the builder — contact details, work history, education, skills, projects and anything else you add — plus any profile photo you upload.",
      "Usage basics: how many AI requests you have made and your credit balance, so free daily limits and paid credits work correctly.",
    ],
  },
  {
    title: "Where your data is stored",
    body: [
      "Your account and resumes are stored in Supabase, our database and authentication provider. Uploaded profile photos are stored with our image provider (ImageKit). Access to your resumes is restricted to your account, except for a resume you explicitly choose to share with a public link — anyone with that link can view that resume until you turn sharing off or delete it.",
    ],
  },
  {
    title: "AI processing",
    body: [
      "When you use an AI feature (polish, ATS check, job match, cover letter or project summary), the text needed for that request — for example the bullet or resume section being improved, or the job post you paste — is sent to our AI provider to generate the result. We do not sell your resume content, and we do not use it to train our own models.",
      "AI results are suggestions. Please review them before using them, as they can occasionally be inaccurate.",
    ],
  },
  {
    title: "Payments",
    body: [
      "Credit packs are paid through payment providers: SSLCommerz for BDT payments (such as bKash, Nagad or card) and Lemon Squeezy for USD payments (card or PayPal). Your card or mobile-banking details are entered on the provider's checkout and are never stored on Resumly's servers. We keep a record of the purchase — pack, amount, provider and status — so your credits can be added and checked if something goes wrong.",
    ],
  },
  {
    title: "Cookies and local storage",
    body: [
      "We use cookies and browser local storage to keep you signed in, remember your preferences, and save a local draft of unsaved changes so your work is not lost if your connection drops. These are needed for the site to function; clearing them will sign you out and may remove local drafts that were never saved to your account.",
    ],
  },
  {
    title: "What we do not do",
    body: [
      "We do not sell your personal data. We do not share your resumes with employers or recruiters — a resume is only visible to someone else if you send them the file or a share link yourself.",
    ],
  },
  {
    title: "Your rights and choices",
    body: [
      "You can view, edit, download and delete your resumes from your dashboard at any time. If you want your account and its data deleted, or a copy of the data we hold about you, email us and we will action it — deleting your account removes your resumes and credit balance, so download anything you want to keep first.",
    ],
  },
  {
    title: "Changes to this policy",
    body: [
      "If we change how we handle your data in a meaningful way, we will update this page and the date below. Continuing to use Resumly after a change means you accept the updated policy.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <div className="overflow-x-clip bg-[#f7f1e6] text-[#10132e]">
      <section className="mx-auto max-w-[1300px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
          <span className="size-2 rounded-full bg-[#d92335]" />
          PRIVACY
        </span>
        <h1 className="mt-6 text-[42px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
          Privacy{" "}
          <span className="relative inline-block text-[#d92335]">
            Policy
            <span
              aria-hidden
              className="absolute -bottom-1.5 left-0 h-[5px] w-full rounded-full bg-[#f5a623]"
            />
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
          Plain English, no fine-print games: what Resumly collects, where it
          lives, and what choices you have. Last updated 14 December 2026.
        </p>

        <div className="mt-12 max-w-3xl rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)] sm:p-10">
          {SECTIONS.map((section, index) => (
            <div key={section.title} className={index > 0 ? "mt-9" : undefined}>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                {index + 1}. {section.title}
              </h2>
              {section.body.map((paragraph, i) => (
                <p key={i} className="mt-3 leading-7 text-slate-600">
                  {paragraph}
                </p>
              ))}
            </div>
          ))}

          <div className="mt-10 rounded-[20px] bg-[#f3e7d3] p-6">
            <h2 className="font-extrabold tracking-tight">Questions about your data?</h2>
            <p className="mt-2 leading-7 text-slate-600">
              Email{" "}
              <a
                href="mailto:ausiaam83@gmail.com"
                className="break-all font-bold text-[#d92335] underline underline-offset-4"
              >
                ausiaam83@gmail.com
              </a>{" "}
              and we will help. See also our{" "}
              <Link href="/terms" className="font-bold text-[#10132e] underline underline-offset-4">
                Terms of Service
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

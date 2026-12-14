import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The plain-English terms for using Resumly: credits, your content, and what we can and cannot promise.",
};

const SECTIONS: { title: string; body: ReactNode[] }[] = [
  {
    title: "The service",
    body: [
      "Resumly is a resume builder. You can create resumes from templates, customise colours and section order, use AI features to improve wording and check your resume, download it as a PDF, and share it with a link if you choose. Building, templates and PDF download are free; AI features include a free daily limit, with optional paid credits for extra requests.",
      "We work to keep Resumly available and accurate, but the service is provided as-is. Features may change, and occasional downtime or bugs can happen — keep your own copy of anything important by downloading your resume.",
    ],
  },
  {
    title: "Your account",
    body: [
      "You are responsible for your account and for keeping your sign-in details safe. Use an email address you control, and let us know if you believe someone else has accessed your account.",
    ],
  },
  {
    title: "Credits and payments",
    body: [
      "Credit packs are a one-time payment, not a subscription — nothing renews automatically. Credits never expire while your account exists, are used only for AI requests beyond the free daily limit, and have no cash value outside Resumly.",
      "Because credits are delivered to your account immediately, purchases are non-refundable, except where the payment provider's rules require otherwise or where credits were paid for but never delivered due to a fault on our side. If that happens, contact us with your payment details and we will add the credits or arrange a refund through the provider. Payments are processed by SSLCommerz (BDT) or Lemon Squeezy (USD); their terms also apply to the payment itself.",
    ],
  },
  {
    title: "Your content",
    body: [
      "Your resume content belongs to you. By using Resumly you give us permission to store and process it only as needed to run the service for you — for example saving it to your account, rendering your chosen template, generating a PDF, or sending the relevant text to our AI provider when you use an AI feature. We do not claim ownership of your resumes and we do not sell them.",
      "You are responsible for what you put in your resume. Only include information that is true and that you have the right to use, including any photo you upload.",
    ],
  },
  {
    title: "AI suggestions and no job guarantee",
    body: [
      "AI features produce suggestions that can be wrong, generic or unsuitable. Always review and edit AI output before sending a resume or cover letter, and make sure every claim in it is accurate.",
      "Resumly helps you present your experience well, but we cannot and do not guarantee interviews, job offers or any particular ATS score outcome with a specific employer. Hiring decisions are made by employers, not by us.",
    ],
  },
  {
    title: "Acceptable use",
    body: [
      "Do not use Resumly to create fraudulent or misleading documents, impersonate another person, upload content you do not have rights to, probe or disrupt the service, scrape it at scale, or attempt to access other users' accounts or data. We may suspend or close accounts that misuse the service.",
    ],
  },
  {
    title: "Ending your use",
    body: [
      "You can stop using Resumly at any time and ask us to delete your account and data. Unused credits are not refunded when an account is closed, except as described under Credits and payments above.",
    ],
  },
  {
    title: "Changes to these terms",
    body: [
      "If we update these terms in a meaningful way, we will change this page and the date below. Continuing to use Resumly after a change means you accept the updated terms.",
    ],
  },
];

export default function TermsPage() {
  return (
    <div className="overflow-x-clip bg-[#f7f1e6] text-[#10132e]">
      <section className="mx-auto max-w-[1300px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
          <span className="size-2 rounded-full bg-[#d92335]" />
          TERMS
        </span>
        <h1 className="mt-6 text-[42px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
          Terms of{" "}
          <span className="relative inline-block text-[#d92335]">
            Service
            <span
              aria-hidden
              className="absolute -bottom-1.5 left-0 h-[5px] w-full rounded-full bg-[#f5a623]"
            />
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
          The agreement between you and Resumly, in plain English. Last updated
          14 December 2026.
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
            <h2 className="font-extrabold tracking-tight">Questions about these terms?</h2>
            <p className="mt-2 leading-7 text-slate-600">
              Email{" "}
              <a
                href="mailto:ausiaam83@gmail.com"
                className="break-all font-bold text-[#d92335] underline underline-offset-4"
              >
                ausiaam83@gmail.com
              </a>
              . See also our{" "}
              <Link href="/privacy" className="font-bold text-[#10132e] underline underline-offset-4">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

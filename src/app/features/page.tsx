import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Download,
  FileCheck,
  GripVertical,
  LayoutTemplate,
  Mail,
  Palette,
  Share2,
  Sparkles,
  Target,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features",
  description: "See everything Resumly offers: AI writing help, ATS checks, cover letters, and professional templates.",
};

const FEATURES = [
  {
    icon: LayoutTemplate,
    color: "#7c3aed",
    title: "10 resume templates",
    description: "From minimal to bold, pick a layout that fits your role and switch anytime without losing your content.",
  },
  {
    icon: Sparkles,
    color: "#d92335",
    title: "AI polish",
    description: "Turn rough bullets into stronger, clearer wording with one click — then edit it until it sounds like you.",
  },
  {
    icon: FileCheck,
    color: "#10132e",
    title: "ATS check",
    description: "See how well your resume reads to applicant tracking systems, and what to fix before you apply.",
  },
  {
    icon: Target,
    color: "#f5a623",
    title: "Job match",
    description: "Paste a job post and check how closely your resume matches the keywords it asks for.",
  },
  {
    icon: Mail,
    color: "#07838a",
    title: "Cover letter",
    description: "Generate a cover letter from the details already in your resume, ready to review and send.",
  },
  {
    icon: Palette,
    color: "#d92335",
    title: "Custom colors",
    description: "Choose a colour palette and see your resume update instantly in the live preview.",
  },
  {
    icon: GripVertical,
    color: "#10132e",
    title: "Drag-and-drop sections",
    description: "Reorder Summary, Experience, Education, Skills and Projects the way you want them.",
  },
  {
    icon: Camera,
    color: "#7c3aed",
    title: "Profile photo",
    description: "Upload a photo and see it in your resume right away, on the templates that support one.",
  },
  {
    icon: Download,
    color: "#07838a",
    title: "Download as PDF",
    description: "Export a print-ready copy of your finished resume, free — no credits needed.",
  },
  {
    icon: Share2,
    color: "#f5a623",
    title: "Share with a link",
    description: "Send a public link so anyone can view your resume online, when you choose to share it.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="overflow-x-clip bg-[#f7f1e6] text-[#10132e]">
      <section className="mx-auto max-w-[1300px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-24 lg:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
          <span className="size-2 rounded-full bg-[#d92335]" />
          FEATURES
        </span>
        <h1 className="mt-6 max-w-3xl text-[42px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
          Everything you need{" "}
          <span className="relative inline-block text-[#d92335]">
            to get hired.
            <span
              aria-hidden
              className="absolute -bottom-1.5 left-0 h-[5px] w-full rounded-full bg-[#f5a623]"
            />
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
          One calm workspace for writing, design, ATS checks and export — so you
          can build, polish and share a professional resume without the
          blank-page panic.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, color, title, description }) => (
            <article
              key={title}
              className="rounded-[28px] bg-white p-7 shadow-[0_20px_50px_rgba(16,19,46,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(16,19,46,0.12)] sm:p-8"
            >
              <div
                className="flex size-14 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: color }}
              >
                <Icon size={26} />
              </div>
              <h2 className="mt-6 text-[22px] font-extrabold tracking-tight">{title}</h2>
              <p className="mt-2 leading-7 text-slate-500">{description}</p>
            </article>
          ))}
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

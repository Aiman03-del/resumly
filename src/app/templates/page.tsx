import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { TemplateGallery } from "@/components/landing/template-gallery";

export const metadata: Metadata = {
  title: "Templates",
  description: "Browse every Resumly resume template and pick the one that fits you.",
};

export default function TemplatesPage() {
  return (
    <div className="overflow-x-clip bg-[#f7f1e6] text-[#10132e]">
      <section className="mx-auto max-w-[1300px] px-5 pb-4 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
          <span className="size-2 rounded-full bg-[#d92335]" />
          RESUME TEMPLATES
        </span>
        <h1 className="mt-6 max-w-3xl text-[42px] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl">
          Pick a template that{" "}
          <span className="relative inline-block text-[#d92335]">
            gets you hired.
            <span
              aria-hidden
              className="absolute -bottom-1.5 left-0 h-[5px] w-full rounded-full bg-[#f5a623]"
            />
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-500">
          Ten clean, ATS-friendly layouts. Preview each one at full size, choose
          your colour, reorder sections — and switch templates anytime without
          losing your content.
        </p>
        <ul className="mt-7 flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold">
          {["All 10 free to use", "ATS-friendly layouts", "Switch anytime"].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check size={16} strokeWidth={3} className="text-[#d92335]" /> {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1300px] px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-24">
        <TemplateGallery />

        <div className="mt-14 flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-[#10132e] px-7 py-10 text-white shadow-[0_30px_70px_rgba(16,19,46,0.28)] sm:px-10 lg:px-12">
          <div className="min-w-0">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Not sure which one fits?
            </h2>
            <p className="mt-2 text-white/60">
              Start with Modern — you can change the template later in one click.
            </p>
          </div>
          <Link
            href="/builder/new?template=modern"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d92335] px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
          >
            Start with Modern
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}

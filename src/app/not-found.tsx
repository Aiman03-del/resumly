import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LayoutTemplate } from "lucide-react";
import { Logo } from "@/components/logo";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="relative overflow-x-clip bg-[#f7f1e6] px-4 py-14 text-[#10132e] sm:px-6 sm:py-20">
      <div
        aria-hidden
        className="absolute -left-24 top-10 hidden size-64 rounded-full bg-[#f3e7d3] lg:block"
      />
      <div
        aria-hidden
        className="absolute right-[10%] top-8 hidden h-20 w-36 opacity-50 lg:block"
        style={{
          backgroundImage: "radial-gradient(#c9b896 1.5px, transparent 1.5px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div className="relative mx-auto w-full max-w-[560px] text-center">
        <div className="rounded-[28px] border border-[#eadfce] bg-white px-6 py-10 shadow-[0_24px_60px_rgba(16,19,46,0.10)] sm:px-10 sm:py-12">
          <Link href="/" aria-label="Resumly home" className="inline-flex items-center gap-2.5">
            <Logo size={40} priority />
            <span className="text-[22px] font-extrabold tracking-tight">Resumly</span>
          </Link>

          <p className="mt-8 text-[76px] font-extrabold leading-none tracking-[-0.04em] text-[#d92335] sm:text-[96px]">
            404
            <span className="mx-auto mt-3 block h-[6px] w-24 rounded-full bg-[#f5a623]" aria-hidden />
          </p>
          <h1 className="mt-6 text-2xl font-extrabold tracking-tight sm:text-3xl">
            This page wandered off
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-[15px] leading-6 text-slate-500">
            The page you are looking for is not here — it may have moved, or the link may be
            mistyped. Your resumes are safe, though.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#d92335] px-7 py-3.5 font-bold text-white shadow-[0_16px_35px_rgba(217,35,53,0.28)] transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
            >
              <ArrowLeft size={17} /> Back to home
            </Link>
            <Link
              href="/templates"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#e4d8c3] bg-white px-7 py-3.5 font-bold text-[#10132e] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <LayoutTemplate size={17} /> Browse templates
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";
import { useRef } from "react";
import Link from "next/link";
import { ResumeRenderer } from "@/components/templates";
import { ScaledPreview } from "@/components/scaled-preview";
import type { ResumeData } from "@/types/resume";
import { FULL_BLEED_TEMPLATES } from "@/lib/page-settings";
import { PageStatusPill, useContentHeight } from "@/components/page-quality";
import { Printer, Pencil, ArrowLeft } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { DownloadMenu } from "@/components/download-menu";
import { AtsCheck } from "@/components/ats-check";
import { JobMatch } from "@/components/job-match";
import { CoverLetter } from "@/components/cover-letter";
import { ShareLink } from "@/components/share-link";

interface PreviewClientProps {
  resumeId: string;
  data: ResumeData;
  templateId: string;
  accentColor?: string;
}

export function PreviewClient({ resumeId, data, templateId, accentColor }: PreviewClientProps) {
  const resumeRef = useRef<HTMLDivElement>(null);
  const contentHeight = useContentHeight(resumeRef, true);

  return (
    <TooltipProvider>
      <div className="no-print sticky top-[76px] z-40 border-b border-[#eadfce] bg-[#f7f1e6]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-3 sm:px-6">
          <Link
            href="/dashboard"
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#e4d8c3] bg-white px-3 py-2 text-sm font-bold text-[#10132e] shadow-sm transition hover:bg-[#f3e7d3] sm:px-4"
          >
            <ArrowLeft size={16} />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>

          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <AtsCheck data={data} />
            <JobMatch data={data} />
            <CoverLetter data={data} />
            <ShareLink resumeId={resumeId} />
            <Tooltip>
              <TooltipTrigger
                render={
                  <Link
                    href={`/builder/${resumeId}`}
                    className="rounded-full border border-[#e4d8c3] bg-white p-2.5 text-[#10132e] shadow-sm transition hover:bg-[#f3e7d3]"
                    aria-label="Edit"
                  >
                    <Pencil size={16} />
                  </Link>
                }
              />
              <TooltipContent side="bottom">Edit</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger
                render={
                  <button
                    onClick={() => window.print()}
                    className="rounded-full border border-[#e4d8c3] bg-white p-2.5 text-[#10132e] shadow-sm transition hover:bg-[#f3e7d3]"
                    aria-label="Print"
                  >
                    <Printer size={16} />
                  </button>
                }
              />
              <TooltipContent side="bottom">Print</TooltipContent>
            </Tooltip>

            <DownloadMenu
              targetRef={resumeRef}
              fileName={data.personalInfo.fullName || "resume"}
              fullBleed={FULL_BLEED_TEMPLATES.includes(templateId)}
            />
          </div>
        </div>
      </div>

      <div className="bg-[#f7f1e6] text-[#10132e]">
        <div className="mx-auto max-w-5xl px-3 py-6 sm:px-6 sm:py-10">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
                <span className="size-2 rounded-full bg-[#d92335]" />
                PREVIEW
              </span>
              <h1 className="mt-3 max-w-[85vw] truncate text-2xl sm:max-w-xl font-extrabold tracking-tight sm:text-3xl">
                {data.personalInfo.fullName || "Your resume"}
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Check it over, run the AI tools, then download or share it.
              </p>
            </div>
          </div>
          <PageStatusPill data={data} templateId={templateId} height={contentHeight} />
          <div className="overflow-hidden rounded-[20px] bg-white shadow-[0_30px_70px_rgba(16,19,46,0.18)] ring-1 ring-[#eadfce] print:hidden">
          <ScaledPreview>
            <ResumeRenderer templateId={templateId} data={data} accentColor={accentColor} />
          </ScaledPreview>
        </div>

        <div
          aria-hidden
          className="print-area fixed left-[-10000px] top-0 w-[800px] pointer-events-none print:static print:left-auto print:w-full print:pointer-events-auto"
        >
            <div ref={resumeRef}>
              <ResumeRenderer templateId={templateId} data={data} accentColor={accentColor} />
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}

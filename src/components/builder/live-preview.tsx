"use client";
import { useDeferredValue, useState, useSyncExternalStore } from "react";
import { Eye, X } from "lucide-react";
import { ResumeRenderer } from "@/components/templates";
import { ScaledPreview } from "@/components/scaled-preview";
import type { ResumeData } from "@/types/resume";

const DESKTOP_QUERY = "(min-width: 1024px)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );
}

type PreviewProps = {
  data: ResumeData;
  templateId: string;
};

function PreviewPage({ data, templateId }: PreviewProps) {
  const deferredData = useDeferredValue(data);

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-md">
      <ScaledPreview>
        <ResumeRenderer templateId={templateId} data={deferredData} />
      </ScaledPreview>
    </div>
  );
}

/** Sticky side panel, visible on large screens only. */
export function DesktopPreview({ data, templateId }: PreviewProps) {
  const isDesktop = useIsDesktop();
  if (!isDesktop) return null;

  return (
    <aside
      aria-label="Live resume preview"
      className="sticky top-24 rounded-[28px] border border-[#eadfce] bg-white p-3 shadow-[0_20px_50px_rgba(16,19,46,0.08)]"
    >
      <p className="mb-2 flex items-center gap-2 px-1.5 pt-1 text-[11px] font-extrabold tracking-[0.12em] text-slate-400"><span className="size-2 rounded-full bg-[#079669]" />LIVE PREVIEW</p>
      <div className="max-h-[calc(100vh-9rem)] overflow-y-auto">
        <PreviewPage data={data} templateId={templateId} />
      </div>
    </aside>
  );
}

/** Floating button + full-screen sheet, visible on small screens only. */
export function MobilePreview({ data, templateId }: PreviewProps) {
  const isDesktop = useIsDesktop();
  const [open, setOpen] = useState(false);
  if (isDesktop) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#10132e] px-5 py-3 text-sm font-bold text-white shadow-[0_16px_35px_rgba(16,19,46,0.35)]"
        aria-label="Show resume preview"
      >
        <Eye size={16} /> Preview
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          className="fixed inset-0 z-50 flex flex-col bg-[#f7f1e6]"
        >
          <div className="flex items-center justify-between border-b border-[#eadfce] bg-white px-4 py-3">
            <span className="text-sm font-extrabold tracking-tight text-[#10132e]">Live preview</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full p-2 text-[#10132e] hover:bg-[#f3e7d3]"
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto bg-[#f3e7d3]/60 p-3">
            <PreviewPage data={data} templateId={templateId} />
          </div>
        </div>
      )}
    </>
  );
}
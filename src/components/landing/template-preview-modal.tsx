"use client";
import { useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { ResumeRenderer } from "@/components/templates";
import { sampleResumeData } from "@/lib/sample-resume";
import { ScaledPreview } from "@/components/scaled-preview";

export function TemplatePreviewModal({
  templateId,
  templateName,
  onClose,
}: {
  templateId: string;
  templateName: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#10132e]/60 p-4 backdrop-blur-sm sm:p-8"
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${templateName} template preview`}
          initial={{ opacity: 0, scale: 0.96, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 10 }}
          transition={{ duration: 0.2 }}
          onClick={(event) => event.stopPropagation()}
          className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] bg-[#f7f1e6] text-[#10132e] shadow-2xl"
        >
          <div className="flex shrink-0 items-center justify-between gap-4 px-5 py-4 sm:px-6">
            <span className="min-w-0 truncate text-lg font-extrabold tracking-tight">
              {templateName} template
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white text-slate-500 shadow-sm transition hover:text-[#10132e]"
            >
              <X size={18} />
            </button>
          </div>
          {/* Full resume page, scaled to fit the width and scrollable —
              nothing is clipped. */}
          <div className="overflow-y-auto px-3 pb-3 sm:px-6 sm:pb-6">
            <div className="mx-auto max-w-[600px] overflow-hidden rounded-[16px] bg-white shadow-[0_18px_45px_rgba(16,19,46,0.14)]">
              <ScaledPreview>
                <ResumeRenderer templateId={templateId} data={sampleResumeData} />
              </ScaledPreview>
            </div>
          </div>
          <div className="shrink-0 px-5 pb-5 pt-1 sm:px-6 sm:pb-6">
            <Link
              href={`/builder/new?template=${templateId}`}
              className="group flex items-center justify-center gap-2 rounded-full bg-[#d92335] px-6 py-3.5 font-bold text-white transition hover:bg-[#c31e30]"
            >
              Use this template
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

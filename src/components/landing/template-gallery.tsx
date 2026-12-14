"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Eye } from "lucide-react";
import { TemplateThumbnail } from "@/components/template-thumbnail";
import { TemplatePreviewModal } from "./template-preview-modal";
import { templates } from "@/types/template";

export function TemplateGallery() {
  const [preview, setPreview] = useState<{ id: string; name: string } | null>(null);
  const reduce = useReducedMotion();

  return (
    <section aria-label="All resume templates">
      <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {templates.map((template, i) => (
          <motion.article
            key={template.id}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: (i % 4) * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col rounded-[28px] bg-white p-3 shadow-[0_20px_50px_rgba(16,19,46,0.07)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_rgba(16,19,46,0.12)]"
          >
            <button
              type="button"
              onClick={() => setPreview({ id: template.id, name: template.name })}
              aria-label={`Preview the ${template.name} template at full size`}
              className="group relative block w-full cursor-pointer overflow-hidden rounded-[20px] border border-[#e4d8c3] bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d92335]"
            >
              {/* Thumbnail scales the full 800px-wide resume down proportionally,
                  so no preview text is clipped sideways; the full page is in the modal. */}
              <TemplateThumbnail id={template.id} />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#10132e]/90 px-3 py-1.5 text-xs font-bold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                <Eye size={13} /> Preview
              </span>
            </button>

            <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
              <h2 className="text-lg font-extrabold tracking-tight">{template.name}</h2>
              <p className="mt-1 flex-1 text-sm leading-6 text-slate-500">
                {template.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Link
                  href={`/builder/new?template=${template.id}`}
                  className="group inline-flex items-center gap-1.5 rounded-full bg-[#d92335] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#c31e30]"
                >
                  Use this template
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <button
                  type="button"
                  onClick={() => setPreview({ id: template.id, name: template.name })}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e4d8c3] bg-[#f7f1e6] px-5 py-2.5 text-sm font-bold text-[#10132e] transition hover:bg-[#f3e7d3]"
                >
                  <Eye size={15} /> Preview
                </button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {preview && (
        <TemplatePreviewModal
          templateId={preview.id}
          templateName={preview.name}
          onClose={() => setPreview(null)}
        />
      )}
    </section>
  );
}

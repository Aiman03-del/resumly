"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FileText, Plus, Search, Trash2 } from "lucide-react";
import { ResumeCard } from "@/components/resume-card";
import type { ResumeData } from "@/types/resume";

export type DashboardItem = {
  id: string;
  displayName: string;
  subtitle?: string;
  role?: string;
  updatedAt: string;
  updatedLabel: string;
  templateId: string;
  accentColor?: string;
  completion: number;
  deletedAt: string | null;
  data: ResumeData;
};

type SortKey = "recent" | "oldest" | "name" | "completion";

const SORTS: { value: SortKey; label: string }[] = [
  { value: "recent", label: "Recently edited" },
  { value: "oldest", label: "Oldest edited" },
  { value: "name", label: "Name (A–Z)" },
  { value: "completion", label: "Most complete" },
];

export function DashboardList({ items }: { items: DashboardItem[] }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("recent");
  const [view, setView] = useState<"active" | "trash">("active");

  const activeCount = items.filter((item) => !item.deletedAt).length;
  const trashCount = items.length - activeCount;

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = items.filter((item) => {
      if (view === "active" ? item.deletedAt : !item.deletedAt) return false;
      if (!needle) return true;
      return [item.displayName, item.subtitle, item.role]
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(needle));
    });

    return list.sort((a, b) => {
      switch (sort) {
        case "oldest":
          return a.updatedAt.localeCompare(b.updatedAt);
        case "name":
          return a.displayName.localeCompare(b.displayName);
        case "completion":
          return b.completion - a.completion;
        default:
          return b.updatedAt.localeCompare(a.updatedAt);
      }
    });
  }, [items, query, sort, view]);

  const tab = (key: "active" | "trash", label: string, count: number) => (
    <button
      type="button"
      onClick={() => setView(key)}
      className={`rounded-full px-4 py-2 text-sm font-bold transition-colors ${
        view === key ? "bg-[#10132e] text-white shadow-md" : "text-slate-500 hover:bg-[#f3e7d3] hover:text-[#10132e]"
      }`}
    >
      {label} <span className="opacity-70">({count})</span>
    </button>
  );

  return (
    <>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-6">
        <div className="flex w-fit gap-1 rounded-full border border-[#eadfce] bg-white p-1 shadow-sm">
          {tab("active", "Resumes", activeCount)}
          {tab("trash", "Trash", trashCount)}
        </div>

        <div className="flex flex-1 gap-2 sm:justify-end">
          <div className="relative flex-1 sm:max-w-xs">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search resumes…"
              aria-label="Search resumes"
              className="w-full rounded-full border border-[#e4d8c3] bg-white py-2.5 pl-10 pr-4 text-sm text-[#10132e] shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#d92335] focus:ring-4 focus:ring-[#d92335]/10"
            />
          </div>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortKey)}
            aria-label="Sort resumes"
            className="max-w-[46%] shrink-0 rounded-full border border-[#e4d8c3] bg-white px-3.5 py-2.5 text-sm font-medium text-[#10132e] shadow-sm outline-none transition focus:border-[#d92335]"
          >
            {SORTS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {view === "trash" && trashCount > 0 && (
        <p className="mb-4 text-xs font-medium text-slate-500">
          Resumes in the trash can be restored or deleted permanently.
        </p>
      )}

      {visible.length === 0 ? (
        <div className="rounded-[28px] border border-dashed border-[#e4d8c3] bg-white/70 px-6 py-16 text-center text-slate-500 sm:py-20">
          <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#f3e7d3] text-[#d92335]">
            {view === "trash" ? <Trash2 size={26} /> : <FileText size={26} />}
          </span>
          <p className="mx-auto max-w-sm text-[15px] leading-6">
            {query
              ? `No resumes match “${query}”.`
              : view === "trash"
                ? "Trash is empty."
                : "No resumes yet — create your first one."}
          </p>
          {view === "active" && !query && (
            <Link
              href="/builder/new"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#d92335] px-6 py-3 text-sm font-bold text-white shadow-[0_14px_30px_rgba(217,35,53,0.28)] transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
            >
              <Plus size={15} /> New Resume
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {visible.map((item) => (
            <ResumeCard
              key={item.id}
              id={item.id}
              displayName={item.displayName}
              subtitle={item.subtitle}
              updatedAt={item.updatedLabel}
              templateId={item.templateId}
              accentColor={item.accentColor}
              completion={item.completion}
              trashed={Boolean(item.deletedAt)}
              data={item.data}
            />
          ))}
        </div>
      )}
    </>
  );
}
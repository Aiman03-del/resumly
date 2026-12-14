import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Plus } from "lucide-react";
import { DashboardList, type DashboardItem } from "@/components/dashboard-list";
import { resumeCompletion } from "@/lib/resume-completion";
import { normalizeOrder } from "@/lib/section-order";
import { sanitizeResumeUrls, type ResumeData } from "@/types/resume";
import { versionLabel } from "@/lib/resume-version";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: resumes } = await supabase.from("resumes").select("*").order("updated_at", { ascending: false });

  const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" });

  const items: DashboardItem[] = (resumes ?? []).map((r) => {
    const fullName = r.personal_info?.fullName?.trim() || "";
    const label = versionLabel(r.title, fullName);
    const data = sanitizeResumeUrls({
      personalInfo: {
        fullName: r.personal_info?.fullName ?? "",
        email: r.personal_info?.email ?? "",
        phone: r.personal_info?.phone ?? "",
        role: r.personal_info?.role,
        location: r.personal_info?.location,
        photoUrl: r.personal_info?.photoUrl,
        fontFamily: r.personal_info?.fontFamily,
      },
      fontFamily: r.personal_info?.fontFamily,
      summary: typeof r.summary === "string" ? r.summary : "",
      experience: r.experience ?? [],
      education: r.education ?? [],
      skills: r.skills ?? [],
      projects: r.projects ?? [],
      certifications: r.certifications ?? [],
      languages: r.languages ?? [],
      achievements: r.achievements ?? [],
      awards: r.awards ?? [],
      publications: r.publications ?? [],
      courses: r.courses ?? [],
      themeColor: r.theme_color ?? undefined,
      sectionOrder: normalizeOrder(r.section_order),
    } as ResumeData);

    return {
      id: r.id,
      displayName: label,
      subtitle: fullName && fullName !== label ? fullName : undefined,
      role: r.personal_info?.role,
      updatedAt: r.updated_at,
      updatedLabel: dateFormat.format(new Date(r.updated_at)),
      templateId: r.template_id ?? "modern",
      accentColor: r.accent_color ?? undefined,
      completion: resumeCompletion(data),
      deletedAt: r.deleted_at ?? null,
      data,
    };
  });

  return (
    <div className="bg-[#f7f1e6] text-[#10132e]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4 sm:mb-9">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
              <span className="size-2 rounded-full bg-[#d92335]" />
              YOUR WORKSPACE
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Your resumes</h1>
            <p className="mt-2 max-w-md text-[15px] leading-6 text-slate-500">
              Open one to keep editing, or start a fresh version for the next application.
            </p>
          </div>
          <Link
            href="/builder/new"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#d92335] px-6 py-3.5 text-[15px] font-bold text-white shadow-[0_16px_35px_rgba(217,35,53,0.28)] transition hover:-translate-y-0.5 hover:bg-[#c31e30]"
          >
            <Plus size={17} strokeWidth={2.5} /> New resume
          </Link>
        </div>

        <DashboardList items={items} />
      </div>
    </div>
  );
}
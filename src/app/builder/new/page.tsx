import type { Metadata } from "next";
import { ResumeBuilderForm } from "@/components/builder/resume-builder-form";
import { templates } from "@/types/template";

export const metadata: Metadata = {
  title: "Resume builder",
  description: "Build your resume step by step with Resumly.",
  robots: { index: false, follow: false },
};

export default async function NewResumePage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const { template } = await searchParams;
  // Templates page links here as /builder/new?template=<id>; unknown ids
  // fall back to the saved default / Modern inside the form.
  const initialTemplateId = templates.some((item) => item.id === template) ? template : undefined;
  return <ResumeBuilderForm initialTemplateId={initialTemplateId} />;
}

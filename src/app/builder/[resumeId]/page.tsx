import type { Metadata } from "next";
import { ResumeBuilderForm } from "@/components/builder/resume-builder-form";

export const metadata: Metadata = {
  title: "Resume builder",
  robots: { index: false, follow: false },
};

export default async function BuilderPage({
  params,
}: {
  params: Promise<{ resumeId: string }>;
}) {
  const { resumeId } = await params;
  return <ResumeBuilderForm initialResumeId={resumeId} />;
}

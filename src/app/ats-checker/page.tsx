import type { Metadata } from "next";
import { AtsCheckerClient } from "./ats-checker-client";

export const metadata: Metadata = {
  title: "ATS Checker",
  description:
    "Free ATS resume checker: paste your resume (and optionally a job description) for a score out of 100 with specific fixes. No sign-up — it runs in your browser.",
};

export default function AtsCheckerPage() {
  return <AtsCheckerClient />;
}

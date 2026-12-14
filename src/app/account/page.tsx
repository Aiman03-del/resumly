import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Account",
  robots: { index: false, follow: false },
};

/** Account lives in Settings now; keep old links working. */
export default async function AccountPage() {
  redirect("/settings");
}

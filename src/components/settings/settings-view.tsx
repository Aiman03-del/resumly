"use client";

import { useState, type ComponentType } from "react";
import { LayoutTemplate, ShieldAlert, ShieldCheck, Share2, Sparkles, User } from "lucide-react";
import type { UserSettings } from "@/lib/user-settings";
import { ProfileSection } from "./profile-section";
import { SecuritySection } from "./security-section";
import { DefaultsSection } from "./defaults-section";
import { UsageSection } from "./usage-section";
import { SharingSection } from "./sharing-section";
import { DataSection } from "./data-section";

type TabId = "profile" | "security" | "defaults" | "usage" | "sharing" | "data";

const TABS: { id: TabId; label: string; icon: ComponentType<{ size?: number }> }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: ShieldCheck },
  { id: "defaults", label: "Resume defaults", icon: LayoutTemplate },
  { id: "usage", label: "AI usage", icon: Sparkles },
  { id: "sharing", label: "Sharing", icon: Share2 },
  { id: "data", label: "Data & account", icon: ShieldAlert },
];

export function SettingsView({
  email,
  settings,
  initialTab,
  paymentStatus,
}: {
  email: string;
  settings: UserSettings;
  initialTab?: string;
  paymentStatus?: string;
}) {
  const [tab, setTab] = useState<TabId>(TABS.some((item) => item.id === initialTab) ? (initialTab as TabId) : "profile");

  return (
    <div className="bg-[#f7f1e6] text-[#10132e]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[11px] font-extrabold tracking-[0.12em] text-[#d92335] shadow-sm">
          <span className="size-2 rounded-full bg-[#d92335]" />
          YOUR ACCOUNT
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Settings</h1>
        <p className="mb-7 mt-2 max-w-lg text-[15px] leading-6 text-slate-500 sm:mb-9">
          Manage your profile, security, resume defaults and privacy.
        </p>

        <div className="grid gap-6 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8">
          <nav
            aria-label="Settings sections"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:sticky md:top-24 md:flex md:flex-col md:gap-1.5 md:self-start md:rounded-[28px] md:border md:border-[#eadfce] md:bg-white md:p-3 md:shadow-[0_18px_45px_rgba(16,19,46,0.07)]"
          >
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-current={tab === id ? "page" : undefined}
              className={`flex min-w-0 items-center gap-2.5 rounded-2xl border px-3.5 py-3 text-left text-sm leading-tight transition-colors md:border-transparent ${
                tab === id
                  ? "border-[#10132e] bg-[#10132e] font-bold text-white shadow-md"
                  : "border-[#eadfce] bg-white font-medium text-slate-500 hover:bg-[#f3e7d3] hover:text-[#10132e] md:bg-transparent"
              } ${id === "data" ? "md:mt-3" : ""}`}
            >
              <span className="shrink-0">
                <Icon size={16} />
              </span>
              <span className="min-w-0">{label}</span>
            </button>
          ))}
        </nav>

          <div className="min-w-0">
            {tab === "profile" && <ProfileSection email={email} settings={settings} />}
            {tab === "security" && <SecuritySection email={email} />}
            {tab === "defaults" && <DefaultsSection defaults={settings.resume} />}
            {tab === "usage" && <UsageSection paymentStatus={paymentStatus} />}
            {tab === "sharing" && <SharingSection />}
            {tab === "data" && <DataSection email={email} />}
          </div>
        </div>
      </div>
    </div>
  );
}
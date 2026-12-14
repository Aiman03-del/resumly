"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Copy, Loader2, Pencil, RotateCcw, Trash2 } from "lucide-react";
import { ResumeRenderer } from "@/components/templates";
import { ScaledPreview } from "@/components/scaled-preview";
import { VersionNameDialog } from "@/components/version-name-dialog";
import type { ResumeData } from "@/types/resume";
import { createClient } from "@/lib/supabase/client";
import { duplicateResume, renameResume, suggestCopyTitle } from "@/lib/resume-version";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const iconButton =
  "cursor-pointer rounded-full border border-[#eadfce] bg-white p-2 text-slate-500 shadow-md transition hover:text-[#10132e] focus-visible:outline-2 focus-visible:outline-[#d92335]";

function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : "Something went wrong.";
}

export function ResumeCard({
  id,
  displayName,
  subtitle,
  updatedAt,
  templateId,
  accentColor,
  completion,
  trashed = false,
  data,
}: {
  id: string;
  displayName: string;
  subtitle?: string;
  updatedAt: string;
  templateId: string;
  accentColor?: string;
  completion: number;
  trashed?: boolean;
  data: ResumeData;
}) {
  const router = useRouter();
  const supabase = createClient();
  const [deleting, setDeleting] = useState(false);
  const [renameOpen, setRenameOpen] = useState(false);
  const [duplicateOpen, setDuplicateOpen] = useState(false);

  async function setTrashed(value: boolean) {
    const { error } = await supabase
      .from("resumes")
      .update({ deleted_at: value ? new Date().toISOString() : null })
      .eq("id", id);
    if (error) {
      toast.error(value ? "Could not move to trash" : "Could not restore", { description: error.message });
      return;
    }
    router.refresh();
    if (value) {
      toast.success("Moved to trash", { action: { label: "Undo", onClick: () => setTrashed(false) } });
    } else {
      toast.success("Resume restored");
    }
  }

  async function handleDelete() {
    setDeleting(true);
    const { error } = await supabase.from("resumes").delete().eq("id", id);
    if (error) {
      console.error("Failed to delete resume:", error);
      toast.error("Could not delete resume", { description: error.message });
      setDeleting(false);
      return;
    }
    toast.success("Resume deleted");
    router.refresh();
  }

  async function handleRename(name: string) {
    try {
      await renameResume(supabase, id, name);
      setRenameOpen(false);
      toast.success("Version renamed");
      router.refresh();
    } catch (error) {
      toast.error("Could not rename", { description: errorMessage(error) });
    }
  }

  async function handleDuplicate(name: string) {
    try {
      const newId = await duplicateResume(supabase, id, name);
      setDuplicateOpen(false);
      router.refresh();
      toast.success(`Created "${name}"`, {
        action: { label: "Edit", onClick: () => router.push(`/builder/${newId}`) },
      });
    } catch (error) {
      toast.error("Could not create the version", { description: errorMessage(error) });
    }
  }

  return (
    <div className="group relative min-w-0 rounded-[28px] border border-[#eadfce] bg-white p-4 shadow-[0_18px_45px_rgba(16,19,46,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_26px_55px_rgba(16,19,46,0.12)] sm:p-5">
      <div className="absolute top-3 right-3 z-10 flex gap-1.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity">
        {!trashed && (
          <>
            <button
              type="button"
              onClick={() => setRenameOpen(true)}
              className={`${iconButton} hover:bg-[#f3e7d3]`}
              aria-label={`Rename ${displayName}`}
              title="Rename"
            >
              <Pencil size={13} />
            </button>
            <button
              type="button"
              onClick={() => setDuplicateOpen(true)}
              className={`${iconButton} hover:bg-[#f3e7d3]`}
              aria-label={`Save ${displayName} as a new version`}
              title="Save as new version"
            >
              <Copy size={13} />
            </button>
            <button
              type="button"
              onClick={() => setTrashed(true)}
              className={`${iconButton} hover:border-[#d92335]/30 hover:bg-[#d92335]/5 hover:text-[#d92335] focus-visible:outline-[#d92335]`}
              aria-label={`Move ${displayName} to trash`}
              title="Move to trash"
            >
              <Trash2 size={13} />
            </button>
          </>
        )}
        {trashed && (
          <>
            <button
              type="button"
              onClick={() => setTrashed(false)}
              className={`${iconButton} hover:bg-[#f3e7d3]`}
              aria-label={`Restore ${displayName}`}
              title="Restore"
            >
              <RotateCcw size={13} />
            </button>
            <AlertDialog>
              <AlertDialogTrigger
                render={
                  <button
                    type="button"
                    className={`${iconButton} hover:border-[#d92335]/30 hover:bg-[#d92335]/5 hover:text-[#d92335] focus-visible:outline-[#d92335]`}
                    aria-label={`Delete ${displayName} forever`}
                    title="Delete forever"
                  >
                    <Trash2 size={13} />
                  </button>
                }
              />
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete forever?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will permanently delete &quot;{displayName}&quot;. This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleDelete}
                    disabled={deleting}
                    className="bg-[#d92335] text-white hover:bg-[#c31e30] focus-visible:ring-[#d92335]"
                  >
                    {deleting ? <Loader2 size={14} className="animate-spin" /> : "Delete"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </>
        )}
      </div>

      <Link href={`/preview/${id}`} className="block rounded-3xl focus-visible:outline-2 focus-visible:outline-[#d92335]">
        <div className="pointer-events-none mb-4 h-44 overflow-hidden rounded-2xl border border-[#eadfce] bg-[#f7f1e6]">
          <ScaledPreview>
            <ResumeRenderer templateId={templateId} data={data} accentColor={accentColor} />
          </ScaledPreview>
        </div>
        <p className="truncate pr-10 font-extrabold tracking-tight text-[#10132e]">{displayName}</p>
        {subtitle && <p className="mt-0.5 truncate text-xs font-medium text-slate-500">{subtitle}</p>}
        <p className="mt-1 text-xs text-slate-400">Last edited {updatedAt}</p>
        <div className="mt-2.5 flex items-center gap-2" title={`${completion}% complete`}>
          <div
            role="progressbar"
            aria-valuenow={completion}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Resume completion"
            className="h-2 flex-1 overflow-hidden rounded-full bg-[#f3e7d3]"
          >
            <div
              className={`h-full rounded-full ${completion === 100 ? "bg-[#079669]" : "bg-[#d92335]"}`}
              style={{ width: `${completion}%` }}
            />
          </div>
          <span className="text-[11px] font-bold tabular-nums text-slate-500">{completion}%</span>
        </div>
      </Link>

      {!trashed && (
        <>
          <VersionNameDialog
            open={renameOpen}
            onOpenChange={setRenameOpen}
            title="Rename this version"
            description="Give it a name that tells you what it is for, like a job title."
            initialValue={displayName}
            confirmLabel="Save"
            onSubmit={handleRename}
          />
          <VersionNameDialog
            open={duplicateOpen}
            onOpenChange={setDuplicateOpen}
            title="Save as a new version"
            description="This makes an independent copy you can tailor for a different role. The original stays unchanged."
            initialValue={suggestCopyTitle(displayName)}
            confirmLabel="Create copy"
            onSubmit={handleDuplicate}
          />
        </>
      )}
    </div>
  );
}

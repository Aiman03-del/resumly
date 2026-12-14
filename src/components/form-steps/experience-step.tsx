"use client";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { experienceSchema } from "@/types/resume";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { PolishButton } from "@/components/polish-button";

const formSchema = z.object({ items: z.array(experienceSchema) });
type FormValues = z.infer<typeof formSchema>;
type ExperienceItem = FormValues["items"][number];

export function ExperienceStep({
  defaultValues,
  onChange,
}: {
  defaultValues: FormValues["items"];
  onChange: (data: FormValues["items"]) => void;
}) {
  const { register, control, subscribe, setValue } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { items: defaultValues?.length ? defaultValues : [] },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const [liveItems, setLiveItems] = useState<ExperienceItem[]>(defaultValues?.length ? defaultValues : []);
  const [polishingIndex, setPolishingIndex] = useState<number | null>(null);

  useEffect(() => {
    return subscribe({
      formState: { values: true },
      callback: ({ values }) => {
        const items = (values.items ?? []) as ExperienceItem[];
        onChange(items);
        setLiveItems(items);
      },
    });
  }, [subscribe, onChange]);

  function handleRemove(index: number) {
    remove(index);
    const updated = liveItems.filter((_, itemIndex) => itemIndex !== index);
    setLiveItems(updated);
    onChange(updated);
  }

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold tracking-tight text-[#10132e] sm:text-2xl">Work Experience</h2>

      {fields.map((field, index) => {
        const row = liveItems[index];
        const hasDescription = (row?.description ?? "").trim().length > 0;

        return (
        <div key={field.id} className="relative space-y-3 rounded-3xl border border-[#eadfce] bg-[#fffdf8] p-4 sm:p-5">
          <button
            type="button"
            onClick={() => handleRemove(index)}
            disabled={polishingIndex !== null}
            className="absolute top-3 right-3 text-foreground/40 hover:text-[#d92335] disabled:opacity-30 disabled:pointer-events-none"
          >
            <Trash2 size={16} />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-bold text-[#10132e]">Company</label>
              <input
                {...register(`items.${index}.company`)}
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
                placeholder="Acme Inc."
              />
            </div>
            <div>
              <label className="text-sm font-bold text-[#10132e]">Role</label>
              <input
                {...register(`items.${index}.role`)}
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
                placeholder="Software Engineer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-bold text-[#10132e]">Start Date</label>
              <input
                {...register(`items.${index}.startDate`)}
                type="month"
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
              />
            </div>
            <div>
              <label className="text-sm font-bold text-[#10132e]">End Date (leave blank if current)</label>
              <input
                {...register(`items.${index}.endDate`)}
                type="month"
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-bold text-[#10132e]">Description</label>
              {hasDescription && (
                <PolishButton
                  section="experience-description"
                  content={row?.description}
                  context={{ role: row?.role, company: row?.company }}
                  onPolished={(text) => setValue(`items.${index}.description`, text)}
                  onLoadingChange={(loading) => setPolishingIndex(loading ? index : null)}
                />
              )}
            </div>
            <div className="relative mt-1">
              <textarea
                {...register(`items.${index}.description`)}
                rows={3}
                readOnly={polishingIndex === index}
                className="w-full min-w-0 resize-y rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
                placeholder="What did you do and achieve in this role?"
              />
              {polishingIndex === index && (
                <div className="absolute inset-0 flex items-center justify-center gap-2 rounded-2xl bg-white/85 backdrop-blur-[1px] text-sm text-foreground/70">
                  <Loader2 size={16} className="animate-spin" />
                  Polishing your description…
                </div>
              )}
            </div>
          </div>
        </div>
        );
      })}

      <button
        type="button"
        onClick={() => append({ company: "", role: "", startDate: "", endDate: "", description: "" })}
        className="flex items-center gap-1.5 text-sm font-bold text-[#d92335] hover:underline"
      >
        <Plus size={16} /> Add Experience
      </button>
    </div>
  );
}
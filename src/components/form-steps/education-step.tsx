"use client";
import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";

interface EducationItem {
  institution: string;
  degree: string;
  startDate: string;
  endDate?: string;
}

export function EducationStep({
  defaultValues,
  onChange,
}: {
  defaultValues: EducationItem[];
  onChange: (data: EducationItem[]) => void;
}) {
  const { register, control, getValues, subscribe } = useForm<{ items: EducationItem[] }>({
    defaultValues: { items: defaultValues?.length ? defaultValues : [] },
  });
  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  useEffect(() => {
    return subscribe({
      formState: { values: true },
      callback: ({ values }) => onChange((values.items ?? []) as EducationItem[]),
    });
  }, [subscribe, onChange]);

  function handleRemove(index: number) {
    remove(index);
    onChange(getValues("items"));
  }

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-extrabold tracking-tight text-[#10132e] sm:text-2xl">Education</h2>

      {fields.map((field, index) => (
        <div key={field.id} className="relative space-y-3 rounded-3xl border border-[#eadfce] bg-[#fffdf8] p-4 sm:p-5">
          <button
            type="button"
            onClick={() => handleRemove(index)}
            className="absolute top-3 right-3 text-foreground/40 hover:text-[#d92335]"
          >
            <Trash2 size={16} />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-bold text-[#10132e]">Institution</label>
              <input
                {...register(`items.${index}.institution`)}
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
                placeholder="University name"
              />
            </div>
            <div>
              <label className="text-sm font-bold text-[#10132e]">Degree</label>
              <input
                {...register(`items.${index}.degree`)}
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
                placeholder="B.Sc. in Computer Science"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-bold text-[#10132e]">Start Date</label>
              <input {...register(`items.${index}.startDate`)} type="month"
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base" />
            </div>
            <div>
              <label className="text-sm font-bold text-[#10132e]">End Date</label>
              <input {...register(`items.${index}.endDate`)} type="month"
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base" />
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => append({ institution: "", degree: "", startDate: "", endDate: "" })}
        className="flex items-center gap-1.5 text-sm font-bold text-[#d92335] hover:underline"
      >
        <Plus size={16} /> Add Education
      </button>
    </div>
  );
}
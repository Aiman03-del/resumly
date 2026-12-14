"use client";

import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { languageSchema } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

const formSchema = z.object({
  items: z.array(languageSchema),
});

type FormValues = z.infer<typeof formSchema>;

export function LanguagesStep({
  defaultValues,
  onChange,
}: {
  defaultValues: FormValues["items"];
  onChange: (data: FormValues["items"]) => void;
}) {
  const { register, control, subscribe } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      items: defaultValues?.length ? defaultValues : [],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  useEffect(() => {
    return subscribe({
      formState: { values: true },
      callback: ({ values }) => onChange((values.items ?? []) as FormValues["items"]),
    });
  }, [subscribe, onChange]);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight text-[#10132e] sm:text-2xl">Languages</h2>
        <p className="mt-1 text-sm text-slate-500">
          Add languages and your proficiency level.
        </p>
      </div>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="relative rounded-3xl border border-[#eadfce] bg-[#fffdf8] p-4 sm:p-5"
        >
          <button
            type="button"
            onClick={() => remove(index)}
            className="absolute right-3 top-3 text-foreground/40 hover:text-[#d92335]"
            aria-label={`Remove language ${index + 1}`}
          >
            <Trash2 size={16} />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-7">
            <div>
              <label className="text-sm font-bold text-[#10132e]">Language</label>
              <input
                {...register(`items.${index}.name`)}
                placeholder="English"
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-[#10132e]">Proficiency</label>
              <select
                {...register(`items.${index}.proficiency`)}
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
              >
                <option value="">Select level</option>
                <option value="Native">Native</option>
                <option value="Fluent">Fluent</option>
                <option value="Advanced">Advanced</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Basic">Basic</option>
              </select>
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => append({ name: "", proficiency: "" })}
        className="flex items-center gap-1.5 text-sm font-bold text-[#d92335] hover:underline"
      >
        <Plus size={16} />
        Add Language
      </button>
    </div>
  );
}
"use client";

import { useEffect } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { certificationSchema } from "@/types/resume";
import { Plus, Trash2 } from "lucide-react";

const formSchema = z.object({
  items: z.array(certificationSchema),
});

type FormValues = z.infer<typeof formSchema>;

export function CertificationsStep({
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
        <h2 className="text-xl font-extrabold tracking-tight text-[#10132e] sm:text-2xl">Certifications</h2>
        <p className="mt-1 text-sm text-slate-500">
          Add professional certifications and credentials.
        </p>
      </div>

      {fields.map((field, index) => (
        <div
          key={field.id}
          className="relative space-y-3 rounded-3xl border border-[#eadfce] bg-[#fffdf8] p-4 sm:p-5"
        >
          <button
            type="button"
            onClick={() => remove(index)}
            className="absolute right-3 top-3 text-foreground/40 hover:text-[#d92335]"
            aria-label={`Remove certification ${index + 1}`}
          >
            <Trash2 size={16} />
          </button>

          <div>
            <label className="text-sm font-bold text-[#10132e]">Certification Name</label>
            <input
              {...register(`items.${index}.name`)}
              placeholder="AWS Certified Developer"
              className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-[#10132e]">Issuing Organization</label>
            <input
              {...register(`items.${index}.issuer`)}
              placeholder="Amazon Web Services"
              className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-bold text-[#10132e]">Issue Date</label>
              <input
                {...register(`items.${index}.issueDate`)}
                type="month"
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
              />
            </div>

            <div>
              <label className="text-sm font-bold text-[#10132e]">Expiry Date</label>
              <input
                {...register(`items.${index}.expiryDate`)}
                type="month"
                className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-[#10132e]">Credential ID</label>
            <input
              {...register(`items.${index}.credentialId`)}
              placeholder="ABC-123456"
              className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-[#10132e]">Credential URL</label>
            <input
              {...register(`items.${index}.credentialUrl`)}
              type="url"
              placeholder="https://..."
              className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
            />
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() =>
          append({
            name: "",
            issuer: "",
            issueDate: "",
            expiryDate: "",
            credentialId: "",
            credentialUrl: "",
          })
        }
        className="flex items-center gap-1.5 text-sm font-bold text-[#d92335] hover:underline"
      >
        <Plus size={16} />
        Add Certification
      </button>
    </div>
  );
}
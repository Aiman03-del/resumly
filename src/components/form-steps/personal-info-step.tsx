"use client";
import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { personalInfoSchema, PersonalInfo } from "@/types/resume";
import { ImageUpload } from "@/components/image-upload";
import { commonRoles } from "@/lib/common-roles";

export function PersonalInfoStep({
  defaultValues,
  onChange,
  onValidityChange,
  showErrors = false,
}: {
  defaultValues: Partial<PersonalInfo>;
  onChange: (data: PersonalInfo) => void;
  onValidityChange: (valid: boolean) => void;
  /** Set when the user tries to continue with the step still incomplete. */
  showErrors?: boolean;
}) {
  const {
    register,
    control,
    setValue,
    trigger,
    formState: { errors, isValid, touchedFields },
  } = useForm<PersonalInfo>({
    resolver: zodResolver(personalInfoSchema),
    // Validate as the user types (validity/next gating stays live), but only
    // *show* an error once its field has been touched (blurred) or the user
    // has tried to continue — never on first load.
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues,
  });

  const values = useWatch({ control }) as PersonalInfo;

  useEffect(() => {
    onValidityChange(isValid);
  }, [isValid, onValidityChange]);

  useEffect(() => {
    trigger();
  }, [trigger]);

  // Push changes up on blur, composed with react-hook-form's own onBlur so
  // the field is marked touched (that is what reveals its error message).
  const fieldBlur =
    (registerOnBlur: (event: React.FocusEvent) => void) =>
    (event: React.FocusEvent) => {
      void registerOnBlur(event);
      onChange(values as PersonalInfo);
    };

  const visibleError = (field: "fullName" | "email" | "phone") =>
    showErrors || touchedFields[field] ? errors[field]?.message : undefined;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-extrabold tracking-tight text-[#10132e] sm:text-2xl">Personal Information</h2>

      <ImageUpload
        value={values.photoUrl}
        onUploaded={(url) => {
          setValue("photoUrl", url);
          onChange({ ...values, photoUrl: url });
        }}
        onRemoved={() => {
          setValue("photoUrl", undefined);
          onChange({ ...values, photoUrl: undefined });
        }}
      />

      <div>
        <label className="text-sm font-bold text-[#10132e]">Full Name</label>
        <input
          {...register("fullName")}
          onBlur={fieldBlur(register("fullName").onBlur)}
          className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
          placeholder="John Doe"
        />
        {visibleError("fullName") && <p className="mt-1.5 text-xs font-medium text-[#d92335]">{visibleError("fullName")}</p>}
      </div>

      <div>
        <label className="text-sm font-bold text-[#10132e]">Role / Title</label>
        <input
          {...register("role")}
          onBlur={fieldBlur(register("role").onBlur)}
          list="role-suggestions"
          className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
          placeholder="e.g. Web Developer, Graphic Designer"
        />
        <datalist id="role-suggestions">
          {commonRoles.map((role) => (
            <option key={role} value={role} />
          ))}
        </datalist>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-bold text-[#10132e]">Email</label>
          <input
            {...register("email")}
            onBlur={fieldBlur(register("email").onBlur)}
            className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
            placeholder="john@example.com"
          />
          {visibleError("email") && <p className="mt-1.5 text-xs font-medium text-[#d92335]">{visibleError("email")}</p>}
        </div>
        <div>
          <label className="text-sm font-bold text-[#10132e]">Phone</label>
          <input
            {...register("phone")}
            onBlur={fieldBlur(register("phone").onBlur)}
            className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
            placeholder="+880 1XXXXXXXXX"
          />
          {visibleError("phone") && <p className="mt-1.5 text-xs font-medium text-[#d92335]">{visibleError("phone")}</p>}
        </div>
      </div>

      <div>
        <label className="text-sm font-bold text-[#10132e]">Location</label>
        <input
          {...register("location")}
          onBlur={fieldBlur(register("location").onBlur)}
          className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
          placeholder="Dhaka, Bangladesh"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-bold text-[#10132e]">Website <span className="font-medium text-slate-400">(optional)</span></label>
          <input
            {...register("website")}
            onBlur={fieldBlur(register("website").onBlur)}
            className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
            placeholder="yourwebsite.com"
          />
        </div>
        <div>
          <label className="text-sm font-bold text-[#10132e]">GitHub <span className="font-medium text-slate-400">(optional)</span></label>
          <input
            {...register("github")}
            onBlur={fieldBlur(register("github").onBlur)}
            className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
            placeholder="github.com/username"
          />
        </div>
      </div>

      <div>
        <label className="text-sm font-bold text-[#10132e]">LinkedIn <span className="font-medium text-slate-400">(optional)</span></label>
        <input
          {...register("linkedin")}
          onBlur={fieldBlur(register("linkedin").onBlur)}
          className="mt-1.5 w-full min-w-0 rounded-2xl border border-[#e4d8c3] bg-[#f7f1e6]/70 px-4 py-3 text-sm text-[#10132e] placeholder:text-slate-400 outline-none transition focus:border-[#d92335] focus:bg-white focus:ring-4 focus:ring-[#d92335]/10 sm:text-base"
          placeholder="linkedin.com/in/username"
        />
      </div>

    </div>
  );
}
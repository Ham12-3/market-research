"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type FormData = {
  fullName: string;
  email: string;
  firm: string;
  projectType: string;
};

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    defaultValues: { fullName: "", email: "", firm: "", projectType: "" },
  });

  function onSubmit(_data: FormData) {
    // Placeholder: wire to API or email in Milestone 3+
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-6 max-w-md w-full bg-white dark:bg-slate-900 p-8 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800"
    >
      <div className="flex flex-col gap-2">
        <label
          htmlFor="fullName"
          className="text-slate-900 dark:text-white text-sm font-semibold"
        >
          Full Name
        </label>
        <Input
          id="fullName"
          placeholder="Jane Doe"
          {...register("fullName", { required: "Name is required" })}
          className="h-12"
        />
        {errors.fullName && (
          <p className="text-sm text-red-600">{errors.fullName.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="email"
          className="text-slate-900 dark:text-white text-sm font-semibold"
        >
          Work Email
        </label>
        <Input
          id="email"
          type="email"
          placeholder="jane@firm.com"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email",
            },
          })}
          className="h-12"
        />
        {errors.email && (
          <p className="text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="firm"
          className="text-slate-900 dark:text-white text-sm font-semibold"
        >
          Firm
        </label>
        <Input
          id="firm"
          placeholder="Enter your firm name"
          {...register("firm", { required: "Firm is required" })}
          className="h-12"
        />
        {errors.firm && (
          <p className="text-sm text-red-600">{errors.firm.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="projectType"
          className="text-slate-900 dark:text-white text-sm font-semibold"
        >
          Project Type
        </label>
        <select
          id="projectType"
          {...register("projectType", {
            required: "Please select a project type",
          })}
          className="flex w-full h-12 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary px-4 text-sm appearance-none"
        >
          <option value="">Select project type</option>
          <option value="commercial-dd">Commercial Due Diligence</option>
          <option value="market-mapping">Market Mapping</option>
          <option value="competitor-analysis">Competitor Analysis</option>
          <option value="other">Other</option>
        </select>
        {errors.projectType && (
          <p className="text-sm text-red-600">{errors.projectType.message}</p>
        )}
      </div>
      <div className="flex flex-col gap-2 pt-2">
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          Submit Request
        </Button>
        <p className="text-xs text-slate-500 dark:text-slate-400 text-center mt-2">
          By submitting, you agree to our Terms of Service and Privacy Policy.
        </p>
      </div>
    </form>
  );
}

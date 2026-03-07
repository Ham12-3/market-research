"use client";

import {
  Robot,
  Users,
  ChartBar,
  ClipboardText,
  type IconProps,
} from "@phosphor-icons/react";

const steps = [
  {
    title: "AI Agents",
    description:
      "Automated data collection and initial screening across thousands of sources.",
    Icon: Robot,
  },
  {
    title: "Expert Interviews",
    description:
      "Targeted primary research with industry leaders and subject matter experts.",
    Icon: Users,
  },
  {
    title: "Synthesis",
    description:
      "Advanced data processing to identify patterns, risks, and opportunities.",
    Icon: ChartBar,
  },
  {
    title: "Consultant Review",
    description:
      "Rigorous quality assurance and strategic overlay by experienced professionals.",
    Icon: ClipboardText,
  },
];

const iconProps: IconProps = {
  className: "text-xl text-primary",
  size: 24,
};

export function HowItWorksSection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col gap-10 items-center">
        <div className="flex flex-col gap-4 text-center w-full">
          <h2 className="text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">
            How it works
          </h2>
        </div>
        <div className="max-w-3xl mx-auto w-full">
          <div className="grid grid-cols-[40px_1fr] gap-x-6 gap-y-0">
            {steps.map(({ title, description, Icon }, i) => (
              <div key={title} className="contents">
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 z-10">
                    <Icon {...iconProps} />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="w-[2px] bg-slate-200 dark:bg-slate-700 h-full -my-2 min-h-[40px]" />
                  )}
                </div>
                <div
                  className={`flex flex-col ${i < steps.length - 1 ? "pb-10 pt-1" : "pt-1"}`}
                >
                  <h3 className="text-xl font-bold mb-1 text-slate-900 dark:text-white">
                    {title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import {
  CheckCircle,
  Clock,
  Eye,
  ArrowsOut,
  type IconProps,
} from "@phosphor-icons/react";

const pillars = [
  {
    title: "Accurate",
    description:
      "Precision data gathering from primary and secondary sources.",
    Icon: CheckCircle,
  },
  {
    title: "Fast",
    description: "Rapid turnaround times for time-sensitive deals.",
    Icon: Clock,
  },
  {
    title: "Auditable",
    description: "Transparent methodologies and traceable data points.",
    Icon: Eye,
  },
  {
    title: "Scalable",
    description:
      "Flexible solutions tailored to your unique requirements.",
    Icon: ArrowsOut,
  },
];

const iconProps: IconProps = { className: "text-3xl text-primary", size: 28 };

export function ValuePillarsSection() {
  return (
    <section className="w-full bg-white dark:bg-slate-900 py-16 px-4 border-y border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col gap-4 text-center md:text-left">
          <h2 className="text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">
            Value Pillars
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl">
            Our platform is built on four core principles to ensure the highest
            quality insights.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="flex flex-col gap-4 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-background-light dark:bg-background-dark hover:shadow-lg transition-shadow"
            >
              <Icon {...iconProps} />
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

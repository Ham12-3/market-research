"use client";

import { Check } from "@phosphor-icons/react";

const useCases = [
  {
    title: "Private Equity",
    items: [
      "Commercial due diligence for target acquisitions.",
      "Market sizing and competitive landscape analysis.",
      "Portfolio company value creation strategies.",
    ],
  },
  {
    title: "Corporates",
    items: [
      "New market entry feasibility studies.",
      "Competitor intelligence and benchmarking.",
      "Trend forecasting and strategic planning.",
    ],
  },
];

export function UseCasesSection() {
  return (
    <section className="w-full bg-slate-50 dark:bg-slate-800/50 py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <h2 className="text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] text-center text-slate-900 dark:text-white">
          Use Cases
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {useCases.map(({ title, items }) => (
            <div
              key={title}
              className="bg-white dark:bg-slate-900 rounded-xl p-8 shadow-sm border border-slate-200 dark:border-slate-700"
            >
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">
                {title}
              </h3>
              <ul className="space-y-3 text-slate-600 dark:text-slate-400">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check
                      className="text-primary text-xl mt-0.5 shrink-0"
                      weight="bold"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { CaretDown, CaretUp } from "@phosphor-icons/react";

const faqs = [
  {
    question: "What happens during the demo?",
    answer:
      "We'll walk you through a tailored use case based on your typical investment thesis, demonstrate our AI-powered deep research capabilities, and show how we generate comprehensive commercial due diligence reports in days rather than weeks.",
  },
  {
    question: "Who should attend the demo?",
    answer:
      "Deal leads, investment professionals, and anyone involved in commercial due diligence or market research decisions. We recommend 1–2 key stakeholders.",
  },
  {
    question: "Is there a free trial available?",
    answer:
      "We offer a guided pilot for qualified firms. Contact us to discuss your use case and timeline.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Common questions about our platform and process.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        {faqs.map(({ question, answer }, i) => (
          <div
            key={question}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm"
          >
            <button
              type="button"
              className="flex justify-between items-center w-full text-left cursor-pointer group"
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
            >
              <h4
                className={`text-lg font-semibold text-slate-900 dark:text-white group-hover:text-primary transition-colors ${
                  openIndex === i ? "font-bold" : ""
                }`}
              >
                {question}
              </h4>
              {openIndex === i ? (
                <CaretUp className="text-slate-400 shrink-0" weight="bold" />
              ) : (
                <CaretDown className="text-slate-400 shrink-0" weight="bold" />
              )}
            </button>
            {openIndex === i && (
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {answer}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

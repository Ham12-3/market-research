"use client";

import { CalendarBlank, CaretLeft, CaretRight } from "@phosphor-icons/react";

const timeSlots = ["09:00 AM", "09:30 AM", "10:00 AM", "11:00 AM"];

export function ScheduleDemoCard() {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-8 flex flex-col h-full">
      <div className="flex items-center gap-4 border-b border-slate-200 dark:border-slate-800 pb-6 mb-6">
        <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <CalendarBlank className="text-3xl" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Schedule a Demo
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-sm">
            30 min video call with a product specialist
          </p>
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex justify-between items-center">
          <button
            type="button"
            className="p-2 text-slate-400 hover:text-primary transition-colors"
            aria-label="Previous month"
          >
            <CaretLeft className="text-xl" weight="bold" />
          </button>
          <span className="font-bold text-slate-900 dark:text-white">
            October 2024
          </span>
          <button
            type="button"
            className="p-2 text-slate-400 hover:text-primary transition-colors"
            aria-label="Next month"
          >
            <CaretRight className="text-xl" weight="bold" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-2 text-center text-sm mb-2">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <div key={d} className="text-slate-400 font-medium">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-2 text-center text-sm">
          {[1, 2, 3, 4, 5, 6, 7].map((d) => (
            <button
              key={d}
              type="button"
              className={`p-2 rounded-full text-sm font-medium transition-colors ${
                d === 6
                  ? "bg-primary text-white shadow-md"
                  : "text-slate-700 dark:text-slate-300 hover:bg-primary/10"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 font-medium">
            Available times
          </p>
          <div className="grid grid-cols-2 gap-3">
            {timeSlots.map((slot, i) => (
              <button
                key={slot}
                type="button"
                className={`py-2 px-4 rounded-lg border text-sm font-medium transition-colors ${
                  i === 1
                    ? "border-primary bg-primary/5 text-primary ring-1 ring-primary"
                    : "border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary hover:text-primary"
                }`}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { MagicWand } from "@phosphor-icons/react";

export function MarketingFooter() {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-800 py-12 px-6 md:px-10 bg-background-light dark:bg-background-dark">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3 text-slate-900 dark:text-slate-100">
          <div className="size-6 text-primary opacity-80 flex items-center justify-center">
            <MagicWand className="text-xl" weight="fill" />
          </div>
          <span className="text-sm font-bold">
            © {new Date().getFullYear()} Premium AI Market Research. All rights
            reserved.
          </span>
        </div>
        <div className="flex gap-6 text-sm text-slate-500 dark:text-slate-400">
          <Link
            href="#"
            className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="#"
            className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors"
          >
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}

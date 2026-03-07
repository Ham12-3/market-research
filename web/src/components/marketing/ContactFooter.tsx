"use client";

import Link from "next/link";
import { MagicWand, Envelope, Phone } from "@phosphor-icons/react";

export function ContactFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12 px-6 md:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
        <div className="flex flex-col gap-4 max-w-xs">
          <div className="flex items-center gap-3 text-slate-900 dark:text-white">
            <div className="size-5 text-primary flex items-center justify-center">
              <MagicWand className="text-xl" weight="fill" />
            </div>
            <span className="text-lg font-bold">Premium AI Market Research</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            Premium AI market research and commercial due diligence platform for
            investors and PE firms.
          </p>
        </div>
        <div className="flex flex-col md:flex-row gap-12 md:gap-24">
          <div className="flex flex-col gap-4">
            <h5 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
              Contact
            </h5>
            <div className="flex flex-col gap-2">
              <a
                href="mailto:sales@example.com"
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary transition-colors flex items-center gap-2"
              >
                <Envelope className="text-lg" />
                sales@example.com
              </a>
              <a
                href="tel:+18005550199"
                className="text-sm text-slate-600 dark:text-slate-400 hover:text-primary transition-colors flex items-center gap-2"
              >
                <Phone className="text-lg" />
                +1 (800) 555-0199
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            <h5 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-xs">
              Offices
            </h5>
            <div className="flex flex-col gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  New York
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  100 Wall Street, NY 10005
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  London
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  1 Canada Square, E14 5AB
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
        <p>© {new Date().getFullYear()} Premium AI Market Research. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="#" className="hover:text-primary transition-colors">
            Privacy Policy
          </Link>
          <Link href="#" className="hover:text-primary transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { MagicWand } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact" },
];

export function MarketingHeader() {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 px-6 md:px-10 py-4 max-w-7xl mx-auto w-full bg-background-light dark:bg-background-dark sticky top-0 z-50">
      <Link
        href="/"
        className="flex items-center gap-3 text-slate-900 dark:text-slate-100"
      >
        <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
          <MagicWand className="text-xl" weight="fill" />
        </div>
        <span className="text-lg font-bold leading-tight tracking-[-0.015em]">
          Premium AI Market Research
        </span>
      </Link>
      <div className="flex flex-1 justify-end gap-6 md:gap-8">
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-sm font-medium leading-normal text-slate-600 dark:text-slate-400 hover:text-primary transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/signin">
          <Button variant="outline" size="sm" className="min-w-[80px]">
            Sign in
          </Button>
        </Link>
        <Link href="/contact">
          <Button className="min-w-[84px]">Book Demo</Button>
        </Link>
      </div>
    </header>
  );
}

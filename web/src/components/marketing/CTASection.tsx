"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CaretRight } from "@phosphor-icons/react";

interface CTASectionProps {
  title: string;
  subtitle?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CTASection({
  title,
  subtitle,
  buttonLabel = "Contact Us",
  buttonHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="py-20 px-4 md:px-10 text-center">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
          {title}
        </h2>
        {subtitle && (
          <p className="text-slate-600 dark:text-slate-400 mb-8">{subtitle}</p>
        )}
        <Link href={buttonHref}>
          <Button size="lg" className="inline-flex items-center gap-2">
            {buttonLabel}
            <CaretRight className="text-lg" weight="bold" />
          </Button>
        </Link>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  centered?: boolean;
  className?: string;
}

export function HeroSection({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  centered = true,
  className = "",
}: HeroSectionProps) {
  return (
    <section
      className={`w-full max-w-7xl mx-auto px-4 py-12 md:py-24 flex flex-col items-center justify-center text-center ${className}`}
    >
      <div className={`max-w-4xl space-y-6 w-full ${centered ? "mx-auto flex flex-col items-center" : ""}`}>
        <h1 className="text-4xl md:text-6xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl font-normal leading-relaxed text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
        {(primaryCta || secondaryCta) && (
          <div className="flex flex-wrap gap-4 justify-center pt-4">
            {primaryCta && (
              <Link href={primaryCta.href}>
                <Button size="lg" className="min-w-[120px]">
                  {primaryCta.label}
                </Button>
              </Link>
            )}
            {secondaryCta && (
              <Link href={secondaryCta.href}>
                <Button
                  variant="secondary"
                  size="lg"
                  className="min-w-[120px] bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-300 dark:hover:bg-slate-700"
                >
                  {secondaryCta.label}
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

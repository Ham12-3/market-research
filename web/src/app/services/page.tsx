import Link from "next/link";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { Button } from "@/components/ui/button";
import {
  FileMagnifyingGlass,
  TreeStructure,
  Brain,
  ArrowRight,
  Database,
  MagicWand,
  Users,
  FileText,
} from "@phosphor-icons/react/ssr";

const capabilities = [
  {
    title: "Commercial Due Diligence",
    description:
      "Deep dive into market dynamics, competitive landscape, and growth potential with AI-driven precision to validate investment hypotheses.",
    Icon: FileMagnifyingGlass,
  },
  {
    title: "Market Mapping",
    description:
      "Comprehensive view of industry ecosystems, identifying key players, emerging trends, and white space opportunities for strategic expansion.",
    Icon: TreeStructure,
  },
  {
    title: "Customer Insight Synthesis",
    description:
      "Aggregate and analyze millions of sentiment data points to understand actual brand perception and customer loyalty metrics.",
    Icon: Brain,
  },
];

const journeySteps = [
  {
    title: "Broad Data Ingestion",
    description:
      "Scraping proprietary sources, public filings, and alternative data sets globally.",
    Icon: Database,
  },
  {
    title: "AI Structuring & Triangulation",
    description:
      "LLMs clean, categorize, and cross-reference data points to eliminate noise and identify signals.",
    Icon: MagicWand,
  },
  {
    title: "Expert Analyst Review",
    description:
      "Domain experts validate AI findings, adding nuanced qualitative context to the quantitative models.",
    Icon: Users,
  },
  {
    title: "Auditable Reporting",
    description:
      "Delivery of interactive dashboards and executive memos with fully transparent sourcing.",
    Icon: FileText,
  },
];

export default function ServicesPage() {
  return (
    <MarketingLayout>
      {/* Hero — dark band, Stitch-style */}
      <section className="relative rounded-2xl overflow-hidden bg-slate-900 min-h-[420px] flex items-center shadow-xl mx-4 md:mx-6 lg:mx-10 mt-6">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent z-[1]" />
        <div className="relative z-10 p-8 md:p-16 max-w-3xl flex flex-col gap-6">
          <span className="text-primary/90 font-semibold tracking-wider uppercase text-sm">
            Services & Solutions
          </span>
          <h1 className="text-white text-4xl md:text-6xl font-black leading-tight tracking-tight">
            Precision Analysis at Scale
          </h1>
          <p className="text-slate-300 text-lg md:text-xl font-normal leading-relaxed max-w-2xl">
            Premium AI market research and commercial due diligence platform for
            investors and PE firms. Uncover alpha with unparalleled speed and
            depth.
          </p>
          <div className="mt-4">
            <Link href="/contact">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/40 group"
              >
                Explore Methodology
                <ArrowRight className="ml-2 text-lg group-hover:translate-x-1 transition-transform" weight="bold" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="w-full max-w-7xl mx-auto px-6 lg:px-10 py-16 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
              Core Capabilities
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              Enterprise-grade intelligence configured for the specific demands of
              private equity and institutional investors.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {capabilities.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group flex flex-col bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-all hover:shadow-xl"
            >
              <div className="p-8 flex flex-col gap-4">
                <div className="size-12 rounded-lg bg-primary/10 dark:bg-primary/20 text-primary flex items-center justify-center">
                  <Icon className="text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed grow">
                  {description}
                </p>
                <Link
                  href="/contact"
                  className="text-primary font-semibold flex items-center gap-1 mt-4 group/link hover:text-primary/80"
                >
                  Learn More
                  <ArrowRight className="text-sm group-hover/link:translate-x-1 transition-transform" weight="bold" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Analytical Journey — vertical timeline */}
      <section className="py-12 bg-white dark:bg-slate-800/50 rounded-2xl mx-4 md:mx-6 lg:mx-10 px-8 lg:px-16 border border-slate-200 dark:border-slate-700 mb-16">
        <div className="mb-12 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4">
            The Analytical Journey
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            From raw, unstructured data to auditable investment intelligence in
            days, not weeks.
          </p>
        </div>
        <div className="relative max-w-4xl mx-auto">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700 md:-translate-x-1/2" />
          <div className="space-y-12">
            {journeySteps.map(({ title, description, Icon }, i) => (
              <div
                key={title}
                className="relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] md:items-center gap-6 md:gap-4"
              >
                {i % 2 === 0 ? (
                  <div className="flex flex-col order-2 md:order-none ml-20 md:ml-0 md:pr-8 md:text-right">
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                      {title}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 mt-2">
                      {description}
                    </p>
                  </div>
                ) : (
                  <div className="hidden md:block" />
                )}
                <div className="absolute left-8 md:relative md:left-0 order-1 md:order-none size-10 rounded-full bg-white dark:bg-slate-800 border-2 border-primary z-10 flex items-center justify-center shrink-0">
                  <Icon className="text-xl" />
                </div>
                {i % 2 === 1 ? (
                  <div className="flex flex-col order-2 md:order-none ml-20 md:ml-0 md:pl-8 text-left">
                    <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                      {title}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400 mt-2">
                      {description}
                    </p>
                  </div>
                ) : (
                  <div className="hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </MarketingLayout>
  );
}

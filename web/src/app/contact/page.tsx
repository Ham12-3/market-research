import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import { ContactForm } from "@/components/marketing/ContactForm";
import { ScheduleDemoCard } from "@/components/marketing/ScheduleDemoCard";
import { FAQSection } from "@/components/marketing/FAQSection";
import { ContactFooter } from "@/components/marketing/ContactFooter";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      <MarketingHeader />
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-16">
        <div className="flex-1 flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h1 className="text-4xl lg:text-5xl font-extrabold leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">
              Get in touch
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg font-normal leading-relaxed max-w-xl">
              Request a demo or contact our sales team to see how we can
              accelerate your due diligence process.
            </p>
          </div>
          <ContactForm />
        </div>
        <div className="flex-1 flex flex-col gap-6">
          <ScheduleDemoCard />
        </div>
      </main>
      <FAQSection />
      <ContactFooter />
    </div>
  );
}

"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/data/faqs";
import { AnimatedSection } from "@/components/animations/animated-section";
import { SectionHeader } from "@/components/shared/page-hero";
export function FAQSection({ limit }: { limit?: number }) {
  const displayFaqs = limit ? faqs.slice(0, limit) : faqs;

  return (
    <section className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
        <AnimatedSection>
          <SectionHeader badge="FAQ" title="Frequently Asked Questions" description="Everything you need to know about partnering with NexusEdge." />
        </AnimatedSection>
        <AnimatedSection>
          <Accordion.Root type="single" collapsible className="space-y-3">
            {displayFaqs.map((faq, i) => (
              <Accordion.Item key={i} value={`faq-${i}`} className="rounded-2xl border border-border/50 bg-white dark:bg-dark overflow-hidden">
                <Accordion.Trigger className="flex w-full items-center justify-between p-5 text-left font-semibold hover:bg-light-green/30 dark:hover:bg-primary/5 transition-colors group cursor-pointer">
                  {faq.question}
                  <ChevronDown className="w-5 h-5 shrink-0 transition-transform group-data-[state=open]:rotate-180" />
                </Accordion.Trigger>
                <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">{faq.answer}</div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </AnimatedSection>
      </div>
    </section>
  );
}

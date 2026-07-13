"use client";

import { hiringProcess } from "@/lib/data/process";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animations/animated-section";
import { SectionHeader } from "@/components/shared/page-hero";

export function ProcessSection() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Our Process"
            title="A Proven 11-Step Hiring Framework"
            description="Transparent, structured, and designed to deliver quality hires with complete visibility at every stage."
          />
        </AnimatedSection>
        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-primary/20 -translate-x-1/2" />
          <StaggerContainer className="space-y-6">
            {hiringProcess.map((step, i) => (
              <StaggerItem key={step.step}>
                <div className={`flex items-center gap-6 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                    <div className={`inline-block p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow max-w-md ${i % 2 === 0 ? "lg:ml-auto" : ""}`}>
                      <span className="text-xs font-bold text-primary font-numbers">STEP {String(step.step).padStart(2, "0")}</span>
                      <h3 className="text-lg font-bold font-heading mt-1 mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                  <div className="hidden lg:flex w-10 h-10 rounded-full bg-primary text-dark font-bold text-sm items-center justify-center shrink-0 z-10 font-numbers">
                    {step.step}
                  </div>
                  <div className="flex-1 hidden lg:block" />
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}

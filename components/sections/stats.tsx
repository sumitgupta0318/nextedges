"use client";

import { stats } from "@/lib/data/stats";
import { AnimatedSection, Counter, StaggerContainer, StaggerItem } from "@/components/animations/animated-section";
import { SectionHeader } from "@/components/shared/page-hero";

export function StatsSection() {
  return (
    <section className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="By the Numbers"
            title="Delivering Measurable Impact"
            description="A decade of excellence in recruitment, backed by numbers that speak for themselves."
          />
        </AnimatedSection>
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="text-center p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow">
                <p className="text-3xl md:text-4xl font-bold font-numbers text-primary mb-2">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

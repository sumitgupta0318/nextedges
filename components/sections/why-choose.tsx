"use client";

import {
  Zap, Award, UserCheck, Building2, Cpu, Settings,
  Database, Eye, Handshake,
} from "lucide-react";
import { whyChooseUs } from "@/lib/data/why-choose-us";
import { AnimatedSection, StaggerContainer, StaggerItem, TiltCard } from "@/components/animations/animated-section";
import { SectionHeader } from "@/components/shared/page-hero";

const iconMap: Record<string, React.ElementType> = {
  Zap, Award, UserCheck, Building2, Cpu, Settings, Database, Eye, Handshake,
};

export function WhyChooseSection() {
  return (
    <section className="py-20 lg:py-28 bg-light-green/30 dark:bg-dark/50 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Why NexusEdge"
            title="The NexusEdge Advantage"
            description="What sets us apart in a crowded recruitment landscape — a relentless focus on quality, speed, and partnership."
          />
        </AnimatedSection>
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item) => {
            const Icon = iconMap[item.icon] || Zap;
            return (
              <StaggerItem key={item.title}>
                <TiltCard>
                  <div className="h-full p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold font-heading mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

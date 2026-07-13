"use client";

import Link from "next/link";
import { Target, Crown, FolderKanban, Users, ArrowRight } from "lucide-react";
import { recruitmentModels } from "@/lib/data/company";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animations/animated-section";
import { SectionHeader } from "@/components/shared/page-hero";

const iconMap: Record<string, React.ElementType> = { Target, Crown, FolderKanban, Users };

export function RecruitmentModelsSection() {
  return (
    <section className="py-20 lg:py-28 bg-light-green/30 dark:bg-dark/50">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <SectionHeader badge="Engagement Models" title="Flexible Recruitment Models" description="Choose the engagement model that aligns with your hiring volume, timeline, and strategic priorities." />
        </AnimatedSection>
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recruitmentModels.map((model) => {
            const Icon = iconMap[model.icon] || Target;
            return (
              <StaggerItem key={model.title}>
                <div className="h-full p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold font-heading mb-2">{model.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{model.description}</p>
                  <ul className="space-y-2">
                    {model.features.map((f) => (
                      <li key={f} className="text-xs text-muted-foreground flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
        <AnimatedSection className="text-center mt-10">
          <Link href="/contact" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
            Discuss Your Needs <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { caseStudies } from "@/lib/data/case-studies";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animations/animated-section";
import { SectionHeader } from "@/components/shared/page-hero";
import { Badge } from "@/components/ui/badge";

export function CaseStudiesSection({ limit }: { limit?: number }) {
  const display = limit ? caseStudies.slice(0, limit) : caseStudies;

  return (
    <section className="py-20 lg:py-28 bg-light-green/30 dark:bg-dark/50">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <SectionHeader badge="Success Stories" title="Client Success Stories" description="Real results from real partnerships. See how we've helped organizations transform their hiring outcomes." />
        </AnimatedSection>
        <StaggerContainer className="grid md:grid-cols-2 gap-6">
          {display.map((study) => (
            <StaggerItem key={study.slug}>
              <Link href={`/case-studies#${study.slug}`} className="block group">
                <div className="rounded-2xl bg-white dark:bg-dark border border-border/50 overflow-hidden card-glow">
                  <div className="h-48 relative">
                    <Image src={study.image} alt={study.title} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
                    <div className="absolute inset-0 bg-dark/20" />
                    <Badge className="absolute top-4 left-4 bg-white/90 text-dark">{study.industry}</Badge>
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-primary font-semibold mb-2">{study.client}</p>
                    <h3 className="text-xl font-bold font-heading mb-3 group-hover:text-primary transition-colors">{study.title}</h3>
                    <div className="flex gap-6 mb-4">
                      {study.metrics.map((m) => (
                        <div key={m.label}>
                          <p className="text-lg font-bold font-numbers text-primary">{m.value}</p>
                          <p className="text-xs text-muted-foreground">{m.label}</p>
                        </div>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Read Case Study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}

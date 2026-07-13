"use client";

import Link from "next/link";
import {
  Users, GraduationCap, Layers, Settings, ClipboardCheck,
  Landmark, FileText, Crown, Briefcase, Gift, ArrowRight,
} from "lucide-react";
import { services } from "@/lib/data/services";
import { AnimatedSection, StaggerContainer, StaggerItem, TiltCard } from "@/components/animations/animated-section";
import { SectionHeader } from "@/components/shared/page-hero";

const iconMap: Record<string, React.ElementType> = {
  Users, GraduationCap, Layers, Settings, ClipboardCheck,
  Landmark, FileText, Crown, Briefcase, Gift,
};

export function ServicesSection({ limit }: { limit?: number }) {
  const displayServices = limit ? services.slice(0, limit) : services;

  return (
    <section className="py-20 lg:py-28 bg-light-green/30 dark:bg-dark/50 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Our Services"
            title="Comprehensive Recruitment Solutions"
            description="From permanent placements to executive search, we offer end-to-end talent acquisition services tailored to your needs."
          />
        </AnimatedSection>
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayServices.map((service) => {
            const Icon = iconMap[service.icon] || Users;
            return (
              <StaggerItem key={service.slug}>
                <TiltCard>
                  <Link
                    href={`/services/${service.slug}`}
                    className="block h-full p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-lg font-bold font-heading mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">{service.shortDescription}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                      Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
        {limit && (
          <AnimatedSection className="text-center mt-10">
            <Link href="/services" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        )}
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import {
  TrendingUp, Heart, Building, Landmark, Smartphone, ShoppingBag,
  Globe, BookOpen, Headphones, Wallet, Shield, Car, Tv,
  ShoppingCart, Store, Factory, Truck, Radio, Code, Brain,
  Lock, Cloud, Layers,
} from "lucide-react";
import { industries } from "@/lib/data/industries";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animations/animated-section";
import { SectionHeader } from "@/components/shared/page-hero";

const iconMap: Record<string, React.ElementType> = {
  TrendingUp, Heart, Building, Landmark, Smartphone, ShoppingBag,
  Globe, BookOpen, Headphones, Wallet, Shield, Car, Tv,
  ShoppingCart, Store, Factory, Truck, Radio, Code, Brain,
  Lock, Cloud, Layers,
};

export function IndustriesSection({ limit }: { limit?: number }) {
  const display = limit ? industries.slice(0, limit) : industries;

  return (
    <section className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <SectionHeader
            badge="Industries"
            title="Specialized Across 23+ Verticals"
            description="Deep domain expertise powered by industry-specialist recruiters who understand your sector's unique talent landscape."
          />
        </AnimatedSection>
        <StaggerContainer className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {display.map((industry) => {
            const Icon = iconMap[industry.icon] || Building;
            return (
              <StaggerItem key={industry.slug}>
                <Link
                  href="/industries"
                  className="flex flex-col items-center gap-3 p-5 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow group text-center"
                >
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all">
                    <Icon className="w-5 h-5 text-primary group-hover:text-dark transition-colors" />
                  </div>
                  <span className="text-sm font-semibold">{industry.name}</span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}

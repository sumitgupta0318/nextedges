"use client";

import Link from "next/link";
import { Gift, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animations/animated-section";

export function CorporateGiftingSection() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection animation="fade-right">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark dark:text-primary text-sm font-medium mb-4">
              <Gift className="w-4 h-4" /> Corporate Gifting
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Premium Corporate Gifting Solutions
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Strengthen relationships and celebrate milestones with curated corporate gifting programs. From employee welcome kits to executive gift boxes, we deliver premium branded experiences.
            </p>
            <ul className="space-y-3 mb-8">
              {["Employee Welcome Kits", "Festive & Client Gifts", "Premium Executive Gifts", "Custom Branding & Bulk Orders"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm">
                  <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href="/corporate-gifting" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
              Explore Gifting <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
          <AnimatedSection animation="fade-left">
            <div className="grid grid-cols-2 gap-4">
              {["Welcome Kits", "Festive Gifts", "Executive Boxes", "Merchandise"].map((item, i) => (
                <div key={item} className={`rounded-2xl p-6 card-glow border border-border/50 bg-white dark:bg-dark ${i % 2 === 1 ? "mt-8" : ""}`}>
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                    <Gift className="w-5 h-5 text-primary" />
                  </div>
                  <p className="font-semibold text-sm">{item}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

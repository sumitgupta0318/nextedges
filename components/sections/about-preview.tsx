"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/animations/animated-section";
import { Counter } from "@/components/animations/animated-section";

export function AboutPreviewSection() {
  return (
    <section className="py-20 lg:py-28 relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <AnimatedSection animation="fade-right">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark dark:text-primary text-sm font-medium mb-4">
              About NexusEdge
            </span>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              A Decade of Recruitment Excellence
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Founded in 2014, NexusEdge has grown from a Mumbai-based recruitment firm to a pan-India talent partner serving 150+ enterprise clients across 23 industries. Our mission is simple: connect exceptional talent with organizations where they can thrive.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              We combine human expertise with cutting-edge technology to deliver hiring outcomes that transform businesses. Every placement is a partnership — built on trust, transparency, and a shared commitment to excellence.
            </p>
            <Link href="/about" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
              Our Story <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
          <AnimatedSection animation="fade-left">
            <div className="relative">
              <div className="rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/20 p-8 border border-primary/10">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center p-4">
                    <p className="text-3xl font-bold font-numbers text-primary"><Counter end={10} suffix="+" /></p>
                    <p className="text-sm text-muted-foreground mt-1">Years</p>
                  </div>
                  <div className="text-center p-4">
                    <p className="text-3xl font-bold font-numbers text-primary"><Counter end={3000} suffix="+" /></p>
                    <p className="text-sm text-muted-foreground mt-1">Placements</p>
                  </div>
                  <div className="text-center p-4">
                    <p className="text-3xl font-bold font-numbers text-primary"><Counter end={150} suffix="+" /></p>
                    <p className="text-sm text-muted-foreground mt-1">Clients</p>
                  </div>
                  <div className="text-center p-4">
                    <p className="text-3xl font-bold font-numbers text-primary"><Counter end={95} suffix="%" /></p>
                    <p className="text-sm text-muted-foreground mt-1">Retention</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

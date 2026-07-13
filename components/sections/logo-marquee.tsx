"use client";

import { clients } from "@/lib/data/clients";

export function LogoMarquee() {
  const doubled = [...clients, ...clients];

  return (
    <section className="py-12 border-y border-border/50 bg-white/50 dark:bg-dark/30 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8 mb-6">
        <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Trusted by Leading Organizations
        </p>
      </div>
      <div className="relative">
        <div className="flex animate-marquee whitespace-nowrap">
          {doubled.map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="mx-8 flex items-center justify-center min-w-[140px] h-12 text-lg font-semibold text-foreground/30 hover:text-foreground/60 transition-colors duration-300 grayscale hover:grayscale-0"
            >
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

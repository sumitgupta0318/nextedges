import type { Metadata } from "next";
import Image from "next/image";
import { createMetadata } from "@/lib/metadata";
import { PageHero, ContactCTA } from "@/components/shared/page-hero";
import { caseStudies } from "@/lib/data/case-studies";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = createMetadata({
  title: "Case Studies",
  description: "Explore how NexusEdge has helped organizations scale teams, reduce time-to-hire, and achieve measurable hiring outcomes.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero badge="Success Stories" title="Client Success Stories" description="Real partnerships, real results. See how we've transformed hiring outcomes for organizations across industries." />
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 space-y-12">
          {caseStudies.map((study) => (
            <div key={study.slug} id={study.slug} className="scroll-mt-32 rounded-3xl bg-white dark:bg-dark border border-border/50 overflow-hidden card-glow">
              <div className="grid lg:grid-cols-2">
                <div className="h-64 lg:h-auto relative min-h-[16rem]">
                  <Image src={study.image} alt={study.title} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
                  <Badge className="absolute top-6 left-6 bg-white/90 text-dark">{study.industry}</Badge>
                </div>
                <div className="p-8 lg:p-10">
                  <p className="text-sm text-primary font-semibold mb-2">{study.client}</p>
                  <h2 className="text-2xl font-bold font-heading mb-4">{study.title}</h2>
                  <div className="space-y-4 mb-6">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Challenge</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Solution</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{study.solution}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-1">Results</h3>
                      <ul className="space-y-1">
                        {study.results.map((r) => (
                          <li key={r} className="text-sm flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />{r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <div className="flex gap-8">
                    {study.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="text-2xl font-bold font-numbers text-primary">{m.value}</p>
                        <p className="text-xs text-muted-foreground">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <ContactCTA />
    </>
  );
}

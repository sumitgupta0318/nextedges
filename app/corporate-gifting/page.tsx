import type { Metadata } from "next";
import Link from "next/link";
import { Gift, CheckCircle, ArrowRight } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { PageHero, ContactCTA } from "@/components/shared/page-hero";
import { getServiceBySlug } from "@/lib/data/services";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = createMetadata({
  title: "Corporate Gifting",
  description: "Premium corporate gifting solutions — employee welcome kits, festive gifts, executive gift boxes, and custom branded merchandise.",
  path: "/corporate-gifting",
});

export default function CorporateGiftingPage() {
  const gifting = getServiceBySlug("corporate-gifting");

  return (
    <>
      <PageHero
        badge="Corporate Gifting"
        title="Premium Gifting That Makes an Impression"
        description="Curated corporate gifting programs that strengthen relationships, celebrate milestones, and reflect your brand's excellence."
      />
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {gifting?.features.map((feature) => (
              <div key={feature} className="p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Gift className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold font-heading">{feature}</h3>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-dark text-white p-10 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 mesh-gradient opacity-30" />
            <div className="relative z-10 max-w-2xl">
              <h2 className="text-3xl font-bold font-heading mb-4">Why Choose NexusEdge Gifting?</h2>
              <ul className="space-y-3 mb-8">
                {gifting?.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-white/80">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />{b}
                  </li>
                ))}
              </ul>
              <Button asChild size="lg">
                <Link href="/contact">Request a Catalog <ArrowRight className="w-4 h-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}

import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero, ContactCTA } from "@/components/shared/page-hero";
import { IndustriesSection } from "@/components/sections/industries";

export const metadata: Metadata = createMetadata({
  title: "Industries",
  description: "NexusEdge serves 23+ industries with specialized recruitment expertise — technology, BFSI, healthcare, manufacturing, and more.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        badge="Industries"
        title="Deep Expertise Across Every Vertical"
        description="Industry-specialist recruiters who understand your sector's talent landscape, compensation benchmarks, and hiring challenges."
      />
      <IndustriesSection />
      <ContactCTA />
    </>
  );
}

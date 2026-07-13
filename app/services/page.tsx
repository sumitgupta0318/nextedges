import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero, ContactCTA } from "@/components/shared/page-hero";
import { ServicesSection } from "@/components/sections/services";

export const metadata: Metadata = createMetadata({
  title: "Services",
  description: "Explore NexusEdge recruitment services — permanent hiring, campus recruitment, bulk hiring, executive search, HR consulting, and more.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="End-to-End Recruitment Solutions"
        description="From single placements to enterprise-wide hiring programs, we deliver comprehensive talent acquisition services across every industry and role level."
      />
      <ServicesSection />
      <ContactCTA />
    </>
  );
}

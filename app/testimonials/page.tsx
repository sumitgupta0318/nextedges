import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero, ContactCTA } from "@/components/shared/page-hero";
import { TestimonialsSection } from "@/components/sections/testimonials";

export const metadata: Metadata = createMetadata({
  title: "Testimonials",
  description: "Read what our clients say about partnering with NexusEdge for their most critical hiring needs.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <>
      <PageHero badge="Testimonials" title="Voices of Trust" description="Leaders from top organizations share their experience partnering with NexusEdge." />
      <TestimonialsSection />
      <ContactCTA />
    </>
  );
}

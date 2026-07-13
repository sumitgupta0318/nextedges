import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero, ContactCTA } from "@/components/shared/page-hero";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { StatsSection } from "@/components/sections/stats";

export const metadata: Metadata = createMetadata({
  title: "Why Choose Us",
  description: "Discover why 150+ enterprises trust NexusEdge — fast hiring, quality candidates, dedicated recruiters, and 95% client retention.",
  path: "/why-choose-us",
});

export default function WhyChooseUsPage() {
  return (
    <>
      <PageHero
        badge="Why NexusEdge"
        title="The Recruitment Partner You Can Trust"
        description="We don't just fill positions — we build talent partnerships that drive long-term business success."
      />
      <WhyChooseSection />
      <StatsSection />
      <ContactCTA />
    </>
  );
}

import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero, ContactCTA } from "@/components/shared/page-hero";
import { FAQSection } from "@/components/sections/faq";

export const metadata: Metadata = createMetadata({
  title: "FAQ",
  description: "Frequently asked questions about NexusEdge recruitment services, pricing, process, and candidate applications.",
  path: "/faq",
});

export default function FAQPage() {
  return (
    <>
      <PageHero badge="FAQ" title="Frequently Asked Questions" description="Find answers to common questions about our recruitment services, process, and partnership models." />
      <FAQSection />
      <ContactCTA />
    </>
  );
}

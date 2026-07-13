import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero, ContactCTA } from "@/components/shared/page-hero";
import { ProcessSection } from "@/components/sections/process";
import { RecruitmentModelsSection } from "@/components/sections/recruitment-models";

export const metadata: Metadata = createMetadata({
  title: "Our Process",
  description: "Our proven 11-step hiring framework delivers quality talent with complete transparency — from requirement gathering to post-joining support.",
  path: "/our-process",
});

export default function ProcessPage() {
  return (
    <>
      <PageHero
        badge="Our Process"
        title="A Structured Path to Exceptional Hires"
        description="Every engagement follows our proven framework — designed for speed, quality, and complete visibility."
      />
      <ProcessSection />
      <RecruitmentModelsSection />
      <ContactCTA />
    </>
  );
}

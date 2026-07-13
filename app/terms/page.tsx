import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/shared/page-hero";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = createMetadata({
  title: "Terms of Service",
  description: "NexusEdge terms of service — the terms and conditions governing use of our website and recruitment services.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero badge="Legal" title="Terms of Service" description="Last updated: January 1, 2026" />
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl prose dark:prose-invert">
          <h2>Agreement to Terms</h2>
          <p>By accessing or using {SITE.name}&apos;s website and services, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our services.</p>
          <h2>Services</h2>
          <p>{SITE.name} provides recruitment, staffing, HR consulting, and corporate gifting services. Service terms, fees, and deliverables are defined in individual engagement agreements between {SITE.name} and client organizations.</p>
          <h2>User Responsibilities</h2>
          <p>You agree to provide accurate information, maintain the confidentiality of your account credentials, and use our services only for lawful purposes. You may not misuse our platform, submit false information, or interfere with our operations.</p>
          <h2>Intellectual Property</h2>
          <p>All content on this website — including text, graphics, logos, and software — is the property of {SITE.name} and protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our written consent.</p>
          <h2>Limitation of Liability</h2>
          <p>{SITE.name} shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services. Our total liability shall not exceed the fees paid for the specific service in question.</p>
          <h2>Governing Law</h2>
          <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra.</p>
          <h2>Contact</h2>
          <p>For questions about these Terms, contact us at {SITE.email}.</p>
        </div>
      </section>
    </>
  );
}

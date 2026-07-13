import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/shared/page-hero";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "NexusEdge privacy policy — how we collect, use, and protect your personal information.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero badge="Legal" title="Privacy Policy" description={`Last updated: January 1, 2026`} />
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl prose dark:prose-invert">
          <h2>Introduction</h2>
          <p>{SITE.name} (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.</p>
          <h2>Information We Collect</h2>
          <p>We may collect personal information including your name, email address, phone number, company name, resume/CV, and other information you voluntarily provide through our contact forms, job applications, or newsletter subscriptions.</p>
          <h2>How We Use Your Information</h2>
          <p>We use collected information to provide recruitment services, respond to inquiries, process job applications, send marketing communications (with consent), improve our website, and comply with legal obligations.</p>
          <h2>Data Sharing</h2>
          <p>We do not sell your personal information. We may share data with client organizations for recruitment purposes (with your consent), service providers who assist our operations, and when required by law.</p>
          <h2>Data Security</h2>
          <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
          <h2>Your Rights</h2>
          <p>You have the right to access, correct, delete, or restrict processing of your personal data. Contact us at {SITE.email} to exercise these rights.</p>
          <h2>Cookies</h2>
          <p>We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can manage cookie preferences through your browser settings.</p>
          <h2>Contact Us</h2>
          <p>For questions about this Privacy Policy, contact us at {SITE.email} or {SITE.phone}.</p>
        </div>
      </section>
    </>
  );
}

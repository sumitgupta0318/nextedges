import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { SITE } from "@/lib/constants";
import { PageHero } from "@/components/shared/page-hero";
import { ContactForm } from "@/components/shared/contact-form";

export const metadata: Metadata = createMetadata({
  title: "Contact Us",
  description: "Get in touch with NexusEdge for recruitment, staffing, and corporate gifting inquiries. We're here to help.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero badge="Contact" title="Let's Start a Conversation" description="Whether you're looking to hire talent or explore partnership opportunities, our team is ready to help." />
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-bold font-heading mb-6">Send Us a Message</h2>
              <ContactForm />
            </div>
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow">
                <h3 className="font-bold font-heading mb-4">Contact Information</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Email</p>
                      <a href={`mailto:${SITE.email}`} className="text-muted-foreground hover:text-primary transition-colors">{SITE.email}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <a href={`tel:${SITE.phone}`} className="text-muted-foreground hover:text-primary transition-colors">{SITE.phone}</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Office</p>
                      <p className="text-muted-foreground">{SITE.address}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Working Hours</p>
                      <p className="text-muted-foreground">{SITE.workingHours}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden h-64 bg-light-green dark:bg-dark border border-border/50">
                <iframe
                  title="NexusEdge Office Location"
                  src="https://maps.google.com/maps?q=Bandra+Kurla+Complex+Mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

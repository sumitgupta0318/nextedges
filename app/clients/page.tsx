import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero, ContactCTA } from "@/components/shared/page-hero";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { clients } from "@/lib/data/clients";

export const metadata: Metadata = createMetadata({
  title: "Our Clients",
  description: "NexusEdge is trusted by 150+ enterprise clients including Tata, Infosys, HDFC Bank, Flipkart, and leading organizations across India.",
  path: "/clients",
});

export default function ClientsPage() {
  return (
    <>
      <PageHero badge="Our Clients" title="Trusted by Industry Leaders" description="We're proud to partner with 150+ enterprise organizations across technology, finance, healthcare, and consumer sectors." />
      <LogoMarquee />
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {clients.map((client) => (
              <div key={client} className="flex items-center justify-center p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow h-24">
                <span className="text-lg font-semibold text-foreground/40 hover:text-foreground/70 transition-colors text-center">{client}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}

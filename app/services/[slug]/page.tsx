import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, CheckCircle } from "lucide-react";
import { createMetadata } from "@/lib/metadata";
import { services, getServiceBySlug } from "@/lib/data/services";
import { PageHero, Breadcrumbs, ContactCTA } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return createMetadata({
    title: service.title,
    description: service.shortDescription,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero badge="Service" title={service.title} description={service.shortDescription} />
      <section className="py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: service.title }]} />
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <p className="text-muted-foreground leading-relaxed text-lg mb-8">{service.description}</p>
              <h2 className="text-2xl font-bold font-heading mb-6">What We Offer</h2>
              <div className="grid sm:grid-cols-2 gap-3 mb-10">
                {service.features.map((f) => (
                  <div key={f} className="flex items-center gap-3 p-3 rounded-xl bg-light-green/50 dark:bg-primary/5">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm font-medium">{f}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="sticky top-28 p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow">
                <h3 className="font-bold font-heading mb-4">Key Benefits</h3>
                <ul className="space-y-3 mb-6">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full">
                  <Link href="/contact">Get Started <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}

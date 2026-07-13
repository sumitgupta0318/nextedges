import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/shared/page-hero";
import { StatsSection } from "@/components/sections/stats";
import { coreValues, timeline, achievements } from "@/lib/data/company";
import { Shield, Star, Lightbulb, Handshake, Rocket } from "lucide-react";
import { ContactCTA } from "@/components/shared/page-hero";

const iconMap: Record<string, React.ElementType> = { Shield, Star, Lightbulb, Handshake, Rocket };

export const metadata: Metadata = createMetadata({
  title: "About Us",
  description: "Learn about NexusEdge — our mission, vision, values, and a decade of recruitment excellence serving 150+ enterprise clients.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Us"
        title="Building Careers, Transforming Businesses"
        description="For over a decade, NexusEdge has been the trusted recruitment partner for enterprises seeking exceptional talent across India and beyond."
      />
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-3xl font-bold font-heading mb-4">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                NexusEdge was founded in 2014 with a clear vision: to transform how organizations discover and hire talent. What began as a boutique recruitment firm in Mumbai has evolved into a pan-India talent partner serving 150+ enterprise clients across 23 industries.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our founders recognized that traditional recruitment was broken — slow, opaque, and focused on filling seats rather than building teams. They set out to create a new model: one that combines human expertise with technology, transparency with speed, and quality with scale.
              </p>
            </div>
            <div className="rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/10 p-8 border border-primary/10">
              <h3 className="text-xl font-bold font-heading mb-4">Mission</h3>
              <p className="text-muted-foreground mb-6">To connect exceptional talent with organizations where they can thrive, creating lasting value for businesses, professionals, and communities.</p>
              <h3 className="text-xl font-bold font-heading mb-4">Vision</h3>
              <p className="text-muted-foreground">To be the most trusted recruitment partner in Asia, setting the global standard for quality, innovation, and integrity in talent acquisition.</p>
            </div>
          </div>

          <h2 className="text-3xl font-bold font-heading text-center mb-12">Core Values</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6 mb-20">
            {coreValues.map((value) => {
              const Icon = iconMap[value.icon] || Shield;
              return (
                <div key={value.title} className="text-center p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold font-heading mb-2">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              );
            })}
          </div>

          <h2 className="text-3xl font-bold font-heading text-center mb-12">Our Journey</h2>
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-primary/20" />
            <div className="space-y-8">
              {timeline.map((item) => (
                <div key={item.year} className="flex gap-6 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary text-dark font-bold text-sm flex items-center justify-center shrink-0 z-10 font-numbers">
                    {item.year.slice(2)}
                  </div>
                  <div className="pt-2">
                    <h3 className="font-bold font-heading">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-20">
            <h2 className="text-3xl font-bold font-heading text-center mb-8">Achievements</h2>
            <div className="flex flex-wrap justify-center gap-4">
              {achievements.map((a) => (
                <span key={a} className="px-4 py-2 rounded-full bg-primary/10 text-sm font-medium text-primary-dark dark:text-primary">
                  {a}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <StatsSection />
      <ContactCTA />
    </>
  );
}

import { HeroSection } from "@/components/sections/hero";
import { LogoMarquee } from "@/components/sections/logo-marquee";
import { StatsSection } from "@/components/sections/stats";
import { AboutPreviewSection } from "@/components/sections/about-preview";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { ServicesSection } from "@/components/sections/services";
import { IndustriesSection } from "@/components/sections/industries";
import { ProcessSection } from "@/components/sections/process";
import { RecruitmentModelsSection } from "@/components/sections/recruitment-models";
import { CorporateGiftingSection } from "@/components/sections/corporate-gifting";
import { CaseStudiesSection } from "@/components/sections/case-studies";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { FAQSection } from "@/components/sections/faq";
import { BlogSection } from "@/components/sections/blog";
import { ContactCTA } from "@/components/shared/page-hero";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LogoMarquee />
      <StatsSection />
      <AboutPreviewSection />
      <WhyChooseSection />
      <ServicesSection limit={6} />
      <IndustriesSection limit={12} />
      <ProcessSection />
      <RecruitmentModelsSection />
      <CorporateGiftingSection />
      <CaseStudiesSection limit={2} />
      <TestimonialsSection />
      <LogoMarquee />
      <FAQSection limit={6} />
      <BlogSection limit={3} />
      <ContactCTA />
    </>
  );
}

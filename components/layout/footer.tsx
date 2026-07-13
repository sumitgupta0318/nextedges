import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaLinkedin, FaTwitter, FaInstagram, FaFacebook, FaYoutube } from "react-icons/fa";
import { SITE } from "@/lib/constants";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";
import { NewsletterForm } from "@/components/shared/newsletter-form";

const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Why Choose Us", href: "/why-choose-us" },
    { label: "Our Process", href: "/our-process" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Clients", href: "/clients" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Careers", href: "/careers" },
  ],
  resources: [
    { label: "Blog", href: "/blog" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
    { label: "Corporate Gifting", href: "/corporate-gifting" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-dark text-white relative overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-30" />
      <div className="relative container mx-auto px-4 lg:px-8 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
                <span className="text-dark font-bold text-base font-heading">N</span>
              </div>
              <span className="text-xl font-bold font-heading">
                Nexus<span className="text-primary">Edge</span>
              </span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Premium recruitment and staffing partner helping enterprises hire exceptional talent across 23+ industries.
            </p>
            <div className="space-y-3 text-sm text-white/60">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <a href={`mailto:${SITE.email}`} className="hover:text-primary transition-colors">{SITE.email}</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <a href={`tel:${SITE.phone}`} className="hover:text-primary transition-colors">{SITE.phone}</a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>{SITE.address}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-white/40">Company</h4>
            <ul className="space-y-2.5">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-primary transition-colors link-underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-white/40">Services</h4>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-white/60 hover:text-primary transition-colors link-underline">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-white/40">Industries</h4>
            <ul className="space-y-2.5">
              {industries.slice(0, 6).map((i) => (
                <li key={i.slug}>
                  <Link href="/industries" className="text-sm text-white/60 hover:text-primary transition-colors link-underline">{i.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-white/40">Resources</h4>
            <ul className="space-y-2.5 mb-6">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-primary transition-colors link-underline">{link.label}</Link>
                </li>
              ))}
            </ul>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-white/40">Legal</h4>
            <ul className="space-y-2.5">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/60 hover:text-primary transition-colors link-underline">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="max-w-md">
            <h4 className="font-semibold mb-2">Stay Updated</h4>
            <p className="text-sm text-white/60 mb-4">Get recruitment insights and industry trends delivered to your inbox.</p>
            <NewsletterForm variant="dark" />
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} NexusEdge. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {[
              { icon: FaLinkedin, href: SITE.social.linkedin },
              { icon: FaTwitter, href: SITE.social.twitter },
              { icon: FaInstagram, href: SITE.social.instagram },
              { icon: FaFacebook, href: SITE.social.facebook },
              { icon: FaYoutube, href: SITE.social.youtube },
            ].map(({ icon: Icon, href }) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

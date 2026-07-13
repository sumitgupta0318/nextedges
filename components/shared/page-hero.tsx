import Link from "next/link";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface PageHeroProps {
  badge?: string;
  title: string;
  description: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHero({ badge, title, description, className, children }: PageHeroProps) {
  return (
    <section className={cn("relative pt-32 pb-20 overflow-hidden", className)}>
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-secondary/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: "2s" }} />
      <div className="relative container mx-auto px-4 lg:px-8">
        {badge && <Badge className="mb-4">{badge}</Badge>}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading tracking-tight max-w-4xl mb-6">
          {title}
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  className,
}: {
  badge?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div className={cn(align === "center" && "text-center", "mb-12 lg:mb-16", className)}>
      {badge && <Badge className={cn("mb-4", align === "center" && "mx-auto")}>{badge}</Badge>}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-heading tracking-tight mb-4">
        {title}
      </h2>
      {description && (
        <p className={cn("text-muted-foreground text-lg leading-relaxed", align === "center" && "mx-auto max-w-2xl")}>
          {description}
        </p>
      )}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
      <Link href="/" className="hover:text-primary transition-colors">Home</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-2">
          <span>/</span>
          {item.href ? (
            <Link href={item.href} className="hover:text-primary transition-colors">{item.label}</Link>
          ) : (
            <span className="text-foreground font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function SectionDivider() {
  return <div className="section-divider my-0" />;
}

export function ContactCTA() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative rounded-3xl bg-dark text-white p-10 md:p-16 overflow-hidden">
          <div className="absolute inset-0 mesh-gradient opacity-50" />
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
              Ready to Build Your <span className="text-primary">Dream Team</span>?
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Partner with NexusEdge and experience recruitment that delivers quality talent, faster timelines, and measurable results.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contact" className="inline-flex h-12 items-center px-8 rounded-xl bg-primary text-dark font-semibold hover:bg-primary-dark hover:scale-[1.02] transition-all">
                Book a Consultation
              </Link>
              <Link href="/services" className="inline-flex h-12 items-center px-8 rounded-xl border-2 border-white/20 text-white font-semibold hover:bg-white/10 hover:scale-[1.02] transition-all">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, X, Search, ChevronDown, Sun, Moon,
  Users, GraduationCap, Layers, Settings, ClipboardCheck,
  Landmark, FileText, Crown, Briefcase, Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchDialog } from "@/components/layout/search-dialog";
import { cn } from "@/lib/utils";
import { services } from "@/lib/data/services";
import { industries } from "@/lib/data/industries";

const iconMap: Record<string, React.ElementType> = {
  Users, GraduationCap, Layers, Settings, ClipboardCheck,
  Landmark, FileText, Crown, Briefcase, Gift,
};

const navLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", mega: true },
  { label: "Industries", href: "/industries" },
  { label: "Why Us", href: "/why-choose-us" },
  { label: "Process", href: "/our-process" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[9990] transition-all duration-500",
          scrolled
            ? "bg-white/90 dark:bg-dark/90 backdrop-blur-xl shadow-sm border-b border-border/50 py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-dark font-bold text-base font-heading">N</span>
            </div>
            <span className="text-xl font-bold font-heading tracking-tight">
              Nexus<span className="text-primary">Edge</span>
            </span>
          </Link>

          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.mega && setMegaOpen(true)}
                onMouseLeave={() => link.mega && setMegaOpen(false)}
              >
                <Link
                  href={link.href}
                  className="px-3 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-colors rounded-lg hover:bg-light-green/50 dark:hover:bg-primary/5 flex items-center gap-1"
                >
                  {link.label}
                  {link.mega && <ChevronDown className="w-3.5 h-3.5" />}
                </Link>

                {link.mega && (
                  <AnimatePresence>
                    {megaOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[700px]"
                      >
                        <div className="bg-white dark:bg-dark rounded-2xl shadow-2xl border border-border/50 p-6 grid grid-cols-2 gap-3">
                          {services.slice(0, 8).map((service) => {
                            const Icon = iconMap[service.icon] || Users;
                            return (
                              <Link
                                key={service.slug}
                                href={`/services/${service.slug}`}
                                className="flex items-start gap-3 p-3 rounded-xl hover:bg-light-green/50 dark:hover:bg-primary/5 transition-colors group"
                              >
                                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                                  <Icon className="w-4.5 h-4.5 text-primary" />
                                </div>
                                <div>
                                  <p className="text-sm font-semibold">{service.title}</p>
                                  <p className="text-xs text-muted-foreground line-clamp-1">{service.shortDescription}</p>
                                </div>
                              </Link>
                            );
                          })}
                          <Link
                            href="/services"
                            className="col-span-2 text-center text-sm font-semibold text-primary hover:underline pt-2"
                          >
                            View All Services →
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-light-green/50 dark:hover:bg-primary/5 transition-colors cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-light-green/50 dark:hover:bg-primary/5 transition-colors cursor-pointer"
              aria-label="Toggle theme"
            >
              <Sun className="w-4.5 h-4.5 hidden dark:block" />
              <Moon className="w-4.5 h-4.5 block dark:hidden" />
            </button>
            <Button asChild size="sm" className="hidden md:inline-flex">
              <Link href="/contact">Book Consultation</Link>
            </Button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="xl:hidden w-9 h-9 rounded-xl flex items-center justify-center hover:bg-light-green/50 transition-colors cursor-pointer"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="xl:hidden bg-white dark:bg-dark border-t border-border/50 overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4 space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-4 py-3 text-sm font-medium rounded-xl hover:bg-light-green/50 dark:hover:bg-primary/5 transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="pt-2">
                  <Button asChild className="w-full">
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>Book Consultation</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}

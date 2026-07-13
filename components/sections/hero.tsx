"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/animations/animated-section";
import { FloatingParticles } from "@/components/animations/floating-particles";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 mesh-gradient" />
      <FloatingParticles />
      <div className="absolute top-1/4 -right-32 w-[500px] h-[500px] bg-primary/15 rounded-full blur-3xl animate-blob" />
      <div className="absolute bottom-1/4 -left-32 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-3xl animate-blob" style={{ animationDelay: "3s" }} />

      <div className="relative container mx-auto px-4 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark dark:text-primary text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Trusted by 150+ Enterprise Clients
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-heading tracking-tight leading-[1.1] mb-6"
            >
              Connecting Businesses with{" "}
              <span className="gradient-text">Exceptional Talent</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg"
            >
              Helping companies hire faster while empowering professionals with meaningful careers. Your strategic partner in talent acquisition across 23+ industries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <MagneticButton>
                <Button asChild size="lg">
                  <Link href="/contact">Hire Talent <ArrowRight className="w-4 h-4" /></Link>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button asChild variant="outline" size="lg">
                  <Link href="/careers">Find Jobs</Link>
                </Button>
              </MagneticButton>
              <MagneticButton>
                <Button asChild variant="ghost" size="lg">
                  <Link href="/contact" className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 text-primary fill-primary" />
                    </div>
                    Book Consultation
                  </Link>
                </Button>
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="bg-white dark:bg-dark rounded-3xl shadow-2xl border border-border/50 p-6 glow-primary">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-xs text-muted-foreground">Hiring Dashboard</p>
                    <p className="text-lg font-bold font-heading">Live Metrics</p>
                  </div>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-primary" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { label: "Active Roles", value: "47", change: "+12%" },
                    { label: "Candidates", value: "1,284", change: "+28%" },
                    { label: "Interviews", value: "86", change: "+15%" },
                    { label: "Offers", value: "23", change: "+8%" },
                  ].map((metric) => (
                    <div key={metric.label} className="bg-light-green/50 dark:bg-primary/5 rounded-xl p-4">
                      <p className="text-xs text-muted-foreground mb-1">{metric.label}</p>
                      <p className="text-2xl font-bold font-numbers">{metric.value}</p>
                      <p className="text-xs text-primary font-medium">{metric.change}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {["Senior React Developer", "Product Manager", "Data Scientist"].map((role, i) => (
                    <div key={role} className="flex items-center justify-between p-3 rounded-xl bg-muted/50">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
                          {i + 1}
                        </div>
                        <span className="text-sm font-medium">{role}</span>
                      </div>
                      <span className="text-xs text-primary font-medium">Active</span>
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 bg-white dark:bg-dark rounded-2xl shadow-xl border border-border/50 p-4"
              >
                <p className="text-xs text-muted-foreground">Placements</p>
                <p className="text-2xl font-bold font-numbers text-primary">3,000+</p>
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -left-6 bg-white dark:bg-dark rounded-2xl shadow-xl border border-border/50 p-4"
              >
                <p className="text-xs text-muted-foreground">Retention</p>
                <p className="text-2xl font-bold font-numbers text-primary">95%</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

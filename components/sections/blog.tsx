"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock, User } from "lucide-react";
import { blogPosts } from "@/lib/data/blog";
import { formatDate } from "@/lib/utils";
import { AnimatedSection, StaggerContainer, StaggerItem } from "@/components/animations/animated-section";
import { SectionHeader } from "@/components/shared/page-hero";
import { Badge } from "@/components/ui/badge";

export function BlogSection({ limit = 3 }: { limit?: number }) {
  const posts = blogPosts.slice(0, limit);

  return (
    <section className="py-20 lg:py-28 bg-light-green/30 dark:bg-dark/50">
      <div className="container mx-auto px-4 lg:px-8">
        <AnimatedSection>
          <SectionHeader badge="Insights" title="Latest from Our Blog" description="Recruitment trends, hiring strategies, and industry insights from our team of experts." />
        </AnimatedSection>
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <StaggerItem key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="block group">
                <article className="rounded-2xl bg-white dark:bg-dark border border-border/50 overflow-hidden card-glow h-full">
                  <div className="relative h-48">
                    <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                  </div>
                  <div className="p-6">
                    <Badge className="mb-3">{post.category}</Badge>
                    <h3 className="text-lg font-bold font-heading mb-2 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                      </div>
                      <span>{formatDate(post.date)}</span>
                    </div>
                  </div>
                </article>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <AnimatedSection className="text-center mt-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-primary font-semibold hover:underline">
            View All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

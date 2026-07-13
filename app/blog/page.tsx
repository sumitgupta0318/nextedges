"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Clock, User, ArrowRight } from "lucide-react";
import { blogPosts, blogCategories } from "@/lib/data/blog";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function BlogPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = blogPosts.filter((p) => {
    const matchesQuery = p.title.toLowerCase().includes(query.toLowerCase()) || p.excerpt.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || p.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <>
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="relative container mx-auto px-4 lg:px-8">
          <Badge className="mb-4">Blog & Insights</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Recruitment Insights</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mb-8">Expert perspectives on hiring trends, talent strategies, and industry developments.</p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input placeholder="Search articles..." value={query} onChange={(e) => setQuery(e.target.value)} className="pl-10" />
            </div>
            <select value={category} onChange={(e) => setCategory(e.target.value)} className="h-11 px-4 rounded-xl border border-border bg-white dark:bg-dark text-sm">
              <option value="All">All Categories</option>
              {blogCategories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </section>
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="block group">
                <article className="rounded-2xl bg-white dark:bg-dark border border-border/50 overflow-hidden card-glow h-full">
                  <div className="relative h-48">
                    <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                  </div>
                  <div className="p-6">
                    <Badge className="mb-3">{post.category}</Badge>
                    <h2 className="text-lg font-bold font-heading mb-2 group-hover:text-primary transition-colors">{post.title}</h2>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

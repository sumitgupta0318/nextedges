"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { services } from "@/lib/data/services";
import { blogPosts } from "@/lib/data/blog";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    if (open) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  const filteredServices = services.filter(
    (s) => s.title.toLowerCase().includes(query.toLowerCase()) || s.shortDescription.toLowerCase().includes(query.toLowerCase())
  );
  const filteredBlogs = blogPosts.filter(
    (b) => b.title.toLowerCase().includes(query.toLowerCase()) || b.excerpt.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[10001] flex items-start justify-center pt-[15vh]">
      <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm" onClick={() => onOpenChange(false)} />
      <div className="relative w-full max-w-2xl mx-4 bg-white dark:bg-dark rounded-2xl shadow-2xl border border-border/50 overflow-hidden">
        <div className="flex items-center gap-3 p-4 border-b border-border/50">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services, blog posts..."
            className="flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden sm:inline-flex h-6 items-center gap-1 rounded border border-border px-2 text-xs text-muted-foreground">ESC</kbd>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-4 space-y-4">
          {filteredServices.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Services</p>
              {filteredServices.slice(0, 4).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  onClick={() => onOpenChange(false)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-light-green/50 dark:hover:bg-primary/5 transition-colors group"
                >
                  <span className="text-sm font-medium">{s.title}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                </Link>
              ))}
            </div>
          )}
          {filteredBlogs.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Blog</p>
              {filteredBlogs.slice(0, 4).map((b) => (
                <Link
                  key={b.slug}
                  href={`/blog/${b.slug}`}
                  onClick={() => onOpenChange(false)}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-light-green/50 dark:hover:bg-primary/5 transition-colors group"
                >
                  <span className="text-sm font-medium">{b.title}</span>
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                </Link>
              ))}
            </div>
          )}
          {query && filteredServices.length === 0 && filteredBlogs.length === 0 && (
            <p className="text-center text-sm text-muted-foreground py-8">No results found for &ldquo;{query}&rdquo;</p>
          )}
        </div>
      </div>
    </div>
  );
}

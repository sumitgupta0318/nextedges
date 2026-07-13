import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, User } from "lucide-react";
import { blogPosts, getBlogBySlug } from "@/lib/data/blog";
import { createMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";
import { Breadcrumbs } from "@/components/shared/page-hero";
import { Badge } from "@/components/ui/badge";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) return {};
  return createMetadata({ title: post.title, description: post.excerpt, path: `/blog/${slug}` });
}

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  const paragraphs = post.content.split("\n\n");

  return (
    <>
      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl">
          <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />
          <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-primary hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <Badge className="mb-4">{post.category}</Badge>
          <h1 className="text-3xl md:text-4xl font-bold font-heading mb-4">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <span className="flex items-center gap-1"><User className="w-4 h-4" />{post.author}, {post.authorRole}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{post.readTime}</span>
            <span>{formatDate(post.date)}</span>
          </div>
          <div className="relative h-64 rounded-2xl overflow-hidden mb-10">
            <Image src={post.image} alt={post.title} fill className="object-cover" sizes="(min-width: 1024px) 768px, 100vw" />
          </div>
          <article className="prose prose-lg dark:prose-invert max-w-none">
            {paragraphs.map((para, i) => {
              if (para.startsWith("## ")) {
                return <h2 key={i} className="text-2xl font-bold font-heading mt-8 mb-4">{para.replace("## ", "")}</h2>;
              }
              return <p key={i} className="text-muted-foreground leading-relaxed mb-4">{para}</p>;
            })}
          </article>
        </div>
      </section>
    </>
  );
}

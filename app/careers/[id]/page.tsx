import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Clock, ArrowLeft } from "lucide-react";
import { jobs, getJobById } from "@/lib/data/jobs";
import { createMetadata } from "@/lib/metadata";
import { Breadcrumbs } from "@/components/shared/page-hero";
import { Badge } from "@/components/ui/badge";
import { JobApplicationForm } from "@/components/shared/job-application-form";

export function generateStaticParams() {
  return jobs.map((j) => ({ id: j.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) return {};
  return createMetadata({ title: job.title, description: job.description, path: `/careers/${id}` });
}

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = getJobById(id);
  if (!job) notFound();

  return (
    <>
      <section className="pt-32 pb-12">
        <div className="container mx-auto px-4 lg:px-8">
          <Breadcrumbs items={[{ label: "Careers", href: "/careers" }, { label: job.title }]} />
          <Link href="/careers" className="inline-flex items-center gap-1 text-sm text-primary hover:underline mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Jobs
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold font-heading mb-4">{job.title}</h1>
          <div className="flex flex-wrap gap-3 mb-8">
            <Badge><MapPin className="w-3 h-3 mr-1" />{job.location}</Badge>
            <Badge>{job.department}</Badge>
            <Badge>{job.experience}</Badge>
            <Badge>{job.type}</Badge>
          </div>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-xl font-bold font-heading mb-3">About the Role</h2>
                <p className="text-muted-foreground leading-relaxed">{job.description}</p>
              </div>
              <div>
                <h2 className="text-xl font-bold font-heading mb-3">Requirements</h2>
                <ul className="space-y-2">
                  {job.requirements.map((r) => (
                    <li key={r} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />{r}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-xl font-bold font-heading mb-3">Responsibilities</h2>
                <ul className="space-y-2">
                  {job.responsibilities.map((r) => (
                    <li key={r} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />{r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div>
              <div className="sticky top-28 p-6 rounded-2xl bg-white dark:bg-dark border border-border/50">
                <h3 className="font-bold font-heading mb-4">Apply for this Position</h3>
                <JobApplicationForm jobTitle={job.title} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

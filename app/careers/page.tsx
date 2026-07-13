"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Clock, ArrowRight } from "lucide-react";
import { jobs, departments, locations } from "@/lib/data/jobs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function CareersPage() {
  const [deptFilter, setDeptFilter] = useState("All");
  const [locFilter, setLocFilter] = useState("All");

  const filtered = jobs.filter((j) => {
    if (deptFilter !== "All" && j.department !== deptFilter) return false;
    if (locFilter !== "All" && j.location !== locFilter) return false;
    return true;
  });

  return (
    <>
      <section className="relative pt-32 pb-12 overflow-hidden">
        <div className="absolute inset-0 mesh-gradient" />
        <div className="relative container mx-auto px-4 lg:px-8">
          <Badge className="mb-4">Careers at NexusEdge</Badge>
          <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">Join Our Team</h1>
          <p className="text-lg text-muted-foreground max-w-2xl">Help us transform how the world hires. Explore open positions and build your career with NexusEdge.</p>
        </div>
      </section>
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap gap-4 mb-8">
            <select value={deptFilter} onChange={(e) => setDeptFilter(e.target.value)} className="h-10 px-4 rounded-xl border border-border bg-white dark:bg-dark text-sm">
              <option value="All">All Departments</option>
              {departments.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={locFilter} onChange={(e) => setLocFilter(e.target.value)} className="h-10 px-4 rounded-xl border border-border bg-white dark:bg-dark text-sm">
              <option value="All">All Locations</option>
              {locations.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div className="space-y-4">
            {filtered.map((job) => (
              <Link key={job.id} href={`/careers/${job.id}`} className="block group">
                <div className="p-6 rounded-2xl bg-white dark:bg-dark border border-border/50 card-glow flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold font-heading group-hover:text-primary transition-colors">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{job.location}</span>
                      <span>{job.department}</span>
                      <span>{job.experience}</span>
                      <span>{job.type}</span>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="shrink-0">
                    Apply Now <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </Link>
            ))}
            {filtered.length === 0 && (
              <p className="text-center text-muted-foreground py-12">No positions match your filters.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

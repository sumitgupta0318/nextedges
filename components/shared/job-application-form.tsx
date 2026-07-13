"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  experience: z.string().min(1),
  coverLetter: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function JobApplicationForm({ jobTitle }: { jobTitle: string }) {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { isSubmitting } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 1000));
    setSubmitted(true);
  };

  if (submitted) {
    return <p className="text-sm text-primary font-medium">Application submitted! We&apos;ll be in touch soon.</p>;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input type="hidden" value={jobTitle} />
      <div>
        <Label htmlFor="app-name">Full Name</Label>
        <Input id="app-name" {...register("name")} className="mt-1" />
      </div>
      <div>
        <Label htmlFor="app-email">Email</Label>
        <Input id="app-email" type="email" {...register("email")} className="mt-1" />
      </div>
      <div>
        <Label htmlFor="app-phone">Phone</Label>
        <Input id="app-phone" {...register("phone")} className="mt-1" />
      </div>
      <div>
        <Label htmlFor="app-exp">Years of Experience</Label>
        <Input id="app-exp" {...register("experience")} className="mt-1" />
      </div>
      <div>
        <Label htmlFor="app-cover">Cover Letter</Label>
        <Textarea id="app-cover" {...register("coverLetter")} className="mt-1" />
      </div>
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit Application"}
      </Button>
    </form>
  );
}

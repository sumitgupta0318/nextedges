"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NewsletterFormProps {
  variant?: "default" | "dark";
  onSuccess?: () => void;
}

export function NewsletterForm({ variant = "default", onSuccess }: NewsletterFormProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
      setEmail("");
      onSuccess?.();
    }, 1000);
  };

  if (status === "success") {
    return <p className={cn("text-sm font-medium", variant === "dark" ? "text-primary" : "text-primary-dark")}>Thank you for subscribing!</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className={cn(variant === "dark" && "bg-white/10 border-white/20 text-white placeholder:text-white/40")}
      />
      <Button type="submit" size="sm" disabled={status === "loading"}>
        {status === "loading" ? "..." : "Subscribe"}
      </Button>
    </form>
  );
}

"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { NewsletterForm } from "@/components/shared/newsletter-form";

export function NewsletterPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("newsletter-dismissed");
    if (!dismissed) {
      const timer = setTimeout(() => setVisible(true), 15000);
      return () => clearTimeout(timer);
    }
  }, []);

  const dismiss = () => {
    localStorage.setItem("newsletter-dismissed", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9996] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-dark/50 backdrop-blur-sm" onClick={dismiss} />
      <div className="relative bg-white dark:bg-dark rounded-3xl p-8 max-w-md w-full shadow-2xl">
        <button onClick={dismiss} className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center hover:bg-muted transition-colors cursor-pointer">
          <X className="w-4 h-4" />
        </button>
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">📬</span>
          </div>
          <h3 className="text-xl font-bold font-heading mb-2">Stay Ahead in Talent</h3>
          <p className="text-sm text-muted-foreground">Get weekly recruitment insights, hiring trends, and industry reports.</p>
        </div>
        <NewsletterForm onSuccess={dismiss} />
      </div>
    </div>
  );
}

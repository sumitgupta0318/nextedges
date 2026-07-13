"use client";

import Link from "next/link";
import { MessageCircle, Calendar } from "lucide-react";
import { SITE } from "@/lib/constants";

export function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <Link
        href="/contact"
        className="w-12 h-12 rounded-full bg-dark text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all group"
        aria-label="Book consultation"
      >
        <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
      </Link>
      <a
        href={`https://wa.me/${SITE.whatsapp.replace(/[^0-9]/g, "")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
      </a>
    </div>
  );
}

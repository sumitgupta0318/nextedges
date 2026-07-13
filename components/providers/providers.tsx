"use client";

import { ThemeProvider } from "next-themes";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { LoadingScreen } from "@/components/layout/loading-screen";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { CursorGlow } from "@/components/animations/cursor-glow";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/layout/back-to-top";
import { FloatingButtons } from "@/components/layout/floating-buttons";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { NewsletterPopup } from "@/components/layout/newsletter-popup";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
      <SmoothScroll>
        <LoadingScreen />
        <ScrollProgress />
        <CursorGlow />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <FloatingButtons />
        <CookieConsent />
        <NewsletterPopup />
      </SmoothScroll>
    </ThemeProvider>
  );
}

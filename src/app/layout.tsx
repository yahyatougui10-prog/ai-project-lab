import type { Metadata } from "next";
import { Suspense } from "react";
import { Noto_Sans_Arabic, Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
});

const plusJakartaHeading = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600", "700", "800"],
});

const notoArabic = Noto_Sans_Arabic({
  variable: "--font-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "AI Project Lab",
    template: "%s · AI Project Lab",
  },
  description:
    "Transform a student idea into a real project with AI-generated briefs, workflows, and Kanban tasks.",
};

function HeaderFallback() {
  return (
    <header className="relative z-[100] h-20">
      <div className="navbar h-16" />
    </header>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${plusJakarta.variable} ${plusJakartaHeading.variable} ${notoArabic.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <div className="ambient-backdrop" aria-hidden />
        <div className="relative z-10 flex min-h-full flex-col">
          <Suspense fallback={<HeaderFallback />}>
            <SiteHeader />
          </Suspense>
          <main className="flex flex-1 flex-col">{children}</main>
          <SiteFooter />
          <Toaster />
        </div>
      </body>
    </html>
  );
}

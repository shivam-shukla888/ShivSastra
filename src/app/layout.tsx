import WheelMotion from "./WheelMotion";
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/motion";
import { SITE_URL } from "@/lib/site";
import { ShivSastraAssistant } from "@/components/ai/ShivSastraAssistant";

export const metadata: Metadata = {
  title: {
    template: "%s | SHIVSASTRA",
    default: "SHIVSASTRA — Shivam Shukla | AI & Backend Engineering",
  },
  description:
    "Shivam Shukla is an AI Engineer and Backend Developer building AI-powered products, agentic workflows, and reliable backend systems through SHIVSASTRA.",
  keywords: [
    "JIOSI",
    "JIOSI Inbox",
    "Agentic AI",
    "Email Productivity",
    "Software Architecture",
    "Workflow Automation",
    "Next.js",
    "Spring Boot",
  ],
  authors: [{ name: "Shivam Shukla" }],
  creator: "Shivam Shukla",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "SHIVSASTRA",
    title: "SHIVSASTRA — Shivam Shukla | AI & Backend Engineering",
    description:
      "Shivam Shukla is an AI Engineer and Backend Developer building AI-powered products, agentic workflows, and reliable backend systems through SHIVSASTRA.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "JIOSI — Intelligent Software Systems & AI Innovation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SHIVSASTRA — Shivam Shukla | AI & Backend Engineering",
    description:
      "Shivam Shukla is an AI Engineer and Backend Developer building AI-powered products, agentic workflows, and reliable backend systems through SHIVSASTRA.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#F5F2ED",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" data-scroll-behavior="smooth"
      className="antialiased"
    >
      <body className="min-h-screen flex flex-col bg-[var(--color-canvas-primary)] text-[var(--color-ink-primary)] font-body">
        {/* Accessible Keyboard Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#1A1D20] focus:text-[#F5F2ED] focus:font-mono focus:text-xs focus:uppercase focus:tracking-wider focus:border focus:border-[#C09F80] focus:outline-none focus:shadow-md"
        >
          Skip to content
        </a>
        <MotionProvider>
          <WheelMotion />
          <Navbar />
          <main id="main-content" tabIndex={-1} className="flex-1 w-full focus:outline-none">
            {children}
          </main>
          <Footer />
          <ShivSastraAssistant />
        </MotionProvider>
      </body>
    </html>
  );
}

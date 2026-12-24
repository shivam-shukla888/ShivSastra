import Workbench from "./Workbench";
import React from "react";
import Link from "next/link";
import { SectionContainer } from "@/components/layout/SectionContainer";
import { PageBackground } from "@/components/ui/PageBackground";
import { InnerPageEntrance } from "@/components/layout/InnerPageEntrance";
import { getPublishedLabEntries } from "@/lib/lab";
import {
  ArrowRight,
  ArrowLeft,
} from "@phosphor-icons/react/dist/ssr";

import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export const metadata = {
  title: "Lab — Experiments & Technical Notes",
  description: "Personal sandbox for experimental ideas, software builds, and technical notes.",
  alternates: {
    canonical: absoluteUrl("/lab"),
  },
  openGraph: {
    title: "Lab — Shivam Shukla",
    description: "Personal sandbox for experimental ideas, software builds, and technical notes.",
    url: absoluteUrl("/lab"),
    type: "website",
    siteName: "ShivSastra",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Personal Lab & Sandbox — Shivam Shukla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lab — Shivam Shukla",
    description: "Personal sandbox for experimental ideas, software builds, and technical notes.",
    images: ["/og-image.png"],
  },
};

export default async function LabPage() {
  const entries = await getPublishedLabEntries();

  return (
    <div className="editorial relative w-full lead-space overflow-hidden bg-[var(--paper)] text-[var(--ink)]">
      {/* Warm atmospheric light wash */}
      <div className="hero-glow-warm pointer-events-none" />
      <div className="hero-glow-right pointer-events-none" />

      <PageBackground
        src="/images/backgrounds/lab.webp"
        opacity={0.18}
        position="top"
      />
      <SectionContainer className="relative z-10">
        <div className="space-y-10">
          <Workbench/>
          {entries.length>0 && <section><h2 className="font-display text-3xl mb-6">Lab notes</h2><div className="divide-y divide-[#D7CEC7] border-y border-[#D7CEC7]">
                  {entries.map((entry) => (
                    <article key={entry.id} className="py-8 space-y-4 group">
                      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                        <div className="flex items-center gap-2">
                          <span className="text-[#76323F] uppercase tracking-[0.12em] font-semibold">
                            {entry.category}
                          </span>
                          <span className="text-[#D7CEC7]">•</span>
                          <span className="text-[#565656] uppercase tracking-[0.08em]">
                            {entry.status}
                          </span>
                        </div>
                        {entry.publishedAt && (
                          <time
                            dateTime={entry.publishedAt}
                            className="text-[#565656]"
                          >
                            {new Date(entry.publishedAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </time>
                        )}
                      </div>

                      <h2 className="font-display text-2xl sm:text-3xl text-[#1A1D20] group-hover:text-[#76323F] transition-colors">
                        <Link href={`/lab/${entry.slug}`} className="block">
                          {entry.title}
                        </Link>
                      </h2>

                      {entry.contentMarkdown && (
                        <p className="font-sans text-sm text-[#565656] line-clamp-3 leading-relaxed">
                          {entry.contentMarkdown.split("\n\n")[0].replace(/^#+\s*/, "")}
                        </p>
                      )}

                      {entry.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-2">
                          {entry.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-0.5 border border-[#D7CEC7] text-[#565656] bg-[#FAF8F5]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="pt-2">
                        <Link
                          href={`/lab/${entry.slug}`}
                          className="inline-flex items-center gap-1.5 font-sans font-medium text-xs text-[#1A1D20] group-hover:text-[#76323F] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#76323F]"
                        >
                          <span>Read Entry</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
</section>}
          {/* Navigation Return */}
          <InnerPageEntrance delayIndex={2}>
            <div className="pt-4">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-sans text-xs text-[#565656] hover:text-[#76323F] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#76323F]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Home</span>
              </Link>
            </div>
          </InnerPageEntrance>
        </div>
      </SectionContainer>
    </div>
  );
}

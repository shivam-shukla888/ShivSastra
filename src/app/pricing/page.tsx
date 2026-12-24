import { Rates } from "@/components/studio/Studio";
import { absoluteUrl, serializeJsonLd } from "@/lib/site";
import type { Metadata } from "next";
import { getPublishedStoreProducts } from "@/lib/products";
export const metadata: Metadata = {
  title: "Pricing & Plans — Transparent Agentic AI & Software | SHIVSASTRA",
  description:
    "Transparent pricing for SHIVSASTRA Agentic AI systems, workflow automation packages, and digital developer toolkits. Built with human-in-the-loop safeguards and 7-day evaluations.",
  alternates: {
    canonical: absoluteUrl("/pricing"),
  },
  openGraph: {
    title: "Pricing & Plans — SHIVSASTRA",
    description:
      "Transparent pricing for SHIVSASTRA Agentic AI systems, workflow automation packages, and digital developer toolkits.",
    url: absoluteUrl("/pricing"),
    type: "website",
    siteName: "SHIVSASTRA",
  },
};

export default async function PricingPage() {
  const products = await getPublishedStoreProducts();
  const pricingJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Pricing & Plans — SHIVSASTRA",
    description: "Transparent pricing for SHIVSASTRA Agentic AI systems and software.",
    url: absoluteUrl("/pricing"),
  };

  return (<>
<script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(pricingJsonLd) }}
      />
<Rates items={products}/>
</>);
}

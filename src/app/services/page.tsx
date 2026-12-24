import { StudioServices } from "@/components/studio/Studio";
import { absoluteUrl, serializeJsonLd } from "@/lib/site";
import type { Metadata } from "next";
import { SERVICE_PACKAGES, SERVICE_FAQS } from "@/data/services-data";
export const revalidate = 60;

export const metadata: Metadata = {
  title: "Agentic AI Services & Workflow Automation — SHIVSASTRA",
  description:
    "Production Agentic AI systems, workflow automations, and multi-agent architectures for growing businesses. Built on client-controlled infrastructure with deterministic safeguards and complete data sovereignty.",
  alternates: {
    canonical: absoluteUrl("/services"),
  },
  openGraph: {
    title: "Agentic AI Services & Workflow Automation — SHIVSASTRA",
    description:
      "Production Agentic AI systems, workflow automations, and multi-agent architectures for growing businesses. Built on client-controlled infrastructure with deterministic safeguards and complete data sovereignty.",
    url: absoluteUrl("/services"),
    type: "website",
    siteName: "SHIVSASTRA",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Agentic AI Services & Workflow Automation — SHIVSASTRA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic AI Services & Workflow Automation — SHIVSASTRA",
    description:
      "Production Agentic AI systems, workflow automations, and multi-agent architectures for growing businesses. Built on client-controlled infrastructure with deterministic safeguards and complete data sovereignty.",
    images: ["/og-image.png"],
  },
};

export default async function ServicesPage({searchParams}:{searchParams:Promise<{package?:string}>}) {
  const initial = (await searchParams).package;
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": absoluteUrl("/services#webpage"),
        url: absoluteUrl("/services"),
        name: "Agentic AI Services & Workflow Automation — SHIVSASTRA",
        description:
          "Production Agentic AI systems, custom workflows, and multi-agent architectures for growing businesses. Built with strict data sovereignty and defensive engineering.",
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: absoluteUrl("/"),
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Services",
              item: absoluteUrl("/services"),
            },
          ],
        },
      },
      {
        "@type": "ItemList",
        "@id": absoluteUrl("/services#packages"),
        name: "Agentic AI Service Packages",
        itemListElement: SERVICE_PACKAGES.map((pkg, index) => {
          const match = pkg.startingPrice.match(/₹([\d,]+)/);
          const numericPrice = match ? parseInt(match[1].replace(/,/g, ""), 10) : null;

          return {
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: pkg.title,
              description: pkg.plainEnglishOutcome || pkg.summary,
              provider: {
                "@type": "Organization",
                name: "SHIVSASTRA",
                url: absoluteUrl("/"),
              },
              offers: numericPrice
                ? {
                    "@type": "Offer",
                    price: String(numericPrice),
                    priceCurrency: "INR",
                    priceSpecification: {
                      "@type": "PriceSpecification",
                      price: String(numericPrice),
                      priceCurrency: "INR",
                      description: pkg.startingPrice,
                    },
                  }
                : {
                    "@type": "Offer",
                    priceCurrency: "INR",
                    description: pkg.startingPrice,
                  },
            },
          };
        }),
      },
      {
        "@type": "FAQPage",
        "@id": absoluteUrl("/services#faq"),
        mainEntity: SERVICE_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (<>
<script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(servicesJsonLd) }}
      />
<StudioServices initial={initial}/>
</>);
}

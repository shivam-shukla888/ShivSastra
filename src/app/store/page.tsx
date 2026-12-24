import { Shop } from "@/components/studio/Studio";
import { absoluteUrl, serializeJsonLd } from "@/lib/site";
import { getPublishedStoreProducts } from "@/lib/products";
export const revalidate = 60;

export const metadata = {
  title: "Store — Agentic AI Templates, Kits & Digital Tools",
  description:
    "Browse production-tested n8n agent templates, WhatsApp support kits, system prompt libraries, and automation kits by Shivam Shukla.",
  alternates: {
    canonical: absoluteUrl("/store"),
  },
  openGraph: {
    title: "Store — Agentic AI Templates, Kits & Digital Tools | Shivam Shukla",
    description:
      "Browse production-tested n8n agent templates, WhatsApp support kits, system prompt libraries, and automation kits by Shivam Shukla.",
    url: absoluteUrl("/store"),
    type: "website",
    siteName: "ShivSastra",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ShivSastra Store — Agentic AI Templates & Kits",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Store — Agentic AI Templates, Kits & Digital Tools | Shivam Shukla",
    description:
      "Browse production-tested n8n agent templates, WhatsApp support kits, system prompt libraries, and automation kits by Shivam Shukla.",
    images: ["/og-image.png"],
  },
};

export default async function StorePage() {
  const products = await getPublishedStoreProducts();

  const storeJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "SHIVSASTRA Store — Agentic AI Templates & Kits",
    description:
      "Browse production-tested n8n agent templates, WhatsApp support kits, system prompt libraries, and automation kits by Shivam Shukla.",
    url: absoluteUrl("/store"),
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
          name: "Store",
          item: absoluteUrl("/store"),
        },
      ],
    },
  };

  return (<>
<script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(storeJsonLd) }}
      />
<Shop items={products}/>
</>);
}

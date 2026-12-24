import { Shop } from "@/components/studio/Studio";
import { getPublishedStoreProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export const metadata = {
  title: "Complete Agent Kits — Store",
  description:
    "End-to-end multi-step agent kits including WhatsApp customer support agents and full small business bundles by Shivam Shukla.",
  alternates: {
    canonical: absoluteUrl("/store/agent-kits"),
  },
  openGraph: {
    title: "Complete Agent Kits — Store | Shivam Shukla",
    description:
      "End-to-end multi-step agent kits including WhatsApp customer support agents and full small business bundles by Shivam Shukla.",
    url: absoluteUrl("/store/agent-kits"),
    type: "website",
    siteName: "ShivSastra",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Complete Agent Kits — ShivSastra Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Complete Agent Kits — Store | Shivam Shukla",
    description:
      "End-to-end multi-step agent kits including WhatsApp customer support agents and full small business bundles by Shivam Shukla.",
    images: ["/og-image.png"],
  },
};

export default async function CategoryPage(){
  const items = await getPublishedStoreProducts({category:"agent_kits"});
  return <Shop items={items} category={{"title":"Complete Agent Kits","description":"End-to-end agent solutions including WhatsApp support systems and comprehensive small business bundles."}}/>;
}

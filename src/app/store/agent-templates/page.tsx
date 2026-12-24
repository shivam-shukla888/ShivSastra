import { Shop } from "@/components/studio/Studio";
import { getPublishedStoreProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export const metadata = {
  title: "AI Agent Templates — Store",
  description:
    "Pre-built n8n and Make workflow templates for lead qualification, sales follow-up, and production automation by Shivam Shukla.",
  alternates: {
    canonical: absoluteUrl("/store/agent-templates"),
  },
  openGraph: {
    title: "AI Agent Templates — Store | Shivam Shukla",
    description:
      "Pre-built n8n and Make workflow templates for lead qualification, sales follow-up, and production automation by Shivam Shukla.",
    url: absoluteUrl("/store/agent-templates"),
    type: "website",
    siteName: "ShivSastra",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Agent Templates — ShivSastra Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agent Templates — Store | Shivam Shukla",
    description:
      "Pre-built n8n and Make workflow templates for lead qualification, sales follow-up, and production automation by Shivam Shukla.",
    images: ["/og-image.png"],
  },
};

export default async function CategoryPage(){
  const items = await getPublishedStoreProducts({category:"agent_templates"});
  return <Shop items={items} category={{"title":"AI Agent Templates","description":"Production n8n and Make workflow templates for lead qualification, sales follow-up, and execution reliability."}}/>;
}

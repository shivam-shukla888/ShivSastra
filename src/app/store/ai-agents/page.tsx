import { Shop } from "@/components/studio/Studio";
import { getPublishedStoreProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export const metadata = {
  title: "AI Agents — Store",
  description:
    "Agent starter code, tool pipelines, and evaluation workflows by Shivam Shukla.",
  alternates: {
    canonical: absoluteUrl("/store/ai-agents"),
  },
  openGraph: {
    title: "AI Agents — Store",
    description:
      "Agent starter code, tool pipelines, and evaluation workflows by Shivam Shukla.",
    url: absoluteUrl("/store/ai-agents"),
    type: "website",
    siteName: "ShivSastra",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AI Agents & Tool Workflows — ShivSastra Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Agents — Store",
    description:
      "Agent starter code, tool pipelines, and evaluation workflows by Shivam Shukla.",
    images: ["/og-image.png"],
  },
};

export default async function CategoryPage(){
  const items = await getPublishedStoreProducts({category:"ai_agents"});
  return <Shop items={items} category={{"title":"AI Agents","description":"Decoupled agent architectures and natural-language workflow case studies."}}/>;
}

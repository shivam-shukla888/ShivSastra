import { Shop } from "@/components/studio/Studio";
import { getPublishedStoreProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export const metadata = {
  title: "Prompt + System Instruction Packs — Store",
  description:
    "Battle-tested system prompts, reasoning instructions, guardrails, and JSON schemas for production agents by Shivam Shukla.",
  alternates: {
    canonical: absoluteUrl("/store/prompt-packs"),
  },
  openGraph: {
    title: "Prompt + System Instruction Packs — Store | Shivam Shukla",
    description:
      "Battle-tested system prompts, reasoning instructions, guardrails, and JSON schemas for production agents by Shivam Shukla.",
    url: absoluteUrl("/store/prompt-packs"),
    type: "website",
    siteName: "ShivSastra",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Prompt + System Instruction Packs — ShivSastra Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prompt + System Instruction Packs — Store | Shivam Shukla",
    description:
      "Battle-tested system prompts, reasoning instructions, guardrails, and JSON schemas for production agents by Shivam Shukla.",
    images: ["/og-image.png"],
  },
};

export default async function CategoryPage(){
  const items = await getPublishedStoreProducts({category:"prompt_packs"});
  return <Shop items={items} category={{"title":"Prompt + System Instruction Packs","description":"Battle-tested system prompts, reasoning instructions, guardrails, and JSON schemas for production agents."}}/>;
}

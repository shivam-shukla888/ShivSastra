import { Shop } from "@/components/studio/Studio";
import { getPublishedStoreProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export const metadata = {
  title: "Design & Templates — Store",
  description:
    "Design templates, interaction kits, and UI components by Shivam Shukla.",
  alternates: {
    canonical: absoluteUrl("/store/design"),
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Design & Templates — Store",
    description:
      "Design templates, interaction kits, and UI components by Shivam Shukla.",
    url: absoluteUrl("/store/design"),
    type: "website",
    siteName: "ShivSastra",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Design & Templates — ShivSastra Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Design & Templates — Store",
    description:
      "Design templates, interaction kits, and UI components by Shivam Shukla.",
    images: ["/og-image.png"],
  },
};

export default async function CategoryPage(){
  const items = await getPublishedStoreProducts({category:"design"});
  return <Shop items={items} category={{"title":"Design & Templates","description":"Swiss-inspired web templates and accessible interaction systems in active development."}}/>;
}

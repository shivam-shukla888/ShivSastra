import { Shop } from "@/components/studio/Studio";
import { getPublishedStoreProducts } from "@/lib/products";
import { absoluteUrl } from "@/lib/site";

export const revalidate = 60;

export const metadata = {
  title: "Digital Products — Store",
  description:
    "Code starter repos, developer templates, and technical downloads by Shivam Shukla.",
  alternates: {
    canonical: absoluteUrl("/store/digital-products"),
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    title: "Digital Products — Store",
    description:
      "Code starter repos, developer templates, and technical downloads by Shivam Shukla.",
    url: absoluteUrl("/store/digital-products"),
    type: "website",
    siteName: "ShivSastra",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Developer Digital Products & Templates — ShivSastra Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Products — Store",
    description:
      "Code starter repos, developer templates, and technical downloads by Shivam Shukla.",
    images: ["/og-image.png"],
  },
};

export default async function CategoryPage(){
  const items = await getPublishedStoreProducts({category:"digital_products"});
  return <Shop items={items} category={{"title":"Digital Products","description":"Structured Spring Boot API starters and backend developer boilerplates in active development."}}/>;
}

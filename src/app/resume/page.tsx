import Image from "next/image";
import { DownloadSimple, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export const metadata = { title: "Shivam Shukla — Résumé", alternates:{canonical:"/resume"} };

export default function ResumePage(){
  return <section className="editorial max-w-4xl mx-auto px-5 py-14">
    <h1 className="font-display text-5xl">Shivam Shukla</h1>
    <p className="mt-3 mb-6">Backend engineering &amp; agentic AI</p>
    <div className="flex flex-wrap gap-5 mb-8 text-oxblood font-semibold">
      <a href="/resume.pdf" className="flex items-center gap-2 py-3">Open PDF <ArrowUpRight/></a>
      <a href="/resume.pdf" download="Shivam-Shukla-Resume.pdf" className="flex items-center gap-2 py-3">Download résumé <DownloadSimple/></a>
    </div>
    <Image src="/images/resume-preview.png" alt="Shivam Shukla’s one-page résumé. Open the PDF for selectable text and project links." width={1308} height={1850} unoptimized preload className="paper-panel w-full h-auto"/>
  </section>
}

import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, GithubLogo, LinkedinLogo, FileArrowDown, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { getProfileSettings } from "@/lib/profile";
import { getPublishedProjects } from "@/lib/projects";
import { SITE_URL, serializeJsonLd } from "@/lib/site";
import s from "./portfolio.module.css";

export const revalidate = 60;
export const metadata: Metadata = {
  title: "Shivam Shukla — Backend & AI Engineer",
  description: "Shivam Shukla’s software engineering portfolio. Try QuickEats and Yojna Setu, explore JIOSI Inbox and read the engineering case studies.",
  alternates: { canonical: SITE_URL },
};

const showcase = [
  { slug: "inbox", type: "In development", stack: "Spring Boot / React / PostgreSQL",
    copy: "I’m building an email workspace at inbox.jiosi.online to help people prioritise threads, review summaries and draft replies.",
    link: "/products/inbox" },
  { slug: "yojna-setu", type: "Decision systems", stack: "Java / PostgreSQL / JavaScript",
    copy: "A scheme finder that explains each match. The live demo lets you change a profile and see which rules pass across 82 sample schemes.",
    demo: "https://yojna-setu-demo.onrender.com/", link: "/projects/yojna-setu" },
  { slug: "quickeats", type: "Full-stack development", stack: "Java / Spring Boot / React",
    copy: "An ordering app for 12 sample restaurants. The server recalculates prices and coupons before checkout, then streams order updates.",
    demo: "https://quickeats-sandy.vercel.app/", link: "/projects/quickeats" },
];

const experience = [
  ["2026", "Nexvia Technologies", "AI / ML Intern", "Built and tested tools for AI workflows, with a focus on validating inputs and measuring response times."],
  ["2025", "Soft Pro", "Software Engineer Intern", "Developed Java APIs with Spring Boot and Hibernate, tuned MySQL queries and wrote regression tests in Postman."],
];
const offerings = [
  ["products","Digital products","Explore automation kits and templates for lead qualification and customer support.","/store"],
  ["services","Services","Work with me on backend APIs, workflow automation or AI integrations.","/services"],
  ["lab","Engineering lab","Explore experiments and notes on how I design and test software.","/lab"],
];

function Portrait() {
  return <div className={s.art}>
    <div className={s.disk}/>
    <svg viewBox="0 0 520 520" className={s.orbit} aria-hidden="true">
      <defs><path id="type-arc" d="M 260 20 A 240 240 0 0 1 500 260"/></defs>
      <g fill="none" stroke="currentColor" strokeWidth=".8">
        <circle cx="260" cy="260" r="224" />
        <path d="M15 260H505M260 10V510" strokeDasharray="3 6" opacity=".55"/>
        <path d="M29 260h14m-7-7v14M477 260h14m-7-7v14M253 36h14m-7-7v14"/>
      </g>
      <text fontSize="11" letterSpacing="3.4" fill="currentColor"><textPath href="#type-arc" startOffset="10%">SOFTWARE ENGINEER · INDIA</textPath></text>
    </svg>
    <div className={s.photo}>
      <Image src="/images/edition/portrait.webp" alt="Shivam Shukla" fill sizes="(max-width: 760px) 80vw, 460px" preload unoptimized/>
    </div>
    <svg className={s.star} viewBox="0 0 100 100" aria-hidden="true">
      {Array.from({length:8},(_,i)=><path key={i} transform={`rotate(${i*22.5} 50 50)`} d="M50 0V100" stroke="currentColor" strokeWidth="5"/>)}
    </svg>
  </div>;
}

export default async function HomePage() {
  const [profile, projects] = await Promise.all([getProfileSettings(),getPublishedProjects()]);
  const jsonLd = {
    "@context":"https://schema.org", "@type":"ProfilePage", url:SITE_URL,
    mainEntity:{"@type":"Person", name:profile.fullName, jobTitle:"Backend and AI Engineer",
      sameAs:[profile.githubUrl,profile.linkedinUrl,profile.contraUrl].filter(Boolean)},
  };
  const [first,...rest] = profile.fullName.trim().split(/\s+/);
  return <div className={s.page}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(jsonLd)}}/>
    <section className={s.hero} aria-labelledby="intro">
      <div className={s.intro}>
        <div className={s.eyebrow}><span/> Backend &amp; AI Engineer</div>
        <h1 id="intro">{first}<br/><em>{rest.join(" ")}.</em></h1>
        <p>I build backend systems and AI tools, from real-time food ordering to assistants that explain their decisions.</p>
        <div className={s.actions}>
          <a className={s.primary} href="#work">View my work <ArrowDown size={18}/></a>
          <a className={s.outline} href="/resume.pdf" target="_blank" rel="noopener noreferrer"><FileArrowDown size={19}/> Résumé</a>
        </div>
        <div className={s.social}>
          {profile.githubUrl && <a href={profile.githubUrl}><GithubLogo weight="fill" size={20}/> GitHub</a>}
          {profile.linkedinUrl && <a href={profile.linkedinUrl}><LinkedinLogo weight="fill" size={20}/> LinkedIn</a>}
          {profile.email && <a href={'mailto:'+profile.email}><EnvelopeSimple size={20}/> Email</a>}
        </div>
      </div>
      <Portrait/>
    </section>

    <section id="work" className={s.work}>
      <div className={s.wrap}>
        <div className={s.heading}>
          <h2>Selected <em>work</em></h2>
          <Link href="/projects">All projects <ArrowUpRight/></Link>
        </div>
        <div className={s.grid}>
          {showcase.map(item=>{
            const project=projects.find(p=>p.slug===item.slug);
            if (!project) return null;
            return <article key={item.slug} className={s.project}>
              <Link href={item.link} className={s.cover} aria-label={'Explore '+project.title}>
                <Image src={'/images/edition/'+item.slug+'.webp'} alt="" width={1024} height={630} unoptimized/>
              </Link>
              <div className={s.label}>{item.type}</div>
              <h3><Link href={item.link}>{project.title}</Link></h3>
              <p>{item.copy}</p>
              <small>{item.stack}</small>
              <div className={s.links}>
                {item.demo && <a href={item.demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight/></a>}
                <Link href={item.link}>{item.slug==="inbox"?"Product details":"Case study"} <ArrowUpRight/></Link>
                {item.demo && project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight/></a>}
              </div>
            </article>;
          })}
        </div>
      </div>
    </section>

    <section id="credibility" className={s.background}>
      <div>
        <div className={s.label}>About me</div>
        <h2>My <em>background</em></h2>
        <p>I’m a 2026 computer science graduate based in India. I work in Java, Python and TypeScript. I’m especially interested in where language models help and where a simple rule makes a decision easier to explain.</p>
        <Link href="/profile">Full profile <ArrowUpRight/></Link>
      </div>
      <div>{experience.map(([year,name,role,note])=><article key={year}>
        <time>{year}</time><div><h3>{name}</h3><b>{role}</b><p>{note}</p></div>
      </article>)}</div>
    </section>
    <section className={s.studio}>
      <div className={s.wrap}><h2>Inside <em>ShivSastra</em></h2>
        <div className={s.grid}>{offerings.map(([id,title,copy,path])=>
          <Link key={id} id={id} href={path}><h3>{title}<ArrowUpRight/></h3><p>{copy}</p></Link>)}</div>
      </div>
    </section>
    <section className={s.end}>
      <h2>Have a project <em>in mind?</em></h2>
      <Link className={s.primary} href="/contact">Get in touch <ArrowUpRight size={20}/></Link>
    </section>
  </div>;
}

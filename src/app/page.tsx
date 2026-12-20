import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Code, Database, Circuitry, Cloud, ArrowDown, ArrowUpRight, GithubLogo, LinkedinLogo, FileArrowDown, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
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
  { slug: "yojna-setu", type: "Decision systems", stack: "Java / Groq / Twilio / PostgreSQL",
    copy: "An AI agent extracts details from a conversation. Java rules check 82 welfare schemes and explain each match.",
    demo: "https://yojna-setu-demo.onrender.com/", link: "/projects/yojna-setu" },
  { slug: "quickeats", type: "Full-stack development", stack: "Java / Spring Boot / React",
    copy: "Order from 12 sample restaurants. Spring Boot checks prices and coupons at checkout, then streams order updates.",
    demo: "https://quickeats-sandy.vercel.app/", link: "/projects/quickeats" },
];

const experience = [
  ["Oct – Nov 2026", "Nexvia Technologies", "AI/ML Intern · Remote", "I helped implement, test and document machine learning workflows with the engineering team."],
  ["Jul – Sep 2025", "Soft Pro", "Software Engineer Intern · Noida", "I built REST APIs in Java 17, fixed 15+ backend bugs and helped cut API response times by about 20%."],
];

const skills = [
  {icon: Code, title:"Backend", tools:"Java, Spring Boot, REST APIs, Hibernate"},
  {icon: Circuitry, title:"AI agents", tools:"LLM integration, tool calling, Groq"},
  {icon: Database, title:"Data", tools:"PostgreSQL, MySQL, Supabase"},
  {icon: Cloud, title:"Cloud & delivery", tools:"AWS, Docker, GitHub Actions, Linux"},
];

function Waterfall(){
  return <svg className={s.waterfall} aria-hidden="true" viewBox="0 0 1440 760" preserveAspectRatio="none">
    <defs>
      <linearGradient id="silk" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stopColor="#b26a57" stopOpacity="0"/>
        <stop offset=".56" stopColor="#a66472" stopOpacity=".28"/>
        <stop offset="1" stopColor="#c98565" stopOpacity=".5"/>
      </linearGradient>
    </defs>
    {Array.from({length:52},(_,i)=>
      <path key={i} d={`M 180 ${810-i*2} C 900 ${730+i*4} ${520+i*9} ${160+i*6} 980 ${315+i*2} S ${1390+i*4} ${625-i*13} 1520 ${-120+i*13}`}
        fill="none" stroke="url(#silk)" strokeWidth=".85"/>)}
  </svg>
}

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
    <div className={s.tiles} aria-hidden="true">
      <span><Code weight="bold"/></span><span><Database weight="duotone"/></span><span><Circuitry weight="duotone"/></span>
    </div>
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
    <div className={s.stage}><Waterfall/>
    <section className={s.hero} aria-labelledby="intro">
      <div className={s.intro}>
        <div className={s.eyebrow}><span/> Backend &amp; AI Engineer</div>
        <h1 id="intro">{first}<br/><em>{rest.join(" ")}.</em></h1>
        <p>I build Java backends and AI agents that turn conversations into actions, from finding welfare schemes to sorting email.</p>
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
    </section></div>

    <section id="work" className={s.work}>
      <div className={s.wrap}>
        <div className={s.heading}>
          <h2>Selected <em>work</em></h2>
          <a href={profile.githubUrl || "https://github.com/shivam-shukla888"}>More on GitHub <ArrowUpRight/></a>
        </div>
        <div className={s.grid}>
          {showcase.map(item=>{
            const project=projects.find(p=>p.slug===item.slug);
            if (!project) return null;
            return <article key={item.slug} className={s.project}>
              <Link href={item.demo || item.link} className={s.cover} aria-label={'Explore '+project.title}>
                <Image src={'/images/edition/'+item.slug+'.webp'} alt="" width={1024} height={630} loading="eager" unoptimized/>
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

    <section id="experience" className={s.background}>
      <div>
        <div className={s.label}>Experience</div>
        <h2>My <em>background</em></h2>
        <p>I graduated in 2026 with a B.Tech in Computer Science and Engineering from Shri Ram Murti Smarak College of Engineering, Technology &amp; Research in Bareilly, India.</p>
        <a href="/resume.pdf" download="Shivam-Shukla-Resume.pdf"><FileArrowDown size={19}/> Download résumé</a>
      </div>
      <div>{experience.map(([year,name,role,note])=><article key={year}>
        <div className={s.date}>{year}</div><div><h3>{name}</h3><b>{role}</b><p>{note}</p></div>
      </article>)}</div>
    </section>
    <section id="skills" className={s.studio}>
      <div className={s.wrap}><h2>Tools I <em>work with</em></h2>
        <div className={s.tools}>{skills.map(({icon:Icon,title,tools})=>
          <div key={title}><span><Icon weight="duotone" size={29}/></span><h3>{title}</h3><p>{tools}</p></div>)}</div>
        <div className={s.credentials}>
          <a href="https://drive.google.com/file/d/1_eiCRXeDsavFe0KLQ0MRZbmvYeNuTgy4/view?usp=drivesdk">AWS Cloud Practitioner Essentials <ArrowUpRight/></a>
          <a href="https://leetcode.com/u/thunderss2602/">150+ problems on LeetCode <ArrowUpRight/></a>
        </div>
      </div>
    </section>
    <section id="contact" className={s.end}>
      <div><div className={s.label}>Contact</div><h2>Let’s <em>talk.</em></h2></div>
      <div>
        {profile.email && <a className={s.email} href={'mailto:'+profile.email}>{profile.email} <ArrowUpRight/></a>}
        <div className={s.social}>
          {profile.linkedinUrl && <a href={profile.linkedinUrl}><LinkedinLogo weight="fill" size={21}/> LinkedIn</a>}
          <Link href="/contact">Contact form <ArrowUpRight/></Link>
        </div>
      </div>
    </section>
  </div>;
}

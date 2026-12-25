import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, ArrowLeft, GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { YOJNA_SETU_DATA as data } from "@/data/projects/yojna-setu-data";
import { YojnaSetuArchitectureDiagram } from "./YojnaSetuArchitectureDiagram";
import { BackToTop } from "@/components/ui/BackToTop";
import s from "./Setu.module.css";

export function YojnaSetuCaseStudy() {
  return <article className={s.page}>
    <BackToTop/>
    <div className={s.hero}>
      <div className={s.wrap}>
        <Link href="/projects" className={s.back}><ArrowLeft/> All projects</Link>
        <div className={s.split}>
          <div>
            <small>Conversational AI ・ Case study</small>
            <h1>Yojna <em>Setu</em></h1>
            <p>A WhatsApp assistant that helps people discover welfare schemes in Hindi or English. AI reads the message. Java checks the rules.</p>
            <div className={s.actions}>
              <a href="#interactive-demo">Trace a message <ArrowDown/></a>
              <a href="https://yojna-setu-demo.onrender.com/" target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight/></a>
            </div>
          </div>
          <div className={s.glass}>
            <small>Voice note ・ Sample transcript</small>
            <svg viewBox="0 0 480 122" width="100%" aria-hidden="true">
              {Array.from({length:31},(_,i)=><path key={i} fill="none" stroke="currentColor" strokeWidth=".85" opacity=".52"
                d={`M0 61 C108 ${61+i},112 ${-65+i*7},220 61 S340 ${210-i*9},480 61`}/>)}
            </svg>
            <blockquote lang="hi-Latn">“Main 34 saal ki mahila hoon, UP se. Main kisan hoon…”</blockquote>
            <div className={s.fields}>{["34 years","Uttar Pradesh","Farmer"].map(v=><span key={v}>{v}</span>)}</div>
          </div>
        </div>
        <dl className={s.stats}>
          {[["82 schemes","63 central · 11 state · 8 philanthropic"],["Text & voice","Groq · Whisper Turbo"],["Rule engine","Java 21 · Spring Boot"],["Data layer","PostgreSQL 17 · Flyway"]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      </div>
    </div>
    <YojnaSetuArchitectureDiagram/>
    <section id="product-evidence" className={s.wrap}>
      <small>02 / Product evidence</small>
      <h2>Inside the <em>conversation.</em></h2>
      <p>Two WhatsApp captures from the original prototype. Open either image to read the full exchange.</p>
      <div className={s.proof}>{data.evidenceAssets.map((asset,i)=>
        <a href={asset.src} key={asset.id} target="_blank" rel="noopener noreferrer">
          <Image src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} unoptimized/>
          <div><small>0{i+1} <ArrowUpRight/></small><h3>{i?"Follow-up questions":"A missing detail"}</h3>
          <p>{i?"The user asks about documents and deadlines without repeating their profile.":"A student gives several details in one message. The assistant asks a single follow-up before suggesting schemes."}</p></div>
        </a>)}</div>
    </section>
    <section className={s.wrap} id="engineering">
      <small>03 / Engineering decisions</small>
      <h2>From prototype to <em>V2.</em></h2>
      <p>The first matcher treated “MALE” as a substring of “FEMALE”. Switching to exact enum comparisons fixed a bug that could change a person’s results.</p>
      <div className={s.notes}>
        <details open><summary>Architecture &amp; security changes</summary>
          {data.forensicAudit.map(item=><div key={item.id}><b>{item.category}</b><p>{item.legacyV1}</p><p>{item.hardenedV2}</p></div>)}
        </details>
        <details><summary>Test coverage · 42 recorded tests</summary>
          {data.testCategories.map(t=><div key={t.name}><b>{t.name}</b><p>{t.count} tests</p><p>{t.description}</p></div>)}
        </details>
        <details><summary>Deployment limits</summary>
          {data.releaseConditions.documentedConditions.map(t=><div key={t.area}><b>{t.area}</b><small>{t.status}</small><p>{t.description}</p></div>)}
        </details>
      </div>
      <div className={s.actions}><Link href="/#contact">Discuss the architecture <ArrowUpRight/></Link><a href={data.githubUrl}><GithubLogo/> GitHub</a></div>
    </section>
  </article>;
}

"use client";

import { Book, Print, groups } from "./Publication";
import { Reader } from "./Reader";
import Link from "next/link";
import { useState } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { SERVICE_PACKAGES as packages, SERVICE_FAQS, SERVICE_PROCESS_STEPS } from "@/data/services-data";
import type { ProductDisplayData } from "@/lib/products";
import s from "./Studio.module.css";


const goals = ["Automate one task","Connect multiple tools","Coordinate several agents"];
const examples = [
  "Capture a lead, ask qualifying questions and send the answers to your team.",
  "Move an enquiry from chat to your CRM, then schedule a follow-up.",
  "Route requests between specialised agents, with approval steps for sensitive actions."
];
function Nav({page}:{page:string}){
  return <nav className={s.nav} aria-label="Studio">
    {["Store","Services","Pricing"].map(x=><Link aria-current={page===x?"page":undefined} key={x} href={"/"+x.toLowerCase()}>{x}</Link>)}
  </nav>
}
function productURL(x:ProductDisplayData){
  return x.slug==="yojna-setu"?"/projects/yojna-setu":x.isAvailable?"/store/"+x.slug:"/contact";
}
function price(x:ProductDisplayData){
  return x.slug==="yojna-setu"?"Case study":x.isAvailable?x.formattedPrice:"Coming soon";
}
export function Shop({items,category}:{items:ProductDisplayData[],category?:{title:string;description:string}}){
  const [selected,preview]=useState<ProductDisplayData|null>(null);
  const [group,setGroup]=useState("all");
  const [query,setQuery]=useState("");
  const [sort,setSort]=useState("featured");
  const visible=items.filter(x=>(group==="all"||x.category===group)&&[x.title,x.shortDescription,groups[x.category],...x.features].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  if(sort==="newest")visible.sort((a,b)=>Date.parse(b.createdAt)-Date.parse(a.createdAt));
  else if(sort!=="featured")visible.sort((a,b)=>Number(b.isAvailable)-Number(a.isAvailable)||((a.priceInCents??0)-(b.priceInCents??0))*(sort==="low"?1:-1));
  return <><div className={s.page}><Nav page="Store"/>
    {category?<div className={s.category}><Link href="/store">← All products</Link><h1>{category.title}</h1><p>{category.description}</p></div>:<div className={s.hero}>
      <div><div className={s.label}>Digital store</div><h1>Tools for <em>builders.</em></h1>
      <p>Start with a workflow you can inspect and adapt. Browse automation templates, agent kits and prompt libraries.</p>
      <div className={s.actions}><a className={s.cta} href="#catalog">Browse collection ↓</a><Link href="/services">Need a custom build? ↗</Link></div></div>
      <div className={s.books}>{items.slice(0,3).map(x=><Link aria-label={x.title} key={x.slug} href={productURL(x)} aria-haspopup="dialog" onClick={event=>{if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();preview(x)}}}><Book item={x}/></Link>)}</div>
    </div>}
    <section id="catalog"><div className={s.bar}><h2>Collection <sup aria-live="polite">{visible.length}</sup></h2>
      <div className={s.filters}><input type="search" aria-label="Search products" placeholder="Search products" value={query} onChange={e=>setQuery(e.target.value)}/>
      <select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="newest">Newest</option><option value="low">Lowest price</option><option value="high">Highest price</option></select></div></div>
      {!category&&<div className={s.actions}>{["all",...new Set(items.map(x=>x.category))].map(k=><button key={k} aria-pressed={group===k} onClick={()=>setGroup(k)}>{groups[k]||"All"}</button>)}</div>}
      <div className={s.grid} data-count={visible.length}>{visible.map(x=><article key={x.slug}>
        <Link className={s.visual} aria-label={"View "+x.title} href={productURL(x)} aria-haspopup="dialog" onClick={event=>{if(!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();preview(x)}}}><Book item={x}/></Link>
        <div className={s.label}>{groups[x.category]}</div><h3><Link href={productURL(x)}>{x.title}</Link></h3><p>{x.shortDescription}</p>
        {x.features.length>0&&<details><summary>What’s included</summary><ul>{x.features.map(f=><li key={f}>{f}</li>)}</ul></details>}
        <Link className={s.tail} href={productURL(x)}><strong>{price(x)}</strong> {x.isAvailable || x.slug==="yojna-setu"?"View details":"Enquire"} ↗</Link>
      </article>)}</div>
      {!items.length?<div><h3>No releases yet</h3><Link href="/store">Explore all products →</Link></div>:!visible.length&&<div role="status"><h3>No matching products</h3><button onClick={()=>{setGroup("all");setQuery("");setSort("featured")}}>Clear filters</button></div>}
    </section></div>
    {selected&&<Reader item={selected} price={price(selected)} href={productURL(selected)} onDismiss={()=>preview(null)}/>}</>
}
function Faq(){
  return <section><h2>Common questions</h2>{SERVICE_FAQS.map((f,i)=><details key={f.question}><summary>{f.question}</summary><p>{i===SERVICE_FAQS.length-1?<Link href="/services#quote">Send a project brief to Shivam →</Link>:f.answer}</p></details>)}</section>
}
export function StudioServices({initial}:{initial?:string}){
  const [i,choose]=useState(Math.max(0,packages.findIndex(x=>x.id===initial)));
  const plan=packages[i];
  return <div className={s.page}><Nav page="Services"/>
    <div className={s.hero}><div><div className={s.label}>Engineering services</div><h1>AI built around <em>your workflow.</em></h1>
    <p>Tell me what takes up your team’s time. I’ll design the workflow, connect your tools and hand over the running system.</p>
    <div className={s.actions}><a className={s.cta} href="#packages">Find your package ↓</a><Link href="/pricing">Compare prices ↗</Link></div></div>
    <div className={s.diagram} aria-hidden="true"><Print index={i+1}/><span>01　Input</span><span>02　Logic</span><span>03　Action</span></div></div>
    <section id="packages"><h2>What do you need?</h2>
    <div className={s.split}><div className={s.choices}>{packages.map((x,j)=><button key={x.id} aria-pressed={i===j} onClick={()=>choose(j)}><small>0{j+1}</small>{goals[j]}<span>→</span></button>)}</div>
    <div className={s.plan} aria-live="polite"><div className={s.label}>{plan.turnaround}</div><h3>{plan.title}</h3><p>{examples[i]}</p>
    <strong>{plan.startingPrice}</strong><p>{plan.pricingNote}</p>
    <div key={plan.id}>{[["Deliverables",plan.deliverables],["Technical scope",plan.technicalScope],["Outside scope",plan.exclusions]].map(([k,v])=><details key={String(k)}><summary>{k}</summary><ul>{(v as string[]).map(x=><li key={x}>{x}</li>)}</ul></details>)}</div>
    <a className={s.cta} href="#quote">Request a quote ↗</a></div></div></section>
    <section><h2>From brief to handover</h2>{SERVICE_PROCESS_STEPS.map(x=><details key={x.title}><summary>{x.title}</summary><p>{x.description}</p><strong>{x.deliverable}</strong></details>)}</section>
    <section id="quote"><div className={s.split}><div><div className={s.label}>Project enquiry</div><h2>{plan.title}</h2><p>{plan.startingPrice} · {plan.turnaround}</p><a href="#packages">Change package ↑</a></div><ContactForm defaultSubject={plan.contactSubject}/></div></section>
    <Faq/></div>
}
export function Rates({items}:{items:ProductDisplayData[]}){
  return <div className={s.page}><Nav page="Pricing"/>
    <section id="services"><div className={s.label}>Pricing</div><h1>Build or <em>buy?</em></h1><p>Compare custom engineering packages or <a href="#products">browse ready-made tools ↓</a></p>
    <div className={s.grid}>{packages.map((p,i)=><article className={s.rate} key={p.id}><div className={s.label}>{p.turnaround}</div><h3>{p.title}</h3><strong>{p.startingPrice}</strong><p>{examples[i]}</p><ul>{p.deliverables.map(x=><li key={x}>{x}</li>)}</ul><p>{p.revisions}</p><Link className={s.cta} href={"/services?package="+p.id+"#packages"}>Review scope ↗</Link></article>)}</div></section>
    <section id="products"><h2>Ready-made tools</h2>{items.filter(x=>x.isAvailable).map(x=><Link key={x.slug} href={productURL(x)} className={s.tail}>{x.title}<strong>{price(x)} ↗</strong></Link>)}</section>
    <Faq/></div>
}

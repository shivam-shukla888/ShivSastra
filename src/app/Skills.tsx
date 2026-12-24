"use client";
import Link from "next/link";
import {useState} from "react";
import {Code,Database,Circuitry,Cloud,ArrowUpRight} from "@phosphor-icons/react";
import s from "./Skills.module.css";

const groups=[
 {icon:Code,title:"Backend",tools:"Java, Spring Boot, REST APIs, Hibernate",note:"QuickEats recalculates checkout totals on the server. Change the quantity in a sample quote to try it.",link:"/lab#api",label:"Try the API Playground"},
 {icon:Circuitry,title:"AI agents",tools:"LLM integration, tool calling, Groq",note:"Yojna Setu uses AI to collect information and explicit rules to check welfare eligibility.",link:"/projects/yojna-setu",label:"Read the case study"},
 {icon:Database,title:"Data",tools:"PostgreSQL, MySQL, Supabase",note:"Follow a sample order from a customer to each product through four related tables.",link:"/lab#database",label:"Open Database Visualizer"},
 {icon:Cloud,title:"Cloud & delivery",tools:"AWS, Docker, GitHub Actions, Linux",note:"Explore how the ShivSastra platform connects its web application, data and checkout.",link:"/projects/shivsastra",label:"Explore the platform"}
];
export function Skills(){
 const [index,setIndex]=useState(0);
 const active=groups[index];
 return <>
  <div className={s.grid}>{groups.map(({icon:Icon,title,tools},i)=>
    <button type="button" key={title} aria-pressed={index===i} onClick={()=>setIndex(i)}
      onPointerMove={e=>{
        if(e.pointerType!=="mouse")return;
        const card=e.currentTarget,box=card.getBoundingClientRect();
        card.style.setProperty("--x",((e.clientX-box.left)/box.width-.5).toFixed(2));
        card.style.setProperty("--y",((e.clientY-box.top)/box.height-.5).toFixed(2));
      }}
      onPointerLeave={e=>{e.currentTarget.style.removeProperty("--x");e.currentTarget.style.removeProperty("--y")}}>
      <span className={s.gem}><Icon size={38} weight="duotone" aria-hidden="true"/></span>
      <strong>{title}</strong><span>{tools}</span>
    </button>)}</div>
  <div className={s.detail} aria-live="polite"><span>{active.note}</span><Link href={active.link}>{active.label}<ArrowUpRight/></Link></div>
 </>
}
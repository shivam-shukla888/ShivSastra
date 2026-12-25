"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, List, X, CaretDown, Storefront, Stack, Tag } from "@phosphor-icons/react";
import styles from "./masthead.module.css";

const links = [
  ["Work", "/#work"], ["Experience", "/#experience"], ["Skills", "/#skills"], ["Résumé", "/resume.pdf"],
];

export function Navbar() {
  const masthead=useRef<HTMLElement>(null);
  useEffect(()=>{
    const header=masthead.current;
    let floating=false;
    const sync=()=>{
      const next=window.scrollY>(floating?30:70);
      if(next===floating)return;
      floating=next;
      header?.toggleAttribute("data-floating",floating);
    };
    sync();
    window.addEventListener("scroll",sync,{passive:true});
    return ()=>window.removeEventListener("scroll",sync);
  },[]);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [studio,setStudio]=useState(false);
  const trigger=useRef<HTMLButtonElement>(null);
  const close=()=>{setOpen(false); setStudio(false)};
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open && !studio) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (studio) { setStudio(false); trigger.current?.focus(); return; }
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open,studio]);

  return <header ref={masthead} className={styles.header} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) close();
  }}>
    <div className={styles.bar}>
      <Link className={styles.brand} href="/" onClick={close}>
        <svg aria-hidden="true" width="36" height="38" viewBox="0 0 36 38" fill="currentColor">
          <path d="M2 14 16 1h17L19 14H9l14 10h11L20 37H3l14-13h6L2 14Z"/>
          <path d="M6 17 1 23h10l4-2zm15 0 6 4 8-6H25z"/>
        </svg>
        ShivSastra
      </Link>
      <button className={styles.toggle} aria-expanded={open} aria-controls="main-navigation"
        ref={button} aria-label={open?"Close menu":"Open menu"} onClick={()=>{setStudio(false);setOpen(!open)}}>
        {open?<X size={24}/>:<List size={24}/>}
      </button>
      <nav aria-label="Main" id="main-navigation" className={open?styles.expanded:undefined}>
        {links.map(([name,url])=>url.endsWith(".pdf") ? <a key={url} href={url} onClick={close}>{name}</a> : <Link key={url} href={url} onClick={close}
          aria-current={pathname===url || pathname.startsWith(url+"/")?"page":undefined}>{name}</Link>)}
      <div className={styles.studio} onBlur={e=>{
        if(!e.currentTarget.contains(e.relatedTarget))setStudio(false);
      }}>
        <button type="button" ref={trigger} aria-controls="studio-links" aria-expanded={studio}
          onClick={()=>setStudio(!studio)} className={styles.studioButton}>
          Store &amp; Services <CaretDown size={14} weight="bold" aria-hidden="true"/>
        </button>
        <div id="studio-links" className={styles.flyout} hidden={!studio}>
          {[
            {href:"/store",title:"Store",copy:"Templates, kits and prompt packs",Icon:Storefront},
            {href:"/services",title:"Services",copy:"Custom AI and automation projects",Icon:Stack},
            {href:"/pricing",title:"Pricing",copy:"Compare packages and timelines",Icon:Tag}
          ].map(({href,title,copy,Icon})=>
            <Link key={href} href={href} onClick={close} aria-current={pathname===href?"page":undefined}>
              <Icon size={24} weight="duotone" aria-hidden="true"/>
              <span><strong>{title}</strong><small>{copy}</small></span>
              <ArrowUpRight size={17} aria-hidden="true"/>
            </Link>)}
        </div>
      </div>
      </nav>
      <Link className={styles.contact} href="/#contact" onClick={close}>Let’s talk <ArrowUpRight size={17} weight="bold"/></Link>
    </div>
  </header>;
}

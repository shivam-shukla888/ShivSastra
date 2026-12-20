"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import styles from "./masthead.module.css";

const links = [
  ["Work", "/projects"], ["Profile", "/profile"], ["Services", "/services"],
  ["Store", "/store"], ["Lab", "/lab"], ["Résumé", "/resume"],
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);

  return <header className={styles.header} onBlur={e => {
    if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
  }}>
    <div className={styles.bar}>
      <Link className={styles.brand} href="/" onClick={()=>setOpen(false)}>
        <svg aria-hidden="true" width="36" height="38" viewBox="0 0 36 38" fill="currentColor">
          <path d="M2 14 16 1h17L19 14H9l14 10h11L20 37H3l14-13h6L2 14Z"/>
          <path d="M6 17 1 23h10l4-2zm15 0 6 4 8-6H25z"/>
        </svg>
        ShivSastra
      </Link>
      <button className={styles.toggle} aria-expanded={open} aria-controls="main-navigation"
        ref={button} aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(!open)}>
        {open?<X size={24}/>:<List size={24}/>}
      </button>
      <nav aria-label="Main" id="main-navigation" className={open?styles.expanded:undefined}>
        {links.map(([name,url])=><Link key={url} href={url} onClick={()=>setOpen(false)}
          aria-current={pathname===url || pathname.startsWith(url+"/")?"page":undefined}>{name}</Link>)}
      </nav>
      <Link className={styles.contact} href="/contact" onClick={()=>setOpen(false)}>Let’s talk <ArrowUpRight size={17} weight="bold"/></Link>
    </div>
  </header>;
}

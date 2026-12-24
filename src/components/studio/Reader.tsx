"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { ProductDisplayData } from "@/lib/products";
import { Book, groups } from "./Publication";
import s from "./Reader.module.css";

export function Reader({item,href,price,onDismiss}:{item:ProductDisplayData;href:string;price:string;onDismiss:()=>void}){
  const [inside,setInside]=useState(true);
  const [page,setPage]=useState(0);
  const drag=useRef<{x:number;angle:number}|null>(null);
  const model=useRef<HTMLDivElement>(null);
  const angle=useRef(0);
  const rotate=(degrees:number)=>{
    angle.current=Math.max(-68,Math.min(68,degrees));
    model.current?.style.setProperty("--angle",angle.current+"deg");
  };
  const pages=[
    {title:"Overview",body:<p>{item.shortDescription||item.description}</p>},
    ...(item.features.length?[{title:"What’s included",body:<ul>{item.features.map(f=><li key={f}>{f}</li>)}</ul>}]:[]),
    ...(item.requirements?[{title:"Requirements",body:<p>{item.requirements}</p>}]:[])
  ];
  return <dialog className={s.dialog} aria-labelledby="reader-title"
    ref={dialog=>{if(dialog&&!dialog.open)dialog.showModal()}}
    onClose={onDismiss} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
    <div className={s.layout}>
      <button type="button" className={s.close} aria-label="Close preview" onClick={e=>e.currentTarget.closest("dialog")?.close()}>×</button>
      <div className={s.stage}>
        <div className={s.model} ref={model} data-open={inside}
          onPointerDown={e=>{
            if(!e.isPrimary||e.button!==0)return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current={x:e.clientX,angle:angle.current};
          }}
          onPointerMove={e=>{
            if(drag.current&&e.currentTarget.hasPointerCapture(e.pointerId))
              rotate(drag.current.angle+(e.clientX-drag.current.x)*.62);
          }}
          onLostPointerCapture={()=>{drag.current=null}}>
          <div className={s.leaf} aria-hidden="true">
            <small>SHIVSASTRA　/　{String(page+1).padStart(2,"0")}</small>
            <strong>{pages[page].title}</strong>
            <i>✳</i>
          </div>
          <div className={s.lid}><Book item={item}/></div>
        </div>
        <div className={s.controls}>
          <button aria-label="Rotate left" onClick={()=>rotate(angle.current-18)}>↶</button>
          <button onClick={()=>{rotate(0);setInside(!inside)}}>{inside?"Show cover":"Open book"}</button>
          <button aria-label="Rotate right" onClick={()=>rotate(angle.current+18)}>↷</button>
        </div>
      </div>
      <div className={s.copy}>
        <small>{groups[item.category]} · {price}</small>
        <h2 id="reader-title">{item.title}</h2>
        <div aria-live="polite" className={s.body} key={page}>
          <h3>{pages[page].title}</h3>{pages[page].body}
        </div>
        {pages.length>1&&<div className={s.pager}>
          <button aria-label="Previous page" disabled={!page} onClick={()=>{setPage(page-1);setInside(true)}}>←</button>
          <span>{page+1} / {pages.length}</span>
          <button aria-label="Next page" disabled={page===pages.length-1} onClick={()=>{setPage(page+1);setInside(true)}}>→</button>
        </div>}
        <Link href={href} className={s.cta} onClick={onDismiss}>{item.isAvailable||item.slug==="yojna-setu"?"View details":"Enquire"} ↗</Link>
      </div>
    </div>
  </dialog>
}
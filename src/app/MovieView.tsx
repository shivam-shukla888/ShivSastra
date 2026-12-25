"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { Play, Pause, X, ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import s from "./MovieView.module.css";

type Scene = { slug:string; title:string; copy:string; link:string };

export function MovieView({ scenes }: { scenes: Scene[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ended = useRef(false);
  if (scenes.length < 2) return null;

  function step(delta:number) {
    ended.current=false;
    setIndex(i => (i + delta + scenes.length) % scenes.length);
  }
  return <>
    <button className={s.launch} onClick={() => {
      ended.current=false;
      setIndex(0);
      setPlaying(!matchMedia("(prefers-reduced-motion: reduce)").matches);
      dialog.current?.showModal();
    }}><Play weight="fill" aria-hidden/> Movie view</button>
    <dialog ref={dialog} aria-label="Project movie view" className={s.screen}
      onClose={() => setPlaying(false)}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}>
      <div className={s.row}>
        <span>Selected work &nbsp; / &nbsp; 0{index+1} of 0{scenes.length}</span>
        <button aria-label="Close movie view" onClick={() => dialog.current?.close()}><X/></button>
      </div>
      <div className={s.stage} onTouchStart={e=>touch.current=e.touches[0].clientX}
        onTouchEnd={e=>{
          const dx=e.changedTouches[0].clientX-touch.current;
          if(Math.abs(dx)>48) step(dx<0?1:-1);
        }}>
        <div className={s.frame}>
          {scenes.map((item,i)=><Image key={item.slug} alt="" src={'/images/edition/'+item.slug+'.webp'}
            width={1024} height={630} unoptimized loading="eager" data-active={i===index}
            onTransitionEnd={event=>{
              const image = event.currentTarget;
              if (image.dataset.active === "false") {
                for (const animation of image.getAnimations()) {
                  if (animation instanceof CSSAnimation) animation.currentTime = 0;
                }
              }
            }}
            style={{animationPlayState:playing && i===index?"running":"paused"}}/>)}
        </div>
        <div aria-live={playing?"off":"polite"} className={s.captions}>
          {scenes.map((scene,i)=><div key={scene.slug} className={s.caption} aria-hidden={i!==index}>
          <h3>{scene.title}</h3>
          <p>{scene.copy}</p>
          <Link href={scene.link} onClick={()=>dialog.current?.close()}>Explore project <ArrowRight/></Link>
          </div>)}
        </div>
      </div>
      <div className={s.row}>
        <button aria-label="Previous project" onClick={()=>step(-1)}><ArrowLeft/></button>
        <div className={s.track}><span key={index} style={{animationPlayState:playing?"running":"paused"}}
          onAnimationEnd={()=>{
            if(index===scenes.length-1) {ended.current=true; setPlaying(false);}
            else step(1);
          }}/></div>
        <button aria-label={playing?"Pause":"Play"} onClick={()=>{
          if (ended.current) step(1);
          setPlaying(!playing);
        }}>{playing?<Pause weight="fill"/>:<Play weight="fill"/>}</button>
        <button aria-label="Next project" onClick={()=>step(1)}><ArrowRight/></button>
      </div>
    </dialog>
  </>;
}

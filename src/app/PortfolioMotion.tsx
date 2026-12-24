"use client";

import { useEffect } from "react";
import s from "./portfolio.module.css";

export default function PortfolioMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>("." + s.page);
    if (!root) return;
    const art = root.querySelector<HTMLElement>("." + s.art);
    const wave = root.querySelector<SVGElement>("." + s.waterfall);
    const tiles = Array.from(root.querySelectorAll<HTMLElement>("." + s.tiles + " span"));
    const cards = Array.from(root.querySelectorAll<HTMLElement>("." + s.project));
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!art || !("IntersectionObserver" in window)) return;

    let frame = 0, active = false;
    let pointer: {x: number; y: number} | null = null;
    const paint = () => {
      frame = 0;
      if (!active || reduced.matches) return;
      const rect = art.getBoundingClientRect();
      const centers = tiles.map(t => [rect.left+t.offsetLeft+t.offsetWidth/2,rect.top+t.offsetTop+t.offsetHeight/2]);
      const x = pointer ? pointer.x / innerWidth * 2 - 1 : 0;
      const y = pointer ? pointer.y / innerHeight * 2 - 1 : 0;
      art.style.setProperty("--mx",x.toFixed(3));
      art.style.setProperty("--my",y.toFixed(3));
      art.style.setProperty("--scroll",Math.min(1,scrollY/innerHeight).toFixed(3));
      tiles.forEach((tile,i) => {
        const dx = pointer ? pointer.x - centers[i][0] : 0;
        const dy = pointer ? pointer.y - centers[i][1] : 0;
        const pull = Math.max(0,1-Math.hypot(dx,dy)/155)*.25;
        tile.style.setProperty("--pull-x",(dx*pull).toFixed(1)+"px");
        tile.style.setProperty("--pull-y",(dy*pull).toFixed(1)+"px");
      });
    };
    const schedule = () => {
      if (active && !frame && !reduced.matches) frame = requestAnimationFrame(paint);
    };
    const move = (e:PointerEvent) => {
      if (!active || e.pointerType !== "mouse") return;
      pointer = {x:e.clientX,y:e.clientY};
      schedule();
    };
    const reset = () => {pointer=null; schedule()};
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === art) {
          active = entry.isIntersecting;
          art.toggleAttribute("data-paused",!active);
          wave?.toggleAttribute("data-paused",!active);
          reset();
        } else if (entry.isIntersecting) {
          entry.target.setAttribute("data-landed","");
          observer.unobserve(entry.target);
        }
      }
    });
    observer.observe(art);
    cards.forEach(card=>observer.observe(card));
    window.addEventListener("pointermove", move, {passive:true});
    document.documentElement.addEventListener("pointerleave",reset);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",reset);
    reduced.addEventListener("change",reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove",move);
      document.documentElement.removeEventListener("pointerleave",reset);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",reset);
      reduced.removeEventListener("change",reset);
    };
  },[]);
  return null;
}

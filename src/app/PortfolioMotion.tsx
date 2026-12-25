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
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (!art || !("IntersectionObserver" in window)) return;

    let frame = 0, active = false;
    let pointer: {x: number; y: number} | null = null;
    let last = 0, x = 0, y = 0, depth = 0;
    let dirty = true;
    let centers: number[][] = [];
    const resize = () => {
      dirty = true;
      schedule();
    };
    const paint = (time: number) => {
      frame = 0;
      if (!active || reduced.matches) return;
      if (dirty && pointer) {
        const rect = art.getBoundingClientRect();
        centers = tiles.map(tile => [
          rect.left + tile.offsetLeft + tile.offsetWidth / 2,
          rect.top + scrollY + tile.offsetTop + tile.offsetHeight / 2
        ]);
        dirty = false;
      }
      const blend = 1 - Math.exp(-Math.min(32, time - last) / 95);
      last = time;
      let moving = false;
      function follow(value: number, target: number) {
        if (Math.abs(target - value) < .001) return target;
        moving = true;
        return value + (target - value) * blend;
      }
      x = follow(x, pointer ? pointer.x / innerWidth * 2 - 1 : 0);
      y = follow(y, pointer ? pointer.y / innerHeight * 2 - 1 : 0);
      depth = follow(depth, Math.min(1, Math.max(0, scrollY / innerHeight)));
      if (moving) schedule();
      art.style.setProperty("--mx",x.toFixed(3));
      art.style.setProperty("--my",y.toFixed(3));
      art.style.setProperty("--scroll",depth.toFixed(3));
      if (!pointer) return;
      tiles.forEach((tile,i) => {
        const dx = pointer ? pointer.x - centers[i][0] : 0;
        const dy = pointer ? pointer.y + scrollY - centers[i][1] : 0;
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
    const reset = () => {pointer=null;
      tiles.forEach(tile=>{
        tile.style.removeProperty("--pull-x");
        tile.style.removeProperty("--pull-y");
      });
      schedule()};
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === art) {
          dirty = true;
          active = entry.isIntersecting;
          art.toggleAttribute("data-paused",!active);
          wave?.toggleAttribute("data-paused",!active);
          reset();
        }
      }
    });
    observer.observe(art);
    window.addEventListener("pointermove", move, {passive:true});
    document.documentElement.addEventListener("pointerleave",reset);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",resize);
    reduced.addEventListener("change",reset);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove",move);
      document.documentElement.removeEventListener("pointerleave",reset);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",resize);
      reduced.removeEventListener("change",reset);
    };
  },[]);
  return null;
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Only ease coarse wheel steps. Fine scrolling and nested panels stay native.
export default function WheelMotion() {
  const path = usePathname();
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, target = 0, position = 0, written = 0;
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    }
    function tick(time: number) {
      frame = 0;
      if (scrollY !== written || document.hidden) return;
      const dt = Math.min(40, Math.max(1, time - last));
      last = time;
      position += (target - position) * (1 - Math.exp(-dt / 74));
      if (Math.abs(target - position) < 0.55) position = target;
      window.scrollTo({top: position, behavior: "instant"});
      written = scrollY;
      if (position !== target) frame = requestAnimationFrame(tick);
    }
    function wheel(event: WheelEvent) {
      const {deltaMode, deltaY, deltaX} = event;
      const coarse = deltaMode === 1 || (deltaMode === 0 && Math.abs(deltaY) >= 80 &&
        (deltaY % 100 === 0 || deltaY % 120 === 0));
      if (!coarse || deltaX || !deltaY || reduced.matches || !event.cancelable ||
          event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
          document.querySelector("dialog[open], [aria-modal=true]")) return stop();

      for (let node = event.target instanceof Element ? event.target : null;
           node && node !== document.body; node = node.parentElement) {
        if (node.matches("input,textarea,select,[contenteditable=true]") ||
            (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY))) return stop();
      }
      const root = document.documentElement;
      if (/hidden|clip/.test(getComputedStyle(root).overflowY) ||
          /hidden|clip/.test(getComputedStyle(document.body).overflowY)) return stop();
      if (!frame || written !== scrollY || (target - position) * deltaY < 0) {
        stop();
        position = target = written = scrollY;
        last = performance.now() - 8;
      }
      const step = deltaMode === 1 ? deltaY * 32 : deltaY;
      target = Math.max(0, Math.min(root.scrollHeight - root.clientHeight, target + step));
      event.preventDefault();
      if (!frame) frame = requestAnimationFrame(tick);
    }
    const interrupts = ["pointerdown","touchstart","keydown","blur","pagehide","hashchange"];
    interrupts.forEach(type => window.addEventListener(type, stop, {passive:true}));
    reduced.addEventListener("change", stop);
    window.addEventListener("wheel", wheel, {passive:false});
    return () => {
      stop();
      interrupts.forEach(type => window.removeEventListener(type, stop));
      reduced.removeEventListener("change", stop);
      window.removeEventListener("wheel", wheel);
    };
  }, [path]);
  return null;
}

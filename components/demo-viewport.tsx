"use client";
import { useEffect, useRef } from "react";

export default function DemoViewport({ children, activeKey }: { children: React.ReactNode; activeKey: number }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    function reveal() {
      if (window.location.hash !== "#demo") return false;
      const scene = root.current?.querySelector<HTMLElement>(".art-scene");
      if (!scene) return false;
      frame = requestAnimationFrame(() => scene.scrollIntoView({ block: "start", behavior: "instant" }));
      return true;
    }
    const observer = new MutationObserver(() => { if (reveal()) observer.disconnect(); });
    if (!reveal() && root.current) observer.observe(root.current, { childList: true, subtree: true });
    window.addEventListener("hashchange", reveal);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener("hashchange", reveal); };
  }, [activeKey]);
  return <div ref={root} id="demo">{children}</div>;
}

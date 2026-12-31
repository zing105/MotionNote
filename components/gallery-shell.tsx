"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import GalleryNav from "./gallery-nav";

const GalleryContext = createContext<{ guide: boolean; setGuide: (value: boolean) => void } | null>(null);
export const useGalleryShell = () => useContext(GalleryContext);

export default function GalleryShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [guide, setGuide] = useState(false);
  const content = useRef<HTMLDivElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const sidebarScroll = useRef(0);
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    // Keep the sidebar's own scroll position; only reset the document content.
    const frame = requestAnimationFrame(() => {
      if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (sidebar.current) sidebar.current.scrollTop = sidebarScroll.current;
      content.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  if (pathname === "/") return children;

  return <GalleryContext.Provider value={{ guide, setGuide }}>
    <div className="workspace-shell">
      <a className="workspace-skip" href="#workspace-content">본문으로 건너뛰기</a>
      <aside ref={sidebar} className="sidebar workspace-sidebar" aria-label="모션 노트 메뉴">
        <Link href="/" className="brand"><span className="brand-icon">m<span>↗</span></span>모션 노트<span className="brand-dot">.</span></Link>
        <div className="sidebar-label">WORKSPACE</div>
        <div className="sidebar-menu">
          <GalleryNav sidebar homeActive={!guide} onNavigate={() => {
            sidebarScroll.current = sidebar.current?.scrollTop ?? 0;
            setGuide(false);
          }} />
          <button className={pathname === "/motion" && guide ? "nav-item active" : "nav-item"} aria-pressed={pathname === "/motion" && guide} onClick={() => {
            setGuide(true);
            router.push("/motion", { scroll: true });
            window.scrollTo({ top: 0, behavior: "instant" });
            content.current?.focus({ preventScroll: true });
          }}><span>▤</span> 이용 가이드 <span className="nav-arrow">↗</span></button>
        </div>
        <div className="sidebar-note"><span className="note-symbol">✳</span><strong>작은 움직임, 더 나은 경험.</strong><p>직접 눌러보고 발견하며<br/>다음 아이디어를 찾아보세요.</p><span className="note-line" /></div>
        <div className="sidebar-footer"><span className="status-dot"/> 함께 만드는 라이브러리 <span>v.01</span></div>
      </aside>
      <div id="workspace-content" className="workspace-content" ref={content} tabIndex={-1}>{children}</div>
    </div>
  </GalleryContext.Provider>;
}

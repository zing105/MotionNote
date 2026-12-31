"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useRef, useState } from "react";
import { useGalleryShell } from "./gallery-shell";

const galleryLinks = [
  { path: "/", title: "첫 화면" },
  { path: "/design", title: "디자인 UI" },
  { path: "/gsap", title: "GSAP" },
  { path: "/floating-notes", title: "떠올랐다 제자리로" },
  { path: "/travel-index", title: "길을 고르는 책갈피" },
  { path: "/tidal-colors", title: "색이 밀려오는 자리" },
  { path: "/signal-shutter", title: "빛을 펼치는 창" },
  { path: "/scroll-ink", title: "천천히 읽는 초대" },
  { path: "/paper-voices", title: "종이 위의 두 목소리" },
  { path: "/reading-menu", title: "펼쳐 읽는 목차" },
  { path: "/closing-lines", title: "끝맺는 선" },
  { path: "/poster-preview", title: "한 장을 자세히 · 포스터 확대" },
  { path: "/program-sheet", title: "오늘 밤의 순서 · 공연 순서표" },
  { path: "/type-dive", title: "문장 속으로 · 활자 다이브" },
  { path: "/work-mode", title: "일의 리듬 · 작업 전환판" },
  { path: "/contact-sheet", title: "한 장에서 세 장으로 · 인화지" },
  { path: "/print-separation", title: "겹쳐서 만드는 색 · 인쇄판" },
  { path: "/ripple-studio", title: "모션 조판실 · 시간 스크럽" },
  { path: "/festival-route", title: "오늘의 장면 · 관람 코스" },
  { path: "/member-pass", title: "읽는 시간 · 이용권" },
  { path: "/message-stack", title: "도착한 안부 · 메모 묶음" },
  { path: "/aperture-atlas", title: "다음 장면의 입구" },
  { path: "/grid-workbench", title: "사이의 설계 · 그리드" },
  { path: "/layer-inspector", title: "견적 내역 펼쳐보기" },
  { path: "/sticker-studio", title: "작은 포스터 조판실" },
  { path: "/paired-wheels", title: "손으로 보내는 오후 · 두 휠" },
  { path: "/preference-studio", title: "두 가지 온도 · A/B" },
  { path: "/personality-mark", title: "나의 선 · 성향 퀴즈" },
  { path: "/motion", title: "라이브러리·기본 예시" },
  { path: "/scenes", title: "장면 인터랙션" },
  { path: "/type", title: "3D 활자" },
  { path: "/type/jamo", title: "한글 자모 조립" },
  { path: "/remix", title: "GSAP 리믹스" },
  { path: "/cinema", title: "영화 갤러리" },
  { path: "/scroll-reference", title: "스크롤 연출 실험" },
  { path: "/material-playground", title: "입체 소재 놀이터" },
  { path: "/diagonal-chapters", title: "사선 순환 장면" },
  { path: "/frost-archive", title: "얼음 렌즈 기록" },
  { path: "/night-window", title: "움직이면 열리는 밤" },
  { path: "/route-sculpture", title: "항로 조형실" },
  { path: "/screening-planner", title: "상영 플래너" },
  { path: "/weekend-finder", title: "주말 코스 찾기" },
  { path: "/event-drawer", title: "행사 안내 서랍" },
  { path: "/archive-search", title: "자료 빠른찾기" },
  { path: "/preparation-notes", title: "프로젝트 준비 노트" },
  { path: "/time-station", title: "시간의 정거장" },
  { path: "/season-postcards", title: "계절 엽서" },
];

export default function GalleryNav({ sidebar = false, homeActive = true, onNavigate }: { sidebar?: boolean; homeActive?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);
  const menuId = useId();
  const toggle = useRef<HTMLButtonElement>(null);
  const shell = useGalleryShell();
  if (shell && !sidebar) return null;
  return <div onKeyDown={event => { if (event.key === "Escape" && expanded) { setExpanded(false); toggle.current?.focus(); } }} className={`gallery-navigation ${sidebar ? "gallery-navigation--sidebar" : ""} ${expanded ? "is-expanded" : ""}`}><button ref={toggle} className="gallery-menu-toggle" aria-expanded={expanded} aria-controls={menuId} onClick={() => setExpanded(value => !value)}>갤러리 메뉴 <span>{expanded ? "접기 −" : "전체 보기 +"}</span></button><nav id={menuId} className={`common-nav ${sidebar ? "common-nav--sidebar" : ""}`} aria-label="갤러리 바로가기">
    {galleryLinks.map(link => <Link href={link.path} scroll={!sidebar} key={link.path} aria-current={(pathname === link.path || (link.path === "/scroll-reference" && pathname.startsWith("/scroll-reference/"))) && (link.path !== "/motion" || homeActive) ? "page" : undefined} onClick={event => {
      if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      setExpanded(false);
      onNavigate?.();
      if(pathname===link.path){
        event.preventDefault();
        window.history.replaceState(window.history.state,"",link.path);
        window.scrollTo({top:0,left:0,behavior:"instant"});
        document.getElementById("workspace-content")?.focus({preventScroll:true});
      }
    }}>{link.title}</Link>)}
  </nav></div>;
}

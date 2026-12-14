"use client";

import { useEffect, useRef, useState } from "react";
import type { DemoKind } from "../lib/examples";

function Like() {
  const [liked, setLiked] = useState(false);
  return <div className="like-demo"><button className={`heart ${liked ? "liked" : ""}`} aria-label="좋아요" aria-pressed={liked} onClick={() => setLiked(!liked)}>{liked ? "♥" : "♡"}</button><span>{liked ? "마음이 전해졌어요" : "마음을 눌러보세요"}</span></div>;
}
function Tabs() {
  const [tab, setTab] = useState(0);
  const labels = ["아이디어", "디자인", "개발"];
  const descriptions = ["작은 생각에서 시작해요 ✦", "생각에 형태를 더해요 ◈", "함께 움직이게 만들어요 ↗"];
  return <div className="tabs-demo"><div role="tablist" aria-label="작업 단계">{labels.map((label, i) => <button key={label} id={`tab-${i}`} role="tab" aria-controls="stage-panel" aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={e => { if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) { e.preventDefault(); const next = e.key === "Home" ? 0 : e.key === "End" ? 2 : (i + (e.key === "ArrowRight" ? 1 : 2)) % 3; setTab(next); (e.currentTarget.parentElement?.children[next] as HTMLButtonElement).focus(); } }}>{label}</button>)}</div><p id="stage-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>{descriptions[tab]}</p></div>;
}
function Toggle() {
  const [on, setOn] = useState(true);
  return <div className="setting"><div><strong>새로운 영감 받기</strong><span>{on ? "알림이 켜져 있어요" : "알림이 꺼져 있어요"}</span></div><button className={`switch ${on ? "on" : ""}`} role="switch" aria-checked={on} aria-label="새로운 영감 알림" onClick={() => setOn(!on)}><span /></button></div>;
}
function Accordion() {
  return <details className="accordion"><summary>좋은 인터랙션이란 무엇인가요?<span>＋</span></summary><p>사용자의 행동에 자연스럽게 반응하고, 다음 행동을 명확하게 안내하는 경험이에요.</p></details>;
}
function Stepper() {
  const [count, setCount] = useState(2);
  return <div className="stepper-demo"><span>아이디어는 몇 개나 있나요?</span><div className="stepper"><button aria-label="수량 줄이기" disabled={count === 1} onClick={() => setCount(count - 1)}>−</button><output aria-live="polite">{count.toString().padStart(2, "0")}</output><button aria-label="수량 늘리기" disabled={count === 9} onClick={() => setCount(count + 1)}>＋</button></div><small>1개부터 9개까지</small></div>;
}
function Toast() {
  const [visible, setVisible] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return <div className="toast-demo"><button className="save-button" onClick={() => { setVisible(true); if (timer.current) clearTimeout(timer.current); timer.current = setTimeout(() => setVisible(false), 2800); }}>↗ &nbsp; 아이디어 저장하기</button><div className={`toast ${visible ? "visible" : ""}`} role="status">✓ &nbsp; 소중한 아이디어를 저장했어요</div></div>;
}
export const demos: Record<DemoKind, React.ComponentType> = { like: Like, tabs: Tabs, toggle: Toggle, accordion: Accordion, stepper: Stepper, toast: Toast };

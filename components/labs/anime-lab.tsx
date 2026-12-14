"use client";
import { animate, stagger, svg } from "animejs";
import { useEffect, useRef, useState } from "react";
import { useReduced } from "./use-reduced";

export default function AnimeLab() {
  const grid = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const wave = useRef<ReturnType<typeof animate> | null>(null);
  const drawing = useRef<ReturnType<typeof animate> | null>(null);
  const [origin, setOrigin] = useState(24);
  const [drawn, setDrawn] = useState(false);
  const reduced = useReduced();
  useEffect(() => { if (reduced) { wave.current?.revert(); drawing.current?.revert(); } return () => { wave.current?.revert(); drawing.current?.revert(); }; }, [reduced]);
  function ripple(index: number) {
    setOrigin(index); wave.current?.revert();
    if (grid.current && !reduced) wave.current = animate(grid.current.children, { scale: [1, 1.65, 1], translateY: [0, -13, 0], backgroundColor: ["#8eaa73", "#e0b06a", "#8eaa73"], delay: stagger(65, { grid: [7, 7], from: index }), duration: 700, ease: "inOutSine" });
  }
  function draw() {
    drawing.current?.revert(); setDrawn(true);
    if (path.current && !reduced) drawing.current = animate(svg.createDrawable(path.current), { draw: ["0 0", "0 1"], duration: 1900, ease: "inOutQuad" });
  }
  return <div className="lab-grid"><article className="lab-card"><div className="lab-canvas wave-canvas"><div className="wave-grid" ref={grid}>{Array.from({length:49},(_,i)=><button key={i} aria-label={`파동 시작점 ${i+1}`} aria-pressed={origin===i} onClick={()=>ripple(i)}/>)}</div></div><div className="lab-copy"><span>01 / STAGGER GRID</span><h2>손끝에서 번지는 파동</h2><p>49개의 점 중 하나를 눌러 시작점을 바꿔보세요. 거리별 지연으로 중심에서 가장자리까지 리듬이 퍼집니다.</p><button onClick={()=>ripple(origin)}>파동 다시 재생 ↗</button><small role="status">시작점 {origin+1} · {reduced ? "동작 줄이기: 선택만 표시" : "거리 기반 stagger"}</small><details><summary>언제 사용하나요?</summary><p>온보딩의 요소 등장, 대시보드 카드의 순차적 전환처럼 여러 요소에 하나의 흐름을 줄 때 적합합니다.</p></details></div></article><article className="lab-card"><div className="lab-canvas drawing-canvas"><svg viewBox="0 0 320 180" role="img" aria-label="산과 해를 연결하는 선 드로잉"><path d="M25 140 L95 52 L152 122 L198 77 L290 140 Z M178 45 A22 22 0 1 0 222 45 A22 22 0 1 0 178 45" fill="none" stroke="#e5b979" strokeWidth="1" opacity=".3"/><path ref={path} d="M25 140 L95 52 L152 122 L198 77 L290 140 Z M178 45 A22 22 0 1 0 222 45 A22 22 0 1 0 178 45" fill="none" stroke="#e5b979" strokeWidth="3" strokeLinecap="round" style={{opacity:drawn?1:0}}/></svg><span className="canvas-caption">A LANDSCAPE, ONE LINE AT A TIME.</span></div><div className="lab-copy"><span>02 / SVG DRAWABLE</span><h2>선으로 그리는 첫인상</h2><p>SVG 경로가 펜으로 그린 듯 완성됩니다. 다시 재생해 드로잉의 시작과 끝을 비교해보세요.</p><button onClick={draw}>SVG 드로잉 재생 ↗</button><small role="status">{drawn ? "드로잉 재생됨" : "재생을 눌러 시작"}{reduced ? " · 즉시 완성" : " · 1.9초"}</small><details><summary>언제 사용하나요?</summary><p>브랜드 심볼, 빈 화면의 안내 일러스트, 완료 체크처럼 경로 자체가 의미를 전달할 때 사용합니다.</p></details></div></article></div>;
}

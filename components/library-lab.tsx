"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import report from "../lib/library-sizes.json";
import { ReduceMotionContext } from "./labs/use-reduced";

const loading = () => <div className="lab-loading" role="status">실제 라이브러리와 데모를 불러오는 중…</div>;
const Anime = dynamic(() => import("./labs/anime-lab"), { loading, ssr: false });
const Motion = dynamic(() => import("./labs/motion-lab"), { loading, ssr: false });
const Gsap = dynamic(() => import("./labs/gsap-lab"), { loading, ssr: false });
type Library = "anime" | "motion" | "gsap";
export default function LibraryLab() {
  const [selected, setSelected] = useState<Library>("anime");
  const [reduceMotion, setReduceMotion] = useState(false);
  const active = report.libraries.find(item => item.id === selected)!;
  const minimum = Math.min(...report.libraries.map(item => item.gzipBytes));
  return <section id="library-lab" className="library-lab" aria-label="라이브러리 실험실"><div className="lab-intro"><div><span className="eyebrow">BEYOND THE BASICS / LIBRARY LAB</span><h2>같은 움직임에도, 다른 도구가 필요하니까.</h2><p>실제 라이브러리로 만든 여섯 가지 실험. 움직임의 성격과 사용 맥락을 비교하세요.</p></div><span className="lab-index">03 TOOLS<br/>06 EXPERIMENTS</span></div><div className="library-tabs" role="group" aria-label="애니메이션 라이브러리 선택">{report.libraries.map(item=><button key={item.id} aria-pressed={selected===item.id} className={selected===item.id?"chosen":""} onClick={()=>{setSelected(item.id as Library);}}><span>{item.name}<small>v{item.version}</small></span><strong>{(item.gzipBytes/1000).toFixed(2)} <small>KB gzip</small></strong><span className="weight-label">{item.gzipBytes===minimum ? "이 import 범위에서 가장 가벼움" : `최소 대비 ${(item.gzipBytes/minimum).toFixed(2)}배`}</span></button>)}</div><div className="library-toolbar"><p><strong>{active.name}</strong> · {active.summary}</p><a href={active.url} target="_blank" rel="noreferrer">공식 문서 ↗</a></div><label className="reduce-control"><input type="checkbox" checked={reduceMotion} onChange={event=>setReduceMotion(event.target.checked)}/> 동작 줄이기 미리보기 <span>시스템 설정도 자동 반영합니다</span></label><details className="measurement"><summary>크기 측정 기준과 실제 import 보기 <span>＋</span></summary><p>{report.method}</p><p>측정일 {report.measuredAt.slice(0,10)} · esbuild {report.esbuildVersion} · Node {report.nodeVersion} · <code>npm run measure:libraries</code>로 재측정</p>{report.libraries.map(item=><div key={item.id}><strong>{item.name} v{item.version}</strong><code>{item.imports.join(" / ")}</code><span>minify {(item.minifiedBytes/1000).toFixed(2)} KB → gzip {(item.gzipBytes/1000).toFixed(2)} KB</span></div>)}</details><div id="library-demo"><ReduceMotionContext.Provider value={reduceMotion}><div key={selected}>{selected==="anime"?<Anime/>:selected==="motion"?<Motion/>:<Gsap/>}</div></ReduceMotionContext.Provider></div></section>;
}

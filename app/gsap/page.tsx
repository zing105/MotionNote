"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useReduced } from "../../components/labs/use-reduced";
import "./gsap.css";
const specimens = [
  {name:"바람의 결",color:"#c5cead",mark:"WIND",text:"흔들리는 풀잎에서 발견한 느린 리듬."},
  {name:"물의 파장",color:"#b8cbd0",mark:"WATER",text:"작은 물방울 하나가 넓혀가는 원."},
  {name:"빛의 온도",color:"#e4c09a",mark:"LIGHT",text:"오후 네 시, 창가에 잠시 머문 색."},
  {name:"돌의 시간",color:"#cdc2b7",mark:"STONE",text:"오래 기다려서 더 부드러워진 표면."},
];
export default function Page(){
 const root=useRef<HTMLDivElement>(null); const tl=useRef<gsap.core.Timeline|null>(null);
 const desired=useRef(false); const [spread,setSpread]=useState(false); const [manual,setManual]=useState(false); const system=useReduced(); const reduced=manual||system;
 const [selected,setSelected]=useState(0); const [progress,setProgress]=useState(0);
 useEffect(()=>{
  const ctx=gsap.context(()=>{
   const cards=gsap.utils.toArray<HTMLElement>(".specimen");
   tl.current=gsap.timeline({paused:true,onUpdate:()=>setProgress(Math.round((tl.current?.progress()??0)*100))});
   cards.forEach((card,i)=>tl.current!.fromTo(card,{xPercent:(1.5-i)*76,rotation:(i-1.5)*-7,y:Math.abs(i-1.5)*9},{xPercent:0,rotation:0,y:0,duration:.95,ease:"power3.inOut"},i*.065));
   tl.current.progress(desired.current?1:0).pause();
  },root);
  return()=>{ctx.revert();tl.current=null;};
 },[]);
 useEffect(()=>{if(reduced)tl.current?.progress(desired.current?1:0).pause();},[reduced]);
 function toggle(next:boolean){desired.current=next;setSpread(next);if(reduced)tl.current?.progress(next?1:0).pause();else if(next)tl.current?.play();else tl.current?.reverse();}
 return <main className="gsap-page" ref={root}><header className="gsap-heading"><h1>GSAP · 표본 보관함</h1><p>겹쳐 보관한 네 권을 펼쳐 살펴보세요. 같은 물건이 자리를 바꾸는 과정을 직접 조절합니다.</p></header>
 <section className="specimen-demo" aria-label="표본 배치 전환"><div className="specimen-toolbar"><div><button aria-pressed={!spread} onClick={()=>toggle(false)}>겹쳐 보관</button><button aria-pressed={spread} onClick={()=>toggle(true)}>나란히 펼치기</button></div><label><input type="checkbox" checked={manual} onChange={e=>setManual(e.target.checked)}/> 동작 줄이기</label></div>
 <div className="specimen-stage" onKeyDown={e=>{if(e.key==="Escape"){toggle(false);} if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();setSelected(s=>(s+(e.key==="ArrowRight"?1:3))%4);}}} tabIndex={0} aria-label="표본 무대. 좌우 방향키로 표본 선택, Escape로 보관">
 <div className="specimen-track">{specimens.map((s,i)=><div key={s.mark} className={`specimen ${selected===i?'is-selected':''}`} style={{background:s.color,zIndex:selected===i?5:4-i}} aria-hidden="true"><span>FIELD NOTES / {String(i+1).padStart(2,'0')}</span><strong>{s.mark}</strong><div className={`specimen-art art-${i}`}><i/><i/><i/></div><b>{s.name}</b><small>자연의 움직임을 모으는 기록</small></div>)}</div>
 </div><div className="specimen-bottom"><div role="group" aria-label="표본 선택">{specimens.map((s,i)=><button key={s.mark} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{s.name}</button>)}</div><p aria-live="polite"><strong>{specimens[selected].name}</strong> — {specimens[selected].text}</p><label className="specimen-scrub">전환 위치 <output>{progress}%</output><input aria-label="전환 위치" type="range" min="0" max="100" step={reduced?100:1} value={progress} onChange={e=>{const p=Number(e.target.value);tl.current?.progress(p/100).pause();desired.current=p>=50;setSpread(p>=50);}}/></label></div></section>
 <footer className="gsap-source"><h2>선반에서 앞으로, 다시 제자리로.</h2><p><a href="https://library.jjangik.kr/" target="_blank" rel="noreferrer">Interaction Library · Jungik Lee 원본 보기</a>의 선반/목록 전환에서 착안했습니다. 책이 앞으로 나와 나란히 정렬되고, 선반으로 복귀하는 공간적 변화를 평면 표본으로 재구성했습니다. 원본 이미지·모델·음원은 사용하지 않습니다.</p><p>버튼을 빠르게 번갈아 눌러도 현재 위치에서 반전합니다. 슬라이더로 중간 장면을 멈춰보세요. Tab·Enter로 조작하고 무대에서는 좌우 방향키와 Escape를 사용할 수 있습니다.</p><p>{reduced?'동작 줄이기 적용: 정지 배치로 즉시 전환합니다.':'GSAP timeline · 순차 이동 · play / reverse · progress'} · <a href="https://gsap.com/showcase/?tags=UI+Interactions" target="_blank" rel="noreferrer">GSAP UI Interactions 등재 목록</a></p></footer></main>;
}

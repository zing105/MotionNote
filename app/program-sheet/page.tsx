"use client";
import {useEffect,useRef,useState,type CSSProperties} from "react";
import "./program-sheet.css";
const acts=[{time:"19:00",title:"문을 여는 소리",kind:"피아노 독주",detail:"작은 선율이 공간을 채우는 첫 번째 무대 · 15분"},{time:"19:15",title:"서로의 박자",kind:"현악 이중주",detail:"두 악기가 주고받는 대화 · 20분"},{time:"19:35",title:"긴 숨, 짧은 쉼",kind:"어쿠스틱 앙상블",detail:"오늘의 속도를 잠시 내려놓는 시간 · 25분"}];
export default function ProgramSheet(){
 const [progress,setProgress]=useState(0),[target,setTarget]=useState(0),[reduced,setReduced]=useState(false),[chosen,setChosen]=useState(0);
 const current=useRef(0),openButton=useRef<HTMLButtonElement>(null),closeButton=useRef<HTMLButtonElement>(null),focusOnOpen=useRef(false),focusOnClose=useRef(false);
 useEffect(()=>{const media=matchMedia("(prefers-reduced-motion: reduce)");const update=()=>setReduced(media.matches);update();media.addEventListener("change",update);return()=>media.removeEventListener("change",update);},[]);
 useEffect(()=>{let frame=0,last=performance.now();function tick(now:number){const dt=Math.min(64,now-last);last=now;const next=reduced?target:current.current+(target-current.current)*(1-Math.exp(-.0175*dt));current.current=Math.abs(next-target)<.001?target:next;setProgress(current.current);if(current.current!==target)frame=requestAnimationFrame(tick);}frame=requestAnimationFrame(tick);return()=>cancelAnimationFrame(frame);},[target,reduced]);
 useEffect(()=>{if(progress===1&&focusOnOpen.current){focusOnOpen.current=false;closeButton.current?.focus({preventScroll:true});}if(progress===0&&focusOnClose.current){focusOnClose.current=false;openButton.current?.focus({preventScroll:true});}},[progress]);
 function show(){focusOnClose.current=false;focusOnOpen.current=true;setTarget(1);}
 function hide(){focusOnOpen.current=false;focusOnClose.current=true;setTarget(0);if(current.current===0)openButton.current?.focus({preventScroll:true});}
 const ready=progress===1;
 return <main className="program-sheet" onKeyDown={e=>{if(e.key==="Escape"&&target>0){e.preventDefault();hide();}}}>
 <header><p className="program-kicker">작은 공연장 / 모션 노트 12.17</p><h1>오늘 밤의 순서</h1><p>공연의 흐름을 펼쳐 보고, 마음에 드는 무대를 골라보세요.</p></header>
 <div className="program-controls" aria-label="전환 살펴보기"><button onClick={hide}>처음으로</button><button onClick={()=>{focusOnOpen.current=false;setTarget(.5);}}>중간 살펴보기</button><button onClick={show}>끝까지 펼치기</button><label><input type="checkbox" checked={reduced} onChange={e=>setReduced(e.target.checked)}/> 움직임 줄이기</label><output aria-live="polite">{target===.5?"중간 상태":ready?"순서표가 열렸습니다":target===0?"공연 소개":"펼치는 중"}</output></div>
 <section className="program-stage" style={{"--sheet-progress":progress} as CSSProperties} aria-label="공연 소개와 순서표">
 <div className="program-poster" inert={progress>0}><span className="program-edition">가상 공연 안내 · VOL. 03</span><div className="program-score" aria-hidden="true">𝄞<i/><i/><i/><i/><i/></div><h2>소리가 머무는<br/>작은 저녁</h2><p>12월 17일, 오후 7시<br/>모션 노트 소극장 · 예시 프로그램</p><div className="program-ticket"><span>선택한 무대</span><strong>{acts[chosen].title}</strong><button ref={openButton} aria-expanded={target===1} aria-controls="program-list" onClick={show}>공연 순서 펼치기 <span aria-hidden="true">↗</span></button></div></div>
 <div className="program-shade" aria-hidden="true"/>
 <section id="program-list" className="program-panel" aria-labelledby="program-list-title" aria-hidden={progress===0} inert={!ready} style={{visibility:progress===0?"hidden":"visible",opacity:progress,transform:`translateY(${reduced?0:50*(1-progress)}px)`}}>
 <div className="program-panel-head"><div><span>세 번의 무대, 하나의 저녁</span><h2 id="program-list-title">공연 순서표</h2></div><button ref={closeButton} onClick={hide} aria-label="순서표 닫고 소개로 돌아가기">닫기 ×</button></div>
 <ol>{acts.map((act,i)=><li key={act.time}><button aria-pressed={chosen===i} onClick={()=>setChosen(i)}><span className="program-number">0{i+1}</span><span className="program-act"><small>{act.kind} · {act.time}</small><strong>{act.title}</strong><span>{act.detail}</span></span><span className="program-check">{chosen===i?"선택됨":"선택"}</span></button></li>)}</ol><p className="program-result" role="status">관심 무대: {acts[chosen].title}</p><p className="program-hint">Esc 또는 닫기로 공연 소개에 돌아갑니다.</p>
 </section></section>
 <footer><p>No Mercy Michel의 목록 열기·닫기에서 투명도와 세로 이동을 함께 보간하는 원리를 참고했습니다. 공연 정보는 데모용이며 실제 예약은 진행하지 않습니다.</p><a href="https://www.awwwards.com/sites/no-mercy-michel" target="_blank" rel="noreferrer">참고 작품 · SOTD 2026.12.16</a></footer>
 </main>;
}

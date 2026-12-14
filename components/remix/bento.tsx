"use client";
import {gsap} from "gsap";
import {Flip} from "gsap/Flip";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {useEffect,useRef,useState} from "react";
import {useReduced} from "../labs/use-reduced";
type Variant='photo'|'product'|'stage';
const titles={photo:['사진을 고르는 시간.','콘택트시트에서 대표 컷으로'],product:['형태에서 디테일까지.','컬렉션에서 하나의 사물로'],stage:['모든 순간이, 이 무대를 향해.','일정표에서 메인 스테이지로']};
const photoNames=['고요한 해안','들판의 숨','먼 곳의 빛','호수의 오후','빛의 가장자리','머무는 풍경'];
const productNames=['PORTABLE / 01','LIGHT / 02','SOUND / 03','OBJECT / 04','STUDY / 05','FORM / 06'];
const stageNames=['OPENING','SLOW WAVES','NIGHT GROOVE','MAIN STAGE','AFTER HOURS','CLOSING'];
export default function Bento({variant}:{variant:Variant}){const root=useRef<HTMLDivElement>(null);const viewport=useRef<HTMLDivElement>(null);const grid=useRef<HTMLDivElement>(null);const tl=useRef<gsap.core.Timeline|null>(null);const value=useRef(0);const [progress,setProgress]=useState(0);const reduced=useReduced();
useEffect(()=>{
 if(!grid.current||!viewport.current)return;gsap.registerPlugin(Flip,ScrollTrigger);
 let animationContext:gsap.Context|undefined;let width=0;
 function rebuild(){
  if(!grid.current||!viewport.current)return;
  animationContext?.revert();grid.current.classList.remove('remix-final');
  gsap.set(grid.current.querySelectorAll('.bento-piece'),{clearProps:'all'});
  animationContext=gsap.context(()=>{
   if(reduced){const still=value.current>=50?100:0;grid.current!.classList.toggle('remix-final',still===100);tl.current=null;setProgress(still);value.current=still;return;}
   const items=grid.current!.querySelectorAll('.bento-piece');
   grid.current!.classList.add('remix-final');
   const target=Flip.getState(items);
   grid.current!.classList.remove('remix-final');
   const flip=Flip.to(target,{duration:1,ease:'none',simple:true});
   const timeline=gsap.timeline({paused:true});tl.current=timeline;timeline.add(flip,0);
   timeline.fromTo('.bento-final-caption',{opacity:0,y:18},{opacity:1,y:0,duration:.35,ease:'none'},.65);
   {
    viewport.current!.scrollTop=(viewport.current!.scrollHeight-viewport.current!.clientHeight)*value.current/100;
    const sync=(self:ScrollTrigger)=>{value.current=Math.round(self.progress*100);setProgress(value.current);};
    const trigger=ScrollTrigger.create({animation:timeline,trigger:'.bento-track',scroller:viewport.current,start:'top top',end:'bottom bottom',scrub:true,onUpdate:sync,onRefresh:sync});trigger.refresh();
   }
  },root);
 }
 rebuild();
 const observer=new ResizeObserver(entries=>{const next=Math.round(entries[0].contentRect.width);if(next!==width){width=next;rebuild();}});observer.observe(viewport.current);
 return()=>{observer.disconnect();animationContext?.revert();if(grid.current){grid.current.classList.remove('remix-final');gsap.set(grid.current.querySelectorAll('.bento-piece'),{clearProps:'all'});}tl.current=null;};
},[variant,reduced]);
function seek(next:number){if(reduced)next=next>=50?100:0;value.current=next;setProgress(next);if(reduced){grid.current?.classList.toggle('remix-final',next===100);}else if(viewport.current){viewport.current.scrollTop=(viewport.current.scrollHeight-viewport.current.clientHeight)*next/100;ScrollTrigger.update();}}
const names=variant==='photo'?photoNames:variant==='product'?productNames:stageNames;
return <section ref={root} className={`art-scene bento-remix bento-${variant}`}><div ref={viewport} className="bento-viewport" role="region" aria-label={`${titles[variant][1]} 스크롤 영역`} tabIndex={0}><div className="bento-track"><div className="bento-sticky"><div className="bento-canvas-heading"><span>{variant==='photo'?'FIELD NOTES / CONTACT SHEET':variant==='product'?'ATELIER OBJECTS / COLLECTION':'MOTION FESTIVAL / LIVE'}</span><h3>{titles[variant][0]}</h3></div><div className="remix-bento-grid" ref={grid}>{names.map((name,i)=><div key={name} className={`bento-piece piece-${i}`}>
{variant==='photo'?<><img src={`/remix/${['coast','field','dunes'][i%3]}.jpg`} alt={`${name} 풍경 사진`} draggable={false}/><span className="photo-index">FRAME / 0{i+1}</span></>:variant==='product'?<><div className={`product-sculpture sculpture-${i}`} aria-hidden="true"><i/><i/><i/><span/></div><span className="object-tag">{name}</span></>:<><span className="stage-slot">{['16:00','17:30','19:00','20:30','22:00','23:30'][i]}</span><strong>{name}</strong><div className="stage-light" aria-hidden="true"/><span className="stage-artist">{['WARM UP SET','ECHO COLLECTIVE','SOFT SIGNAL','AFTERGLOW LIVE','NIGHT PEOPLE','ONE LAST SONG'][i]}</span></>}
</div>)}</div><div className="bento-final-caption"><span>{variant==='photo'?'SELECTED FRAME / 03':variant==='product'?'SOUND / OBJECT 03':'TONIGHT / MAIN STAGE'}</span><strong>{variant==='photo'?'멀리서 발견한 빛.':variant==='product'?'좋은 형태는 가까이서 완성된다.':'AFTERGLOW'}</strong></div><div className="bento-scroll-hint">아래로 스크롤 ↓ <span>위로 올리면 원래 배치로 돌아갑니다.</span><output>{progress}%</output></div></div></div></div><div className="scene-control-panel"><div><span className="scene-kicker">SCRUBBED BENTO / GSAP FLIP + SCROLLTRIGGER</span><h3>{titles[variant][1]}</h3><p>{variant==='photo'?'작은 프레임을 한 장의 대표 사진으로 확대합니다. 주변 사진은 화면 밖으로 흩어지고 선택한 프레임은 중앙을 채웁니다.':variant==='product'?'서로 다른 사물을 늘어놓은 진열대가 하나의 제품 설명으로 바뀝니다. 대표 사물은 왼쪽으로 이동하고 디테일 문장은 오른쪽에서 나타납니다.':'여섯 팀의 일정표가 한 공연에 집중하는 무대로 바뀝니다. 메인 공연은 가로로 길게 확장되고 다른 일정은 위아래로 물러납니다.'}</p></div><div><label htmlFor={`bento-${variant}`}>레이아웃 전환 <output>{progress}%</output></label><input id={`bento-${variant}`} type="range" min="0" max="100" step={reduced?100:1} value={progress} onChange={e=>seek(Number(e.target.value))}/><div className="scene-buttons"><button onClick={()=>seek(0)}>전체 배치로</button><button onClick={()=>seek(100)}>대표 장면으로</button></div><small>{reduced?'동작 줄이기: 전체/대표 버튼으로 정지 배치를 즉시 선택합니다.':'영역 안에서 스크롤·역스크롤 / Page Up·Down / 슬라이더로 전환 조절'}</small></div></div></section>;}

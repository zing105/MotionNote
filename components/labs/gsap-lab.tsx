"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useState } from "react";
import { useReduced } from "./use-reduced";

export default function GsapLab() {
  const root=useRef<HTMLDivElement>(null); const scroller=useRef<HTMLDivElement>(null);
  const timeline=useRef<gsap.core.Timeline|null>(null);
  const [playing,setPlaying]=useState(false); const [progress,setProgress]=useState(0);
  const reduced=useReduced();
  useEffect(()=>{
    if(!root.current||!scroller.current)return;
    gsap.registerPlugin(ScrollTrigger);
    const context=gsap.context(()=>{
      timeline.current=gsap.timeline({paused:true,onComplete:()=>setPlaying(false)}).fromTo('.story-orbit',{scale:.25,rotation:-100,opacity:0},{scale:1,rotation:0,opacity:1,duration:reduced?0:.7,ease:'back.out(1.5)'}).fromTo('.story-title',{y:25,opacity:0},{y:0,opacity:1,duration:reduced?0:.55},reduced?0:'-=0.2').fromTo('.story-line',{scaleX:0},{scaleX:1,duration:reduced?0:.5}).fromTo('.story-end',{opacity:0},{opacity:1,duration:reduced?0:.35});
      timeline.current.progress(1);
      if(!reduced){
        const syncProgress = (self: ScrollTrigger) => setProgress(Math.round(self.progress*100));
        const orbit=gsap.to('.scroll-planet',{x:180,rotation:300,scale:.65,ease:'none',scrollTrigger:{trigger:'.scroll-track',scroller:scroller.current,start:'top top',end:'bottom bottom',scrub:true,onUpdate:syncProgress,onRefresh:syncProgress}});
        // Re-enabling motion can retain a nonzero native scroll position.
        orbit.scrollTrigger?.refresh();
      }
    },root);
    setPlaying(false);
    return ()=>{context.revert();timeline.current=null;};
  },[reduced]);
  return <div ref={root} className="lab-grid"><article className="lab-card"><div className="lab-canvas timeline-canvas"><div className="story-orbit">✳</div><h3 className="story-title">MAKE IT MOVE.</h3><span className="story-line"/><p className="story-end">하나의 이야기가 되는 움직임</p></div><div className="lab-copy"><span>01 / SEQUENCED TIMELINE</span><h2>장면을 연출하는 타임라인</h2><p>심볼 → 제목 → 구분선 → 설명. 겹침과 순서를 조절해 네 요소가 하나의 장면으로 완성됩니다.</p><div className="lab-actions"><button onClick={()=>{timeline.current?.restart();setPlaying(!reduced);}}>타임라인 재생 ↗</button><button disabled={!playing} onClick={()=>{timeline.current?.pause();setPlaying(false);}}>일시정지</button><button onClick={()=>{if(timeline.current?.progress()===1)timeline.current.restart();else timeline.current?.resume();setPlaying(!reduced);}}>이어서 재생</button></div><small role="status">{reduced?"동작 줄이기: 즉시 완료":playing?"타임라인 재생 중":"대기 / 정지"}</small><details><summary>언제 사용하나요?</summary><p>제품 소개, 히어로 섹션, 스토리텔링처럼 여러 요소의 타이밍을 정밀하게 맞추는 연출에 사용합니다.</p></details></div></article><article className="lab-card"><div className="lab-canvas scrub-canvas"><div ref={scroller} className="scroll-window" tabIndex={0} role="region" aria-label="스크롤 애니메이션 실험 영역"><div className="scroll-track"><div className="scroll-sticky"><span className="scroll-label">SCROLL TO EXPLORE ↓</span><div className="planet-rail"/><div className="scroll-planet">◉</div><span className="scroll-end-label">A JOURNEY THROUGH SPACE</span></div></div></div><output className="scrub-progress">{reduced?"정적 보기":`${progress}%`}</output></div><div className="lab-copy"><span>02 / SCROLLTRIGGER SCRUB</span><h2>스크롤로 움직이는 궤도</h2><p>위 영역 안에서 스크롤해보세요. 스크롤 위치에 따라 행성의 이동·회전·크기가 함께 변합니다.</p><button onClick={()=>scroller.current?.scrollTo({top:0,behavior:'instant'})}>처음으로 되돌리기 ↗</button><small>영역에 Tab으로 진입 → 방향키 / Page Down{reduced?" · 스크럽 비활성화":""}</small><details><summary>언제 사용하나요?</summary><p>스크롤에 맞춰 읽는 제품 소개와 데이터 스토리에 적합합니다. 페이지 스크롤을 가로채지 않고 별도 실험 영역을 사용합니다.</p></details></div></article></div>;
}

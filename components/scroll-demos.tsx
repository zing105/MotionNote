"use client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import GalleryNav from "./gallery-nav";
import { useReduced } from "./labs/use-reduced";
import { scrollEffects, type ScrollEffect } from "../lib/scroll-effects";

const colors=["#d1ee45","#b7dce8","#ffa17d","#afc4aa","#f0c584"];
const cardTitles=["생각이 모이고","관점이 바뀌고","순서가 이어지고","깊이가 생기고","흐름이 완성되고","다음 장면으로"];
export default function ScrollDemos({effect}:{effect:ScrollEffect}){
  const [force,setForce]=useState(false);const reduced=useReduced()||force;const meta=scrollEffects.find(item=>item.id===effect)!;
  return <main className={`scroll-demos ${reduced?'sd-reduced':''}`}><header className="sd-header"><Link href="/">← 모션 노트</Link><span>LOOPSII / LIVE MOTION STUDIES</span><a href="https://loopsii.com/" target="_blank" rel="noreferrer">원본 ↗</a></header><GalleryNav/>
    <div className="sd-content"><div className="sd-title"><h1>스크롤 연출 실험</h1><label><input type="checkbox" checked={force} onChange={event=>setForce(event.target.checked)}/> 동작 줄이기</label></div><nav className="sd-tabs" aria-label="효과 선택">{scrollEffects.map((item,i)=><Link key={item.id} href={`/scroll-reference/${item.id}`} aria-current={effect===item.id?'page':undefined}><span>0{i+1}</span>{item.name}</Link>)}</nav>
    <div className="sd-stage-title"><strong>{meta.name}</strong><span>GSAP / {meta.mode}</span></div><p className="sd-hint">{meta.hint}</p>
    {effect==='intro'?<IntroDemo key={effect} reduced={reduced}/>:<ScrubDemo key={effect} kind={effect} reduced={reduced}/>}
    <footer className="sd-footer"><span>원본의 개별 효과를 재구성한 실물 데모 · 선택한 효과만 실행</span><a href="https://loopsii.com/" target="_blank" rel="noreferrer">Loopsii 원본 ↗</a></footer></div>
  </main>;
}

function ScrubDemo({kind,reduced}:{kind:'hero'|'cards';reduced:boolean}){
  const root=useRef<HTMLDivElement>(null),scroller=useRef<HTMLDivElement>(null),canvas=useRef<HTMLDivElement>(null),timeline=useRef<gsap.core.Timeline|null>(null),saved=useRef(0);
  const [progress,setProgress]=useState(0),[size,setSize]=useState({width:0,height:0});
  useEffect(()=>{if(!canvas.current)return;const element=canvas.current;const measure=()=>{const width=Math.round(element.clientWidth),height=Math.round(element.clientHeight);setSize(old=>old.width===width&&old.height===height?old:{width,height});};measure();const observer=new ResizeObserver(measure);observer.observe(element);return()=>observer.disconnect();},[]);
  useEffect(()=>{
    if(!root.current||!scroller.current||!size.height)return;
    gsap.registerPlugin(ScrollTrigger);
    const context=gsap.context(()=>{
      const tl=gsap.timeline({paused:true,defaults:{ease:'none'}});timeline.current=tl;
      if(kind==='hero'){
        tl.fromTo('.sd-mosaic-frame',{scaleX:.82,y:0,opacity:1},{scaleX:1.14,y:-size.height*.28,opacity:.14,duration:1},0)
          .fromTo('.sd-frame-labels',{opacity:1},{opacity:0,duration:.65},0)
          .fromTo('.sd-travel-logo',{y:0,scale:1.55},{y:size.height*.2,scale:.72,duration:1},0)
          .fromTo('.sd-hero-destination',{opacity:0,y:28},{opacity:1,y:0,duration:.55},.45);
      }else{
        const small=window.matchMedia('(max-width:1023px)').matches;
        const cards=gsap.utils.toArray<HTMLElement>('.sd-stack-card');
        cards.forEach((card,i)=>gsap.set(card,{y:i===0?0:size.height+40,scale:1,rotationX:0}));
        for(let i=1;i<cards.length;i++){
          tl.to(cards[i],{y:0,duration:1},i-1);
          for(let j=0;j<i;j++){
            tl.to(cards[j],{scale:small?1:.82+j*.03,rotationX:small?0:-8,duration:1},i-1);
            tl.to(cards[j].querySelector('.sd-card-shade'),{opacity:small?0:Math.min(.4,.15+(i-j)*.055),duration:1},i-1);
          }
        }
      }
      if(reduced){tl.progress(saved.current/100);return;}
      scroller.current!.scrollTop=(scroller.current!.scrollHeight-scroller.current!.clientHeight)*saved.current/100;
      const sync=(self:ScrollTrigger)=>{const value=Math.round(self.progress*100);saved.current=value;setProgress(value);};
      const trigger=ScrollTrigger.create({trigger:'.sd-scroll-track',scroller:scroller.current,start:'top top',end:'bottom bottom',animation:tl,scrub:true,onUpdate:sync,onRefresh:sync});trigger.refresh();
    },root);
    return()=>{context.revert();timeline.current=null;};
  },[kind,reduced,size.width,size.height]);
  function seek(value:number){saved.current=value;setProgress(value);if(reduced)timeline.current?.progress(value/100);else if(scroller.current){scroller.current.scrollTop=(scroller.current.scrollHeight-scroller.current.clientHeight)*value/100;ScrollTrigger.update();}}
  return <div ref={root} className={`sd-demo sd-${kind}`}><div className="sd-scroll-window" ref={scroller} tabIndex={0} role="region" aria-label={kind==='hero'?'프레임 로고 스크롤 영역':'카드 적층 스크롤 영역'}><div className="sd-scroll-track"><div className="sd-canvas sd-sticky" ref={canvas}>
    {kind==='hero'?<><div className="sd-mosaic-frame" aria-hidden="true"><div className="sd-frame-labels"><span>IDEAS</span><span>IN MOTION</span></div><div className="sd-mosaic">{Array.from({length:33},(_,i)=><i key={i} className={`sd-shape-${i%6}`} style={{background:colors[i%colors.length]}}/>)}</div></div><div className="sd-travel-logo" aria-hidden="true">↗</div><div className="sd-hero-destination"><span>FROM A FRAME, INTO A FLOW</span><strong>다음 생각이<br/>시작되는 자리.</strong></div><div className="sd-canvas-corner">FRAME / LOGO TRANSFER<span>SCROLL ↓</span></div></>:<><div className="sd-stack-world" aria-hidden="true">{cardTitles.map((title,i)=><div className="sd-stack-card" key={title} style={{'--card-i':i,'--card-color':colors[i%colors.length]} as CSSProperties}><div className="sd-stack-copy"><span>0{i+1}<small>/06</small></span><strong>{title}</strong><div className="sd-card-rules"><i/><i/><i/></div><small>ONE CARD, THEN ANOTHER.</small></div><div className={`sd-stack-art sd-art-${i%3}`}><b>{['◒','↗','✳','◉','↔','◎'][i]}</b><i/><i/></div><div className="sd-card-shade"/></div>)}</div><div className="sd-canvas-corner">SIX LAYERS / SCROLL DEPTH<span>SCROLL ↓</span></div></>}
  </div></div></div><div className="sd-controls"><label htmlFor={`sd-${kind}-progress`}>{kind==='hero'?'이동 진행':'카드 진행'} <output>{progress}%{kind==='cards'?` · ${Math.min(6,Math.floor(progress/20)+1)} / 6`:''}</output></label><input id={`sd-${kind}-progress`} type="range" min={0} max={100} value={progress} onChange={event=>seek(Number(event.target.value))}/><div className="sd-buttons">{[0,50,100].map((value,i)=><button key={value} onClick={()=>seek(value)}>{['시작','중간','끝'][i]}</button>)}<span role="status">{reduced?'동작 줄이기 · 즉시 표시':'휠·터치 / 방향키·Page Up·Down / 슬라이더'}</span></div>{kind==='cards'&&<small className="sd-mobile-note">모바일: 세로 배치 · 축소와 회전 생략</small>}</div></div>;
}

function IntroDemo({reduced}:{reduced:boolean}){
  const root=useRef<HTMLDivElement>(null),scroller=useRef<HTMLDivElement>(null),reveal=useRef<gsap.core.Timeline|null>(null),orbit=useRef<gsap.core.Timeline|null>(null),autoRef=useRef(true);
  const [playing,setPlaying]=useState(false),[progress,setProgress]=useState(0),[auto,setAuto]=useState(true);
  useEffect(()=>{
    if(!root.current||!scroller.current)return;
    gsap.registerPlugin(ScrollTrigger);
    const context=gsap.context(()=>{
      if(reduced){gsap.set('.sd-intro-word',{yPercent:0,y:0});gsap.set('.sd-orbit',{scale:1,opacity:1});setProgress(100);setPlaying(false);return;}
      setProgress(0);
      const spin=gsap.timeline({paused:true}).to('.sd-orbit-ring',{rotation:360,duration:40,repeat:-1,ease:'none'},0).to('.sd-orbit-glyph',{rotation:-360,duration:40,repeat:-1,ease:'none'},0);orbit.current=spin;
      const tl=gsap.timeline({paused:true,onUpdate(){setProgress(Math.round(this.progress()*100));},onStart:()=>{setPlaying(true);if(autoRef.current)spin.play();},onComplete:()=>setPlaying(false),onReverseComplete:()=>{spin.pause();setPlaying(false);}});reveal.current=tl;
      gsap.utils.toArray<HTMLElement>('.sd-intro-line').forEach((line,i)=>tl.fromTo(line.querySelectorAll('.sd-intro-word'),{yPercent:115,y:0},{yPercent:0,y:0,duration:1,stagger:.06,ease:'power4.out'},i*.14));
      tl.fromTo('.sd-orbit',{scale:0,opacity:0},{scale:1,opacity:1,duration:1,ease:'back.out(1.5)'},.3);
      ScrollTrigger.create({trigger:'.sd-intro-track',scroller:scroller.current,start:'top top-=180',end:'bottom bottom',onEnter:()=>tl.play(),onLeaveBack:()=>{if(window.matchMedia('(min-width:1024px)').matches){tl.reverse();setPlaying(true);}}});
    },root);
    return()=>{context.revert();reveal.current=null;orbit.current=null;};
  },[reduced]);
  function play(){const tl=reveal.current;if(!tl)return;if(tl.progress()>=1)tl.restart();else tl.play();setPlaying(true);if(autoRef.current)orbit.current?.play();}
  function restart(){reveal.current?.restart();orbit.current?.restart();if(!autoRef.current)orbit.current?.pause();setPlaying(true);}
  function toggleOrbit(){const next=!auto;setAuto(next);autoRef.current=next;if(next&&progress>0)orbit.current?.play();else orbit.current?.pause();}
  return <div ref={root} className="sd-demo sd-intro"><div className="sd-scroll-window" ref={scroller} tabIndex={0} role="region" aria-label="문구 진입 스크롤 영역"><div className="sd-intro-track"><div className="sd-canvas sd-sticky"><div className="sd-canvas-corner">ENTER / THEN PLAY<span>SCROLL A LITTLE ↓</span></div><div className="sd-intro-layout"><div className="sd-intro-text" aria-label="작은 움직임이 다음 생각을 열어줍니다">{['작은 움직임이','다음 생각을','열어줍니다.'].map((line,i)=><div className="sd-intro-line" key={i} aria-hidden="true">{line.split(' ').map((word,j)=><span className="sd-word-mask" key={j}><span className="sd-intro-word">{word}</span></span>)}</div>)}<p className="sd-intro-state" role="status">{reduced?'완성 정지':progress===0?'↓ 무대 안에서 조금 내려보세요':playing?'문구 재생 중':progress===100?'문구 완성 · 도형 자동 회전은 별도':'문구 일시정지'}</p></div><div className="sd-orbit" aria-hidden="true"><b className="sd-orbit-center">↗</b><div className="sd-orbit-ring">{colors.slice(0,4).map((color,i)=><span key={color} className={`sd-orbit-item sd-orbit-item-${i}`} style={{background:color}}><b className="sd-orbit-glyph">{['✳','◉','↔','◒'][i]}</b></span>)}</div></div></div></div></div></div><div className="sd-controls"><div className="sd-playback"><label htmlFor="sd-intro-playback">문구 재생 <output>{progress}%</output></label><progress id="sd-intro-playback" max={100} value={progress}/></div><div className="sd-buttons"><button onClick={play} disabled={reduced}>재생</button><button onClick={()=>{reveal.current?.pause();setPlaying(false);}} disabled={reduced}>문구 정지</button><button onClick={restart} disabled={reduced}>처음부터</button><button aria-pressed={auto} onClick={toggleOrbit} disabled={reduced}>{auto?'자동 회전 정지':'자동 회전 재개'}</button><span>{reduced?'동작 줄이기 · 완성 문구 정지 표시':'문구 진입 재생 / 도형은 40초 주기 자동 회전'}</span></div></div></div>;
}

"use client";
import TextEditor, {validateLines} from "../text-editor";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { useReduced } from "../labs/use-reduced";

const defaultWords=["MOVE", "OUT", "LOUD"];
export default function PosterScene(){
 const [content,setContent]=useState(defaultWords);const [revision,setRevision]=useState(0);
 return <><TextEditor label="포스터 세 줄" initialValue={defaultWords.join("\n")} rows={3} help="3줄, 각 문구는 공백 포함 8글자까지. 앞뒤 공백은 제외합니다." validate={value=>validateLines(value,3,8)} onApply={value=>{setContent(value.split("\n").map(line=>line.trim()));setRevision(old=>old+1);}}/><PosterCanvas key={revision} words={content}/></>;
}
function PosterCanvas({words}:{words:string[]}){
 const root=useRef<HTMLDivElement>(null);const timeline=useRef<gsap.core.Timeline|null>(null);const [open,setOpen]=useState(false);const selectedOpen=useRef(false);const reduced=useReduced();
 useEffect(()=>{
  const context=gsap.context(()=>{
   const tl=gsap.timeline({paused:true,defaults:{ease:'power3.inOut'}});timeline.current=tl;
   tl.fromTo('.poster-upper',{rotationX:-178},{rotationX:0,duration:1},0).fromTo('.poster-lower',{rotationX:178},{rotationX:0,duration:1},.12).fromTo('.poster-ink',{opacity:.3},{opacity:1,duration:.8},.2).fromTo('.poster-shadow',{opacity:.7},{opacity:.08,duration:1},0);
   tl.progress(selectedOpen.current?1:0);
  },root);
  return ()=>{context.revert();timeline.current=null;};
 },[reduced]);
 function toggle(next:boolean){selectedOpen.current=next;setOpen(next);if(reduced)timeline.current?.progress(next?1:0);else if(next)timeline.current?.play();else timeline.current?.reverse();}
 return <section ref={root} className="art-scene poster-scene"><div className="poster-stage"><div className="poster-margin"><span>FOLDED MATTER</span><span>AN EXPERIMENT IN TYPE</span></div><div className="poster-object" aria-label={open?`${words.join(" ")} 포스터 펼쳐짐`:"접힌 타이포그래피 포스터"} role="img"><div className="poster-center"><div className="poster-ink"><span className="poster-mini">NO. 003 — STUDIO EXPERIMENT</span><strong style={{"--poster-length":Array.from(words[1]).length} as React.CSSProperties}>{words[1]}</strong><span className="poster-center-caption">IDEAS DON’T FIT IN A BOX.</span></div><div className="poster-upper"><div className="poster-ink"><div className="poster-rule"><span>MOTION</span><span>2026 / SEOUL</span></div><strong style={{"--poster-length":Array.from(words[0]).length} as React.CSSProperties}>{words[0]}</strong><span className="poster-smallprint">MAKE ROOM FOR WHAT COMES NEXT.</span></div><span className="poster-shadow"/></div><div className="poster-lower"><div className="poster-ink"><strong style={{"--poster-length":Array.from(words[2]).length} as React.CSSProperties}>{words[2]}{words[2]==="LOUD"&&<span>↗</span>}</strong><div className="poster-rule"><span>OPEN YOUR MIND.</span><span>THEN OPEN THE PAPER.</span></div></div><span className="poster-shadow"/></div></div></div><div className="poster-bottom"><span>01 PAPER / 03 PANELS / ONE IDEA</span><span>{open?"UNFOLDED":"FOLDED"}</span></div></div><div className="scene-control-panel"><div><span className="scene-kicker">종이의 접힘을 닮은 타이밍</span><h3>메시지에 공간을 주세요.</h3><p>세 면으로 접힌 포스터가 시차를 두고 펼쳐집니다. 펼치는 도중 다시 접어도 현재 위치에서 부드럽게 방향을 바꿉니다.</p></div><div><div className="scene-buttons"><button aria-pressed={open} onClick={()=>toggle(!open)}>{open?"포스터 접기":"포스터 펼치기"} ↗</button><button onClick={()=>{selectedOpen.current=true;setOpen(true);if(reduced)timeline.current?.progress(1);else timeline.current?.restart();}}>펼치기 다시 재생</button></div><p className="scene-status" role="status">{open?"포스터 펼침 선택":"포스터 접힘 선택"}{reduced?" · 동작 줄이기: 즉시 전환":""}</p><small>버튼에 Tab → Enter 또는 Space · 재생 중에도 방향 전환 가능</small></div></div></section>;
}

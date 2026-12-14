"use client";
import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { useReduced } from "../labs/use-reduced";

const tracks=[{name:"새벽의 주파수",en:"DAWN FREQUENCY",artist:"STUDIO / AMBIENT",time:"04:32",color:"#d9ab78",className:"dawn"},{name:"도시의 잔상",en:"AFTERIMAGE",artist:"STUDIO / ELECTRONIC",time:"03:48",color:"#a3baba",className:"city"},{name:"느린 궤도",en:"SLOW ORBIT",artist:"STUDIO / DOWNTEMPO",time:"05:16",color:"#b3a0bd",className:"orbit"}];
export default function RecordScene(){
 const root=useRef<HTMLDivElement>(null);const spin=useRef<gsap.core.Tween|null>(null);const [selected,setSelected]=useState(0);const [playing,setPlaying]=useState(false);const reduced=useReduced();const track=tracks[selected];
 useEffect(()=>{
  const context=gsap.context(()=>{if(!reduced)gsap.fromTo('.record-sleeve',{y:35,rotation:-5,opacity:0},{y:0,rotation:0,opacity:1,duration:.7,ease:'power3.out'});},root);
  return ()=>context.revert();
 },[selected,reduced]);
 useEffect(()=>{
  const context=gsap.context(()=>{if(!reduced)spin.current=gsap.to('.vinyl-disc',{rotation:'+=360',duration:12,ease:'none',repeat:-1,paused:true});},root);
  return ()=>{context.revert();spin.current=null;};
 },[reduced]);
 useEffect(()=>{
  if(!root.current)return;
  const observer=new IntersectionObserver(([entry])=>{if(playing&&!reduced&&entry.isIntersecting)spin.current?.resume();else spin.current?.pause();});
  observer.observe(root.current);
  return ()=>observer.disconnect();
 },[playing,reduced]);
 return <section ref={root} className="art-scene record-scene"><div className="record-stage"><div className="record-stage-top"><span>NOTES FROM THE LISTENING ROOM</span><span>SIDE A / 0{selected+1}</span></div><div className="record-object"><div className="vinyl-disc"><div style={{background:track.color}}><span>MN RECORDS</span><strong>0{selected+1}</strong><i/></div></div><div className={`record-sleeve cover-${track.className}`}><span className="sleeve-top">MOTION NOTE / ORIGINAL SERIES</span><div className="cover-art"><i/><i/><i/><i/><i/></div><div className="sleeve-title"><strong>{track.en}</strong><span>VOLUME 0{selected+1} / STEREO</span></div></div><div className={`tonearm ${playing?"engaged":""}`} style={{transition:reduced?"none":undefined}}/></div><div className="record-stage-bottom"><span>33⅓ RPM</span><span>{playing?"VISUAL PLAYBACK":"SELECT A RECORD"}</span></div></div><div className="record-panel"><div className="now-playing"><span className="scene-kicker">THE LISTENING ROOM</span><h3>{track.name}</h3><p>{track.artist}</p><button className="record-play" aria-pressed={playing} onClick={()=>setPlaying(!playing)}>{playing?"Ⅱ 비주얼 일시정지":"▶ 비주얼 재생"}</button><small>음원 없이 커버 전환과 회전만 보여주는 시각 데모입니다.{reduced?" 동작 줄이기 설정으로 회전이 멈춰 있습니다.":""}</small></div><div className="record-tracklist" role="group" aria-label="음반 선택">{tracks.map((item,i)=><button key={item.name} aria-pressed={selected===i} onClick={()=>setSelected(i)}><span>0{i+1}</span><span><strong>{item.name}</strong><small>{item.en}</small></span><span>{item.time}</span><span>{selected===i?"↗":"＋"}</span></button>)}</div></div></section>;
}

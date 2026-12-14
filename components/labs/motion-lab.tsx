"use client";
import { motion, LayoutGroup, useMotionValue, animate } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import { useReduced } from "./use-reduced";

export default function MotionLab() {
  const reduced = useReduced();
  const x = useMotionValue(0); const y = useMotionValue(0);
  const controls = useRef<ReturnType<typeof animate>[]>([]);
  const [position, setPosition] = useState("중앙");
  const [selected, setSelected] = useState(0);
  const group = useId();
  const options = ["발견", "정리", "공유"];
  const notes = ["새로운 영감을 수집하는 공간", "흩어진 생각을 하나의 흐름으로", "동료에게 아이디어를 전하는 순간"];
  function settle(nextX:number, nextY:number, label:string) {
    controls.current.forEach(c=>c.stop()); setPosition(label);
    if(reduced){x.set(nextX);y.set(nextY);return;}
    controls.current=[animate(x,nextX,{type:"spring",stiffness:220,damping:17}),animate(y,nextY,{type:"spring",stiffness:220,damping:17})];
  }
  useEffect(()=>()=>controls.current.forEach(c=>c.stop()),[]);
  useEffect(()=>{if(reduced){controls.current.forEach(c=>c.stop());x.set(0);y.set(0);}},[reduced,x,y]);
  return <div className="lab-grid"><article className="lab-card"><div className="lab-canvas drag-canvas"><div className="drag-cross"/><motion.button className="drag-tile" style={{x,y}} drag={!reduced} dragConstraints={{left:-90,right:90,top:-60,bottom:60}} dragElastic={.25} dragMomentum={false} onDragStart={()=>setPosition("드래그 중")} onDragEnd={()=>settle(0,0,"중앙으로 복귀")} aria-label="스프링 카드, 방향키로 이동하고 Enter로 복귀" onKeyDown={e=>{const delta:Record<string,[number,number]>={ArrowLeft:[-65,0],ArrowRight:[65,0],ArrowUp:[0,-45],ArrowDown:[0,45],Enter:[0,0],Home:[0,0]}; if(delta[e.key]){e.preventDefault();settle(...delta[e.key],e.key==="Enter"||e.key==="Home"?"중앙":"키보드 이동");}}}><span>✦</span><strong>DRAG ME</strong><small>놓으면 제자리로</small></motion.button></div><div className="lab-copy"><span>01 / DRAG + SPRING</span><h2>손에 붙는 스프링 카드</h2><p>카드를 끌었다 놓아보세요. 경계에서는 탄성이 생기고, 놓으면 스프링으로 중앙에 돌아옵니다.</p><button onClick={()=>settle(0,0,"중앙으로 복귀")}>중앙으로 복귀 ↗</button><small role="status">{position} · 방향키 이동 / Enter 복귀{reduced?" · 동작 줄이기: 드래그 해제":""}</small><details><summary>언제 사용하나요?</summary><p>카드 스와이프, 캔버스 도구와 직접 조작하는 UI에 적합합니다. 키보드 대체 조작도 함께 제공합니다.</p></details></div></article><article className="lab-card"><div className="lab-canvas shared-canvas"><LayoutGroup id={group}><div className="shared-switch" role="group" aria-label="공유 레이아웃 단계">{options.map((label,i)=><button key={label} aria-pressed={selected===i} onClick={()=>setSelected(i)}>{selected===i&&<motion.span className="shared-pill" layoutId="selection" transition={reduced?{duration:0}:{type:"spring",stiffness:350,damping:28}}/>}<span>{label}</span></button>)}</div><motion.div layout transition={{duration:reduced?0:.35}} className="shared-note"><span>{["◈","▤","↗"][selected]}</span><h3>{options[selected]}의 순간</h3><p>{notes[selected]}</p></motion.div></LayoutGroup></div><div className="lab-copy"><span>02 / SHARED LAYOUT</span><h2>선택을 따라 이어지는 맥락</h2><p>단계를 선택하면 하나의 배경이 다음 위치로 이동합니다. 공유된 요소가 화면 변화의 연결 고리가 됩니다.</p><small>각 버튼은 Tab과 Enter로 선택할 수 있어요.</small><details><summary>언제 사용하나요?</summary><p>탭 인디케이터, 선택 카드, 목록과 상세 화면의 연결처럼 위치가 바뀌어도 같은 요소임을 보여줄 때 사용합니다.</p></details></div></article></div>;
}

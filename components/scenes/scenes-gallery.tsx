"use client";
import GalleryNav from "../gallery-nav";
import DemoViewport from "../demo-viewport";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { ReduceMotionContext } from "../labs/use-reduced";

const loading=()=> <p className="scene-loading" role="status">장면을 준비하고 있어요…</p>;
const Product=dynamic(()=>import("./product-scene"),{ssr:false,loading});
const Landscape=dynamic(()=>import("./landscape-scene"),{ssr:false,loading});
const Poster=dynamic(()=>import("./poster-scene"),{ssr:false,loading});
const Record=dynamic(()=>import("./record-scene"),{ssr:false,loading});
const scenes=[{name:"제품 분해도",en:"FORM / FUNCTION",text:"하나의 제품, 정밀하게 맞물린 네 개의 층.",component:Product},{name:"시간의 풍경",en:"LIGHT / LAYERS",text:"같은 자리에서 마주하는, 하루의 다른 표정.",component:Landscape},{name:"접힌 포스터",en:"TYPE / SPACE",text:"접힌 종이가 펼쳐지면, 글자가 공간이 됩니다.",component:Poster},{name:"음반 플레이어",en:"SOUND / OBJECT",text:"듣기 전부터 시작되는, 음반을 고르는 즐거움.",component:Record}];
export default function ScenesGallery(){
 const [selected,setSelected]=useState(0); const [reduce,setReduce]=useState(false);
 const Scene=scenes[selected].component;
 return <main className="scenes-page"><header className="scenes-header"><Link href="/motion">← 모션 노트 갤러리</Link><span>EXPERIMENTS IN MOTION / VOL. 02</span><span>GSAP</span></header><GalleryNav/><div className="scenes-intro"><span className="scene-kicker">움직임을 경험하는 네 가지 방식</span><h1>한 장면 더 깊이<span>.</span></h1><p>스크롤하고, 펼치고, 선택하세요.<br/>작은 효과를 넘어 하나의 경험을 만드는 인터랙션.</p></div><nav className="scene-navigation" aria-label="장면 선택">{scenes.map((scene,i)=><button key={scene.name} aria-pressed={selected===i} onClick={()=>setSelected(i)}><span>0{i+1}</span><strong>{scene.name}</strong><small>{scene.en}</small></button>)}</nav><div className="scene-titlebar"><div><span>0{selected+1} / {scenes[selected].en}</span><h2>{scenes[selected].text}</h2></div><label><input type="checkbox" checked={reduce} onChange={e=>setReduce(e.target.checked)}/> 동작 줄이기</label></div><DemoViewport activeKey={selected}><ReduceMotionContext.Provider value={reduce}><Scene key={selected}/></ReduceMotionContext.Provider></DemoViewport><footer className="scenes-footer"><p>모든 장면은 Tab으로 이동하고 버튼·슬라이더로 조작할 수 있습니다. 시스템의 동작 줄이기 설정도 반영합니다.</p><Link href="/motion">라이브러리 비교와 기본 예시로 돌아가기 ↗</Link><p>실제 GSAP + ScrollTrigger 사용 · 음원 및 외부 이미지 없이 구성</p></footer></main>;
}

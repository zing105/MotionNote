"use client";
import GalleryNav from "../gallery-nav";
import DemoViewport from "../demo-viewport";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { ReduceMotionContext } from "../labs/use-reduced";
const loading=()=> <p className="scene-loading" role="status">활자 공간을 준비하고 있어요…</p>;
const Tunnel=dynamic(()=>import("./tunnel"),{ssr:false,loading});
const Prism=dynamic(()=>import("./prism"),{ssr:false,loading});
const Gather=dynamic(()=>import("./gather"),{ssr:false,loading});
const Cylinder=dynamic(()=>import("./cylinder"),{ssr:false,loading});
const Jamo=dynamic(()=>import("./jamo"),{ssr:false,loading});
const entries=[{title:"활자 터널",en:"DEPTH / GSAP",component:Tunnel},{title:"단어 프리즘",en:"FACES / GSAP",component:Prism},{title:"모이는 문장",en:"ASSEMBLE / ANIME.JS",component:Gather},{title:"활자 원통",en:"ROTATION / ANIME.JS",component:Cylinder},{title:"입체 한글 조립",en:"SOLID JAMO / ANIME.JS",component:Jamo}];
export default function TypeGallery({initialSelected=0}:{initialSelected?:number}){const [selected,setSelected]=useState(initialSelected);const [reduce,setReduce]=useState(false);const Scene=entries[selected].component;
return <main className="scenes-page type-gallery"><header className="scenes-header"><Link href="/motion">← 모션 노트 갤러리</Link><span>SPATIAL TYPOGRAPHY / VOL. 03</span><Link href="/scenes">장면 갤러리 ↗</Link></header><GalleryNav/><div className="scenes-intro"><span className="scene-kicker">읽는 것에서, 들어가는 것으로</span><h1>활자가 공간이 될 때<span>.</span></h1><p>깊이를 통과하고, 면을 돌리고, 한 글자의 구조까지 조립하는 다섯 가지 실험.<br/>정면에 멈추는 순간까지 설계한 한글 3D 타이포그래피.</p></div><nav className="scene-navigation" aria-label="3D 활자 장면 선택">{entries.map((entry,i)=><button key={entry.title} aria-pressed={selected===i} onClick={()=>setSelected(i)}><span>0{i+1}</span><strong>{entry.title}</strong><small>{entry.en}</small></button>)}</nav><div className="scene-titlebar"><div><span>0{selected+1} / {entries[selected].en}</span><h2>{entries[selected].title} — 실제 CSS perspective와 3D transform</h2></div><label><input type="checkbox" checked={reduce} onChange={e=>setReduce(e.target.checked)}/> 동작 줄이기</label></div><DemoViewport activeKey={selected}><ReduceMotionContext.Provider value={reduce}><Scene key={selected}/></ReduceMotionContext.Provider></DemoViewport><footer className="scenes-footer"><p>버튼은 Enter·Space, 슬라이더는 좌우 방향키·Home·End로 조작하세요. 터치 스크롤과 버튼 선택을 지원합니다.</p><Link href="/motion">라이브러리 비교로 돌아가기 ↗</Link><p>시스템 동작 줄이기 설정 자동 반영 · 선택 장면만 지연 로딩 · 자동 반복 없음</p></footer></main>;}

"use client";
import {useEffect,useRef,useState} from "react";
import "./utility-lab.css";
export default function UtilityLab(){
 const [visible,setVisible]=useState(false),[open,setOpen]=useState(false),[selected,setSelected]=useState<string[]>([]);
 const all=useRef<HTMLInputElement>(null),trigger=useRef<HTMLButtonElement>(null),close=useRef<HTMLButtonElement>(null),wrap=useRef<HTMLDivElement>(null);
 const items=["공연 소개","입장 안내","오시는 길"];
 useEffect(()=>{if(all.current)all.current.indeterminate=selected.length>0&&selected.length<3;},[selected]);
 useEffect(()=>{if(!open)return;close.current?.focus();const dismiss=(e:PointerEvent)=>{if(!wrap.current?.contains(e.target as Node))setOpen(false);};document.addEventListener("pointerdown",dismiss);return()=>document.removeEventListener("pointerdown",dismiss);},[open]);
 function hide(){setOpen(false);trigger.current?.focus();}
 return <section className="utility-lab" id="utility-lab"><h2>작업을 돕는 작은 도구</h2><p>12월 17일 · 확인하고, 이해하고, 함께 선택하기</p><div className="utility-grid">
 <article><h3>임시 비밀번호 확인</h3><p>예시 비밀번호를 잠깐 확인할 때 사용합니다.</p><label htmlFor="sample-password">예시 전용 비밀번호</label><input id="sample-password" readOnly type={visible?"text":"password"} value="Stage-Demo-2026"/><button aria-pressed={visible} aria-controls="sample-password" onClick={()=>setVisible(v=>!v)}>{visible?"비밀번호 숨기기":"비밀번호 표시"}</button><p role="status">{visible?"예시 비밀번호가 표시됩니다.":"예시 비밀번호가 가려져 있습니다."}</p></article>
 <article><h3>맥락 도움말</h3><p>화면을 떠나지 않고 배포 범위를 확인합니다.</p><div className="utility-help-anchor" ref={wrap} onKeyDown={e=>{if(e.key==="Escape"&&open){e.stopPropagation();hide();}}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);}}><button ref={trigger} aria-expanded={open} aria-controls="publish-help" onClick={()=>setOpen(v=>!v)}>공개 범위 알아보기</button>{open&&<div id="publish-help" role="region" aria-label="공개 범위 도움말" className="utility-help"><strong>링크를 가진 사람만 열람</strong><p>검색 목록에 표시되지 않습니다. 이 예시는 실제 공유 설정을 변경하지 않습니다.</p><button ref={close} onClick={hide}>도움말 닫기</button></div>}</div></article>
 <article><h3>안내문 일괄 선택</h3><p>체크박스의 가로선은 일부 선택을 뜻합니다.</p><label><input ref={all} type="checkbox" checked={selected.length===3} onChange={()=>setSelected(selected.length===3?[]:items)}/> 전체 선택</label>{items.map(item=><label key={item}><input type="checkbox" checked={selected.includes(item)} onChange={()=>setSelected(prev=>prev.includes(item)?prev.filter(x=>x!==item):[...prev,item])}/>{item}</label>)}<p role="status">3개 중 {selected.length}개 선택 · {selected.length===0?"선택 없음":selected.join(", ")}</p></article>
 </div><p><a href="https://uiverse.io/buttons?orderBy=favorites">Uiverse 버튼 사례</a> · <a href="https://www.radix-ui.com/primitives/docs/components/popover">Radix 팝오버 동작 참고</a></p></section>;
}

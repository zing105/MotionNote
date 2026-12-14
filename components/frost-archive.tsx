"use client";
import { useEffect,useRef,useState } from 'react';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';
import { frostLens } from '../lib/frost-lens';

export default function FrostArchive(){
  const canvas=useRef<HTMLCanvasElement>(null),renderer=useRef<ReturnType<typeof frostLens>>(null),frame=useRef(0),progress=useRef(0),amount=useRef(0),openButton=useRef<HTMLButtonElement>(null),closeButton=useRef<HTMLButtonElement>(null),target=useRef(false),focusPending=useRef(false);
  const [open,setOpen]=useState(false),[busy,setBusy]=useState(false),[content,setContent]=useState(0),[force,setForce]=useState(false),[failed,setFailed]=useState(false);const reduced=useReduced()||force;
  useEffect(()=>{if(!canvas.current)return;const engine=frostLens(canvas.current,()=>setFailed(true));renderer.current=engine;engine?.draw(progress.current);return()=>{cancelAnimationFrame(frame.current);engine?.dispose();renderer.current=null;};},[]);
  function change(next:boolean){cancelAnimationFrame(frame.current);target.current=next;focusPending.current=true;setOpen(next);if(reduced){progress.current=next?1:0;amount.current=progress.current;setContent(amount.current);renderer.current?.draw(progress.current);setBusy(false);return;}
    const start=performance.now(),from=progress.current,fromContent=amount.current;setBusy(true);
    function tick(now:number){const seconds=(now-start)/1000,t=Math.min(1,seconds/1.25),ease=next?t**4:1-(1-t)**3;progress.current=from+((next?1:0)-from)*ease;const ct=Math.max(0,Math.min(1,(seconds-(next ? .75 : 0))/(next?1.25:.6))),ce=next?Math.sin(ct*Math.PI/2):1-(1-ct)**3;amount.current=fromContent+((next?1:0)-fromContent)*ce;setContent(amount.current);renderer.current?.draw(progress.current);if(seconds<(next?2:1.25))frame.current=requestAnimationFrame(tick);else{setBusy(false);}}
    frame.current=requestAnimationFrame(tick);
  }
  useEffect(()=>{if(reduced){cancelAnimationFrame(frame.current);progress.current=target.current?1:0;amount.current=progress.current;setContent(amount.current);renderer.current?.draw(progress.current);setBusy(false);}},[reduced]);
  useEffect(()=>{if(!busy&&focusPending.current){focusPending.current=false;(open?closeButton:openButton).current?.focus({preventScroll:true});}},[busy,open]);
  return <main className="frost-page"><GalleryNav/><header className="frost-heading"><div><span>OPTICAL STUDY / FROZEN ARCHIVE</span><h1>얼음 너머,<br/>기억을 펼치다.</h1><p>얼음 기록을 선택하세요. 서리와 굴절을 지나 내용이 열립니다.</p></div><label><input type="checkbox" checked={force} onChange={e=>setForce(e.target.checked)}/> 동작 줄이기</label></header>
    <section className="frost-stage" aria-label="얼음 렌즈 기록" onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();change(false);}}}><canvas ref={canvas} aria-hidden="true"/>{failed&&<div className="frost-fallback">이 브라우저에서 광학 효과를 표시할 수 없습니다. 기록은 아래 버튼으로 열 수 있습니다.</div>}
      <div className="frost-top"><span>NORTH / MEMORY NO.01</span><span>OPTICAL ARCHIVE</span></div>
      <button ref={openButton} className="frost-open" disabled={open||busy} style={{opacity:open?0:1}} onClick={()=>change(true)} aria-label="얼음 기록 열기"><span>01</span><strong>고요가 머문 자리</strong><small>클릭 · 탭 · Enter로 열기 ↗</small></button>
      <article className="frost-detail" aria-hidden={content<.99} style={{opacity:content,transform:`translateY(${(1-content)*25}px)`,visibility:content>0?'visible':'hidden'}}><span>FIELD NOTE / 01</span><h2>고요가 머문 자리</h2><p>한 척의 나무배, 물 위에 비친 산의 능선.<br/>서두르던 시선이 잠시 멈추는 풍경을 기록했습니다.</p><p>얼음 속에 보관한 순간을 꺼내듯,<br/>흐릿한 표면을 지나면 이야기가 또렷해집니다.</p><dl><div><dt>컬렉션</dt><dd>느린 풍경</dd></div><div><dt>기록 방식</dt><dd>빛 · 물 · 기억</dd></div></dl></article>
      <button ref={closeButton} className="frost-close" hidden={!open&&!busy} onClick={()=>change(false)}>돌아가기 <small>Esc ↙</small></button><span className="frost-stage-foot">A MOMENT, PRESERVED IN LIGHT.</span>
    </section><div className="frost-controls"><button onClick={()=>change(!open)}>{open?'기록 닫기':'기록 열기'} ↗</button><p role="status">{busy?'서리와 굴절을 통과하는 중':open?'기록이 열렸습니다 · Esc로 복귀':'얼음 속 기록을 열어 보세요'}{reduced?' · 즉시 전환':''}</p></div><footer className="frost-footer"><span>2024 Site of the Year Igloo Inc의 얼음 물체→상세 광학 전환을 연구한 독립 구현</span><div><a href="https://www.awwwards.com/annual-awards/hall-of-fame/2024#winners" target="_blank" rel="noreferrer">연간 본상 ↗</a><a href="https://www.awwwards.com/sites/igloo-inc" target="_blank" rel="noreferrer">공식 평가 7.92 ↗</a><a href="https://www.igloo.inc/" target="_blank" rel="noreferrer">원본 ↗</a></div></footer></main>;
}

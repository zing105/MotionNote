"use client";
import { useEffect, useRef, useState } from "react";
import "../entry.css";
import "./paper-voices.css";
const notes = ["작은 기록은\n하루를 오래 남깁니다.", "잠깐 멈추면\n다음 문장이 보입니다."];
export default function PaperVoices() {
  const [p, setP] = useState(0), [reduced, setReduced] = useState(false);
  const value = useRef(0), frame = useRef(0), system = useRef(false);
  useEffect(() => { const media = matchMedia("(prefers-reduced-motion: reduce)"); const update = () => { system.current = media.matches; if(media.matches) seek(value.current >= .5 ? 1 : 0); }; update(); media.addEventListener("change", update); return () => { media.removeEventListener("change", update); cancelAnimationFrame(frame.current); }; }, []);
  function seek(n: number) { cancelAnimationFrame(frame.current); value.current = n; setP(n); }
  function go(to: number) { cancelAnimationFrame(frame.current); if(reduced || system.current) { seek(to); return; } const from=value.current, start=performance.now(); function tick(now:number) { const t=Math.min(1,(now-start)/900); const n=from+(to-from)*(1-Math.pow(1-t,3)); value.current=n; setP(n); if(t<1)frame.current=requestAnimationFrame(tick); } frame.current=requestAnimationFrame(tick); }
  return <main className="entry paper-voices" onKeyDown={e=>{if(e.target instanceof HTMLInputElement)return;if(e.key==='ArrowRight'){e.preventDefault();go(1);}if(e.key==='ArrowLeft'||e.key==='Escape'){e.preventDefault();go(0);}}}>
    <h1>종이 위의 두 목소리</h1><p>윤곽만 있던 종이에 다음 문장이 채워집니다. 다음과 이전을 눌러, 읽는 순간의 전환을 살펴보세요.</p>
    <div className="voices-stage" aria-label="두 문장의 전환" tabIndex={0}>
      <div className="voice-outline" aria-hidden="true"><span>두 번째 기록</span><p>{notes[1]}</p></div>
      <article className="voice-paper first" aria-hidden={p===1} style={{transform:`translateX(${-p*15}%)`,opacity:1-p}}><span>첫 번째 기록</span><h2>{notes[0]}</h2><p>산책에서 돌아온 사람의 메모</p></article>
      <article className="voice-paper second" aria-hidden={p<1} style={{clipPath:`inset(0 ${(1-p)*100}% 0 0)`,transform:`translateX(${(1-p)*15}%)`}}><span>두 번째 기록</span><h2>{notes[1]}</h2><p>책상 앞에 앉은 사람의 메모</p></article>
    </div>
    <div className="voices-controls"><button onClick={()=>go(0)}>이전 문장</button><button onClick={()=>go(1)}>다음 문장</button><button onClick={()=>seek(.5)}>중간 50% 보기</button><label><input type="checkbox" checked={reduced} onChange={e=>{setReduced(e.target.checked);if(e.target.checked)seek(p>=.5?1:0);}}/> 움직임 줄이기</label></div>
    <label className="voices-scrub">전환 위치 <output aria-live="off">{Math.round(p*100)}%</output><input aria-label="문장 전환 위치" type="range" min="0" max="100" value={Math.round(p*100)} onChange={e=>seek(Number(e.target.value)/100)}/></label>
    <p role="status">{p===0?"첫 번째 문장입니다.":p===1?"두 번째 문장입니다.":"두 문장 사이를 살펴보고 있습니다."}</p>
    <p>좌우 방향키로 이동하고 Esc로 첫 문장에 돌아갑니다. Loopsii 추천사의 종이 레이어와 글줄 전환을 참고한 자체 예시입니다.</p><a href="https://www.awwwards.com/sites/loopsii">Loopsii 공식 평가 보기</a>
  </main>;
}

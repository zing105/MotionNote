"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReduced } from "../../components/labs/use-reduced";
import "../entry.css";
import "./style.css";

const notes = [
  ["모으기", "작은 발견을 한곳에", "#e8c16f"],
  ["바라보기", "잠시 거리를 두고", "#b8c9bf"],
  ["연결하기", "다른 생각 사이에서", "#c7b4cf"],
  ["남기기", "다시 돌아올 자리", "#e0ab91"],
];
const flights = [[-112,-100,-18],[110,-95,16],[-126,92,12],[126,95,-13]];

export default function FloatingNotes() {
  const [lifted, setLifted] = useState(false);
  const [manual, setManual] = useState(false);
  const reduced = useReduced() || manual;
  const [progress, setProgress] = useState(0);
  const [point, setPoint] = useState({ x: 0, y: 0 });
  const current = useRef(0);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (reduced) { current.current = lifted ? 1 : 0; setProgress(current.current); return; }
    let frame = 0;
    const from = current.current, to = lifted ? 1 : 0, start = performance.now();
    const animate = (now: number) => {
      const t = Math.min((now - start) / (lifted ? 1100 : 1250), 1);
      const eased = t * t * (3 - 2 * t);
      current.current = from + (to - from) * eased;
      setProgress(current.current);
      if (t < 1) frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [lifted, reduced]);
  const recall = () => { setLifted(false); setPoint({x:0,y:0}); };
  return <main className="entry floating-notes" data-reduced={reduced} onKeyDown={e=>{if(e.key==="Escape"){recall();trigger.current?.focus();}}}>
    <h1>떠올랐다 제자리로</h1>
    <p>정리된 생각에 잠깐의 여백을 주세요. 네 장의 기록이 서로 다른 궤적으로 떠오르고, 다시 각자의 자리로 돌아옵니다.</p>
    <div className="floating-toolbar"><button ref={trigger} id="float-trigger" aria-pressed={lifted} aria-controls="floating-stage" onClick={() => { if(lifted) recall(); else setLifted(true); }}>{lifted ? "기록 제자리로" : "기록 띄우기"}<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7"><path d={lifted?"M5 8v10h14V8M8 11l4 4 4-4M12 3v12":"M5 16v4h14v-4M8 8l4-4 4 4M12 4v12"}/></svg></button><label><input type="checkbox" checked={manual} onChange={e=>setManual(e.target.checked)}/> 동작 줄이기</label></div>
    <section id="floating-stage" className="floating-stage" aria-label="네 장의 기록" data-progress={progress.toFixed(4)} data-lifted={lifted} onPointerMove={e=>{if(!lifted||reduced||e.pointerType!=="mouse")return; const r=e.currentTarget.getBoundingClientRect();setPoint({x:(e.clientX-r.left-r.width/2)*.065,y:(e.clientY-r.top-r.height/2)*.065});}} onPointerLeave={()=>setPoint({x:0,y:0})} onKeyDown={e=>{if(e.key==="Escape"){recall();trigger.current?.focus();}}}>
      <div className="floating-center" aria-hidden="true" style={{opacity:1-progress*.8}}><span>생각을 놓아두는 곳</span><div /></div>
      {notes.map(([title,description,color],i)=>{
        const homeX=(i-1.5)*61, homeY=110;
        const p=reduced?0:progress;
        const x=homeX+(flights[i][0]-homeX)*p+point.x*p;
        const y=homeY+(flights[i][1]-homeY)*p+point.y*p;
        return <article key={title} className="floating-card" data-card={i} style={{"--paper":color,transform:`translate(calc(-50% + ${x}px * var(--float-scale, 1)), calc(-50% + ${y}px)) rotate(${flights[i][2]*p}deg) rotateY(${Math.sin(p*Math.PI)*18*(i%2?1:-1)}deg)`,zIndex:10+i} as CSSProperties}><span className="floating-hole"/><span className="floating-number">0{i+1}</span><h2>{title}</h2><p>{description}</p><div className={`floating-mark mark-${i}`} aria-hidden="true"/></article>;
      })}
      <div className="floating-baseline" aria-hidden="true"><span>발견</span><span>기록</span><span>연결</span></div>
    </section>
    <div className="floating-caption"><p role="status">{lifted?"기록을 띄웠습니다. 포인터를 움직이거나 버튼을 다시 눌러 돌아오세요.":"네 장의 기록이 제자리에 있습니다."}{reduced?" 동작 감소: 이동 없이 상태만 바뀝니다.":""}</p><span aria-hidden="true">{Math.round(progress*100)}%</span></div>
    <p>Tab으로 버튼 이동 · Enter 또는 Space로 왕복 · Esc로 복귀. 이동 중에도 방향을 바꿀 수 있습니다.</p>
    <footer><a href="https://datdo.info/">Đạt Đỗ 원본</a><a href="https://gsap.com/showcase/?tags=UI+Interactions">GSAP UI Interactions</a><p>원본의 카드 떠오름과 제자리 회수를 참고한 독립 작품입니다. 인물·사진·천 시뮬레이션을 복제하지 않고 자체 기록 카드와 유한한 이동으로 구성했습니다.</p></footer>
  </main>;
}

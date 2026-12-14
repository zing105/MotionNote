"use client";
import { useState, type CSSProperties } from 'react';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';

export default function PreferenceStudio(){
  const [choice,setChoice]=useState<0|1|null>(null);
  const [confirmed,setConfirmed]=useState(false);
  const [quiet,setQuiet]=useState(false);
  const reduced=useReduced()||quiet;
  const select=(n:0|1)=>{setChoice(n);setConfirmed(false);};
  const reset=()=>{setChoice(null);setConfirmed(false);};
  return <main className="preference-page" data-choice={choice??"none"} data-reduced={reduced} onKeyDown={e=>{if(e.key==='Escape') reset();}}>
    <GalleryNav/>
    <div className="preference-wrap">
      <header className="preference-heading"><div><h1>두 가지 온도.</h1><p>같은 공연, 다른 첫인상. 당신이 고르고 싶은 포스터는?</p></div><label className="preference-quiet"><input type="checkbox" checked={quiet} onChange={e=>setQuiet(e.target.checked)}/>동작 줄이기</label></header>
      <section className="preference-comparison" aria-label="공연 포스터 A/B 비교" data-choice={choice??'none'} data-confirmed={confirmed}>
        {([0,1] as const).map(n=><button key={n} className={`temperature-poster poster-${n}`} aria-pressed={choice===n} aria-label={`${n===0?'A 낮의 여백':'B 밤의 잔향'} 선택`} onClick={()=>select(n)} style={{'--n':n} as CSSProperties}>
          <span className="poster-caption"><b>{n===0?'A':'B'}</b><span>{n===0?'낮의 여백':'밤의 잔향'}</span><span>{choice===n?(confirmed?'확정':'선택 중'):'미리보기'}</span></span>
          <span className="poster-art" aria-hidden="true"><span className="poster-orbit orbit-one"/><span className="poster-orbit orbit-two"/><span className="poster-disc"/><span className="poster-horizon"/></span>
          <span className="poster-type">STILL<br/><i>LISTENING.</i></span><span className="poster-bottom">조용히 듣는 시간<span>JUNE 21 · 18:00</span></span>
        </button>)}
      </section>
      <section className="preference-decision" aria-label="선호 확정"><div aria-live="polite"><h2>{choice===null?'두 안을 천천히 비교해 보세요.':confirmed?`${choice===0?'A · 낮의 여백':'B · 밤의 잔향'}을 골랐어요.`:`${choice===0?'A · 낮의 여백':'B · 밤의 잔향'}이 마음에 드나요?`}</h2><p>{choice===null?'포스터를 누르면 선택한 안이 앞으로 나오고 분위기가 바뀝니다.':confirmed?'선택은 이 화면에만 머물러요. 언제든 다시 비교할 수 있습니다.':'다른 포스터를 눌러 바꿀 수 있어요. 확정 전에는 미리보기입니다.'}</p></div><div className="preference-actions"><button onClick={reset}>다시 비교</button><button className="preference-confirm" disabled={choice===null} onClick={()=>setConfirmed(v=>!v)}>{confirmed?'선택 변경':'이 안으로 확정'}</button></div></section>
      <footer className="preference-source"><p>Prägen Hätlen의 주야 전환에서 착안한 독립 A/B 선호 데모. 공연 정보는 예시입니다.</p><a href="https://www.awwwards.com/sites/pragen-hatlen" target="_blank" rel="noreferrer">2026 공식 평가 · 7.30 / 모션 7.60</a><a href="https://www.pragenhatlen.com/" target="_blank" rel="noreferrer">원본 보기</a><span>Tab · Enter로 선택 / Esc로 처음부터</span></footer>
    </div>
  </main>;
}

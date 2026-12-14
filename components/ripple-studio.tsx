"use client";
import { useEffect, useRef, useState } from 'react';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';
import { rippleAngle } from '../lib/ripple-motion';

const specimens = [
  { word: '가', back: 'A', title: '획의 시작', note: '선 하나에서 시작하는 모양', color: 'clay' },
  { word: '나', back: 'B', title: '여백의 리듬', note: '비워 둔 자리에도 박자가 있다', color: 'cream' },
  { word: '다', back: 'C', title: '곡선의 온도', note: '둥글게 이어지는 다음 문장', color: 'sage' },
  { word: '라', back: 'D', title: '다시, 처음', note: '마지막 움직임이 처음을 만난다', color: 'ink' },
];

export default function RippleStudio() {
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const reduced = useReduced() || quiet;
  const current = useRef(0);
  const slider = useRef<HTMLInputElement>(null);
  function seek(value: number) {
    current.current = value;
    setTime(value);
  }
  useEffect(() => {
    if (!playing || reduced) return;
    let frame = 0;
    let previous: number | null = null;
    const tick = (now: number) => {
      const delta = previous === null ? 0 : (now - previous) / 1000;
      previous = now;
      const next = Math.min(10, current.current + delta);
      current.current = next;
      setTime(next);
      if (next === 10) setPlaying(false);
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, reduced]);
  useEffect(() => { if (reduced) setPlaying(false); }, [reduced]);
  function reset() { setPlaying(false); seek(0); }
  return <main className="ripple-page" data-quiet={reduced} onKeyDown={event => {
    if (event.key === 'Escape') { reset(); slider.current?.focus({ preventScroll: true }); }
  }}>
    <GalleryNav />
    <header className="ripple-heading"><h1>모션 조판실</h1><p>네 장의 활자, 한 번의 물결.<br />시간을 밀고 당기며 회전의 간격을 살펴보세요.</p></header>
    <div className="ripple-workspace">
      <section className="ripple-stage" aria-label="활자 견본 네 장의 회전 미리보기">
        {specimens.map((item, index) => {
          const angle = rippleAngle(time, index);
          const back = angle > 90 && angle < 270;
          return <div key={item.word} className={`ripple-cell ripple-${item.color}`}>
            <div className="ripple-sheet" data-angle={angle.toFixed(2)} style={{ transform: reduced ? 'none' : `rotateY(${angle}deg)` }} aria-hidden="true">
              <div className="ripple-face ripple-front" style={reduced ? { visibility: back ? 'hidden' : 'visible' } : undefined}>
                <span className="ripple-glyph">{item.word}</span><span>{item.title}</span><small>한글 활자 견본</small>
              </div>
              <div className="ripple-face ripple-back" style={reduced ? { transform: 'none', visibility: back ? 'visible' : 'hidden' } : undefined}>
                <span className="ripple-glyph">{item.back}</span><span>{item.note}</span><small>반대 면의 표정</small>
              </div>
            </div>
            <span className="ripple-sr">{item.word}: {item.title}. {item.note}</span>
          </div>;
        })}
      </section>
      <aside className="ripple-notes"><h2>움직임을 읽는 법</h2><p>첫 장부터 반 박자씩.<br />앞면이 사라진 자리에<br />다른 글자가 나타납니다.</p><dl><div><dt>한 바퀴</dt><dd>10초</dd></div><div><dt>장 사이 간격</dt><dd>0.5초</dd></div><div><dt>회전축</dt><dd>세로</dd></div></dl><p className="ripple-help">시간 막대를 왼쪽으로 당기면 같은 경로를 거꾸로 돌아갑니다.</p></aside>
    </div>
    <section className="ripple-transport" aria-label="미리보기 시간 조절">
      <div className="ripple-toolbar"><div><button type="button" disabled={reduced} aria-pressed={playing} onClick={() => {
        if (time >= 10) seek(0);
        setPlaying(value => !value);
      }}>{playing ? '일시정지' : '재생'}</button><button type="button" onClick={reset}>처음으로</button></div><output htmlFor="ripple-time" aria-live="off">{time.toFixed(2)} <span>/ 10.00초</span></output></div>
      <label htmlFor="ripple-time">시간 위치</label>
      <input ref={slider} id="ripple-time" type="range" min="0" max="10" step="0.01" value={time} aria-valuetext={`${time.toFixed(2)}초, 전체 10초`} onChange={event => { setPlaying(false); seek(Number(event.target.value)); }} />
      <div className="ripple-ruler" aria-hidden="true"><span>0초</span><span>2.5</span><span>5</span><span>7.5</span><span>10초</span></div>
      <div className="ripple-options"><p>드래그 · 방향키로 미세 조절 · Home / End · Esc로 처음</p><label><input type="checkbox" checked={quiet} onChange={event => setQuiet(event.target.checked)} /> 동작 줄이기</label></div>
      {reduced && <p role="status" className="ripple-reduced">자동 재생과 입체 회전을 끕니다. 시간 막대로 앞·뒷면을 즉시 비교할 수 있어요.</p>}
    </section>
    <footer className="ripple-credit">예시 활자 견본 · <a href="https://www.awwwards.com/sites/premotio" target="_blank" rel="noreferrer">Premotio</a> 공개 편집기의 Ripple 시간 조절에서 착안했습니다. 원본의 12회전을 한 바퀴로 줄인 독립 실험입니다.</footer>
  </main>;
}

"use client";
import { useEffect, useRef, useState } from 'react';
import GalleryNav from '../../components/gallery-nav';
import { useReduced } from '../../components/labs/use-reduced';
import './route.css';

const courses = [
  { name: '낯선 도시의 밤', time: '18:00 — 22:10', description: '도시를 걷는 두 편의 영화. 상영 사이에는 느긋한 저녁.', color: '#e3a080' },
  { name: '작은 세계의 발견', time: '13:00 — 16:30', description: '일상의 틈을 들여다보는 단편과 다큐멘터리.', color: '#bccb9c' },
  { name: '경계 너머의 장면', time: '15:30 — 20:00', description: '새로운 형식의 영화 두 편과 관객과의 대화.', color: '#a9bbd2' },
];

export default function FestivalRoute() {
  const [phase, setPhase] = useState<'intro' | 'opening' | 'ready'>('intro');
  const [selected, setSelected] = useState<number | null>(null);
  const [still, setStill] = useState(false);
  const reduced = useReduced() || still;
  const start = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const returnFocus = useRef(false);
  useEffect(() => {
    if (phase !== 'opening') return;
    const timer = window.setTimeout(() => setPhase('ready'), reduced ? 0 : 1000);
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);
  useEffect(() => { if (phase === 'ready') heading.current?.focus({ preventScroll: true }); }, [phase]);
  useEffect(() => { if (phase === 'intro' && returnFocus.current) { start.current?.focus({ preventScroll: true }); returnFocus.current = false; } }, [phase]);
  function reset() {
    returnFocus.current = true;
    setPhase('intro');
    setSelected(null);
    if (phase === 'intro') start.current?.focus({ preventScroll: true });
  }
  return <main className="festival" data-phase={phase} data-still={reduced}>
    <GalleryNav />
    <header className="festival-bar"><span>FRAME / 작은 영화제</span><label><input type="checkbox" checked={still} onChange={e => setStill(e.target.checked)} /> 움직임 줄이기</label><button onClick={reset}>처음으로</button></header>
    <section className="festival-stage" aria-label="관람 코스 선택">
      <div className="festival-intro" aria-hidden={phase !== 'intro'} inert={phase !== 'intro'}><p>하루를 영화로 채우는 세 가지 방법</p><h1>오늘의<br /><em>장면을 고르다.</em></h1><p>취향에 맞는 관람 코스 하나로 시작하세요.</p></div>
      <button className="festival-start" ref={start} disabled={phase !== 'intro'} onClick={() => setPhase('opening')}>{phase === 'intro' ? '관람 코스 펼치기 ↗' : phase === 'opening' ? '장면을 여는 중…' : '코스가 펼쳐졌어요'}</button>
      {phase !== 'intro' && <div className="festival-options" aria-busy={phase === 'opening'}><h2 ref={heading} tabIndex={-1}>어떤 하루를 만나고 싶나요?</h2><div className="festival-grid">{courses.map((course, index) => <button key={course.name} className="festival-card" style={{ '--card-color': course.color, '--order': index } as React.CSSProperties} disabled={phase !== 'ready'} aria-pressed={selected === index} onClick={() => setSelected(index)}><span>0{index + 1} / COURSE</span><div className="festival-art" aria-hidden="true"><i /><i /><i /></div><h3>{course.name}</h3><p>{course.description}</p><small>{course.time}</small><strong>{selected === index ? '선택한 코스 ✓' : '이 코스 선택 ↗'}</strong></button>)}</div></div>}
    </section>
    <p className="festival-status" role="status">{selected === null ? '연습용 영화제 · 코스를 선택하면 이 화면에 표시됩니다.' : `${courses[selected].name} 코스를 선택했습니다.`}</p>
    <footer>Continuance의 시작 → 선택지 등장 → 초기화 흐름에서 착안한 독립 실험. <a href="https://www.awwwards.com/sites/continuance">공식 소개 ↗</a></footer>
  </main>;
}

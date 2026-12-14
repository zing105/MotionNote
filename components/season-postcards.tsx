"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';

const cards = [
  { title: '물가의 첫 문장', place: '01 / LAKE', image: '/remix/coast.jpg', text: '멀리 가는 대신, 물결 소리를 조금 더 오래 들었다.' },
  { title: '길 위의 오후', place: '02 / ROAD', image: '/remix/dunes.jpg', text: '굽이진 길을 따라, 오늘의 풍경이 이어졌다.' },
  { title: '초록이 깊어질 때', place: '03 / GARDEN', image: '/time-station/garden.jpg', text: '작은 잎 하나에도 계절은 제 속도로 도착한다.' },
  { title: '머무르는 풍경', place: '04 / FIELD', image: '/remix/field.jpg', text: '서두르지 않아도 좋은 날. 눈앞의 빛을 한 장 남긴다.' },
  { title: '책 사이의 여행', place: '05 / LIBRARY', image: '/time-station/library.jpg', text: '다음 행선지는 아직 펼치지 않은 페이지에 있다.' },
  { title: '다시 떠나는 마음', place: '06 / STATION', image: '/time-station/station.jpg', text: '익숙한 풍경도 떠나는 날에는 조금 다르게 보인다.' },
  { title: '함께 만드는 내일', place: '07 / WORKSHOP', image: '/time-station/work.jpg', text: '손을 움직여, 다음 계절이 머물 자리를 만든다.' },
];
const xPositions = [-30, -22, -11, 0, 11, 22, 30];
const yPositions = [7.3, 4, 1.3, 0, 1.3, 4, 7.3];
const scales = [.7756, .8498, .9346, 1, .9346, .8498, .7756];

export default function SeasonPostcards() {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [width, setWidth] = useState(1000);
  const [force, setForce] = useState(false);
  const reduced = useReduced() || force;
  const [folded, setFolded] = useState(false);
  const current = cards[active ?? 3];

  useEffect(() => {
    if (!stage.current) return;
    const resize = new ResizeObserver(entries => setWidth(entries[0].contentRect.width));
    resize.observe(stage.current);
    return () => { resize.disconnect(); if (leaveTimer.current) clearTimeout(leaveTimer.current); };
  }, []);

  useEffect(() => {
    const unit = width < 600 ? width / 115 : Math.min(12, width / 90);
    const context = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>('.sp-card');
      elements.forEach((element, index) => {
        const distance = active === null ? 0 : Math.abs(index - active);
        const offset = active === null || index === active ? 0 : Math.sign(index - active) * 8 * (1 - Math.abs(index - 3) / 3) * (1 + .2 * Math.max(0, 3 - distance));
        const selected = active === index;
        gsap.to(element, {
          x: folded ? 0 : (xPositions[index] + offset) * unit,
          y: folded ? 40 : (yPositions[index] - (selected ? 2.5 : 0)) * unit,
          rotation: folded ? 0 : (index - 3) * 7 + (active === null || selected ? 0 : Math.sign(index - active) * 3 / (distance + 1)),
          scale: folded ? 1 : scales[index] * (selected ? 1.08 : 1),
          duration: reduced ? 0 : .5,
          delay: reduced ? 0 : distance * .02,
          ease: 'elastic.out(1, 0.75)', overwrite: true,
        });
      });
    }, root);
    // Kill at the current position so quick direction changes stay continuous.
    return () => { gsap.killTweensOf(root.current?.querySelectorAll('.sp-card') ?? []); context.kill(false); };
  }, [active, width, reduced, folded]);

  function choose(index: number | null) {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setFolded(false);
    setActive(index);
  }
  function leave() {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    leaveTimer.current = setTimeout(() => setActive(null), 50);
  }

  return <main className="sp-page" ref={root} data-reduced={reduced}>
    <GalleryNav />
    <header className="sp-header"><div><h1>계절을 펼쳐 놓고.</h1><p>마음이 머무는 풍경을 한 장 골라보세요.</p></div><label><input type="checkbox" checked={force} onChange={e => setForce(e.target.checked)} /> 동작 줄이기</label></header>
    <section className="sp-exhibit" aria-label="계절 엽서 일곱 장">
      <div className="sp-stage" ref={stage} onPointerLeave={leave}>
        {cards.map((card, index) => <button type="button" className="sp-card" key={card.title} data-index={index} aria-label={`${index + 1}번 ${card.title}`} aria-pressed={active === index} style={{zIndex: index === 3 ? 10 : 4 - Math.abs(index - 3)}}
          onPointerEnter={event => { if (event.pointerType === 'mouse') choose(index); }}
          onFocus={() => choose(index)} onBlur={event => { if (!stage.current?.contains(event.relatedTarget as Node)) leave(); }}
          onClick={() => choose(index)} onKeyDown={event => {
            if (event.key === 'Escape') { event.preventDefault(); choose(null); }
            if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
              event.preventDefault();
              const next = event.key === 'Home' ? 0 : event.key === 'End' ? 6 : (index + (event.key === 'ArrowRight' ? 1 : 6)) % 7;
              stage.current?.querySelector<HTMLButtonElement>(`[data-index="${next}"]`)?.focus();
            }
          }}><img src={card.image} alt="" draggable={false}/><span className="sp-card-caption"><small>{card.place}</small><strong>{card.title}</strong></span></button>)}
      </div>
      <div className="sp-caption" aria-live="polite"><span>{current.place}</span><h2>{current.title}</h2><p>{current.text}</p></div>
      <div className="sp-numbers" aria-label="엽서 선택">{cards.map((card, index) => <button key={card.title} aria-label={`${card.title} 선택`} aria-pressed={active === index} onClick={() => choose(index)}>{String(index + 1).padStart(2, '0')}</button>)}</div>
      <div className="sp-actions"><button onClick={() => choose(null)}>제자리로</button><button aria-pressed={folded} onClick={() => { if (leaveTimer.current) clearTimeout(leaveTimer.current); setActive(null); setFolded(!folded); }}>{folded ? '엽서 펼치기' : '엽서 모으기'}</button></div>
      <p className="sp-hint">마우스로 가리키거나 번호를 누르세요. 엽서 위에서 ← → · 처음 Home · 마지막 End · 복귀 Esc</p>
    </section>
    <footer className="sp-footer"><span>작은 여행의 기록 / 가상 엽서 컬렉션</span><p>Lando Norris의 소셜 카드 인터랙션에서 착안한 독립 데모. 사진·문구와 키보드·터치 조작은 이 데모에 맞게 구성했습니다.</p><a href="https://www.awwwards.com/sites/lando-norris" target="_blank" rel="noreferrer">공식 평가 ↗</a><a href="https://landonorris.com/" target="_blank" rel="noreferrer">원본 보기 ↗</a></footer>
  </main>;
}

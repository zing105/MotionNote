"use client";

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';

const records = [
  { year: '1972', title: '사람과 물건이 만나던 곳', label: '첫 운행', image: '/time-station/station.jpg', alt: '철로를 달리는 화물 열차', text: '작은 화물역이 문을 열었습니다. 플랫폼에는 물건이 쌓이고, 기다림 사이로 사람들의 인사가 오갔습니다. 이 공간의 첫 역할은 서로 다른 곳을 잇는 일이었습니다.', note: '남겨 둔 것', detail: '플랫폼의 길이, 오래된 역 이름' },
  { year: '1998', title: '잠시, 비어 있는 시간', label: '운행 종료', image: '/remix/field.jpg', alt: '노을 아래 겹겹이 이어진 산 능선', text: '마지막 열차가 떠난 뒤 역은 조용해졌습니다. 선로 주변으로 풀이 자라고, 익숙한 통행이 사라진 자리에 동네의 작은 산책길이 생겼습니다.', note: '달라진 것', detail: '기차의 길에서 사람의 길로' },
  { year: '2014', title: '새로 짓기보다, 다시 쓰기', label: '공간 복원', image: '/time-station/work.jpg', alt: '구조물을 정비하는 작업자들', text: '비어 있던 공간을 함께 쓰자는 이야기가 모였습니다. 오래된 구조를 살피고 필요한 부분을 고치며, 머무를 수 있는 공간으로 천천히 바꾸기 시작했습니다.', note: '다시 정한 것', detail: '기억을 남기는 복원 원칙' },
  { year: '2019', title: '책이 도착하는 정거장', label: '도서관 개관', image: '/time-station/library.jpg', alt: '다양한 책이 가득한 목재 서가', text: '물건을 보관하던 자리에 책장이 들어섰습니다. 열차를 기다리던 긴 의자는 책을 읽는 자리가 되었습니다. 이동을 위한 역이 머무름을 위한 장소로 다시 문을 열었습니다.', note: '새로 채운 것', detail: '책과 대화, 누구에게나 열린 자리' },
  { year: '2026', title: '다음 계절을 함께 심다', label: '공유 정원', image: '/time-station/garden.jpg', alt: '흙과 작은 화분, 정원 도구', text: '플랫폼 옆 빈 땅에 작은 정원을 만듭니다. 씨앗을 나누고 계절을 기록하며 공간의 다음 이야기를 함께 씁니다. 이 정거장은 지금도 조금씩 달라지고 있습니다.', note: '이어 갈 것', detail: '동네가 함께 돌보는 일상' },
];
const bound = (value: number) => Math.max(0, Math.min(records.length - 1, value));

function Arrow({ back = false }: { back?: boolean }) {
  return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" style={back ? { transform: 'rotate(180deg)' } : undefined}><path d="M4 12h15M13 5l7 7-7 7" /></svg>;
}

export default function TimeStation() {
  const [selected, setSelected] = useState(0);
  const [shown, setShown] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [step, setStep] = useState(190);
  const [force, setForce] = useState(false);
  const reduced = useReduced() || force;
  const ruler = useRef<HTMLDivElement>(null);
  const pointer = useRef<{ id: number; start: number; delta: number; index: number } | null>(null);
  const suppressClick = useRef(false);
  const current = records[shown];

  useEffect(() => {
    const target = ruler.current;
    if (!target) return;
    const resize = new ResizeObserver(() => setStep(target.clientWidth < 600 ? 112 : 190));
    resize.observe(target);
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    // As in the reference, settle the ruler before changing the illustration.
    const timer = window.setTimeout(() => setShown(selected), reduced ? 0 : 180);
    return () => clearTimeout(timer);
  }, [selected, reduced]);

  function choose(index: number, focus = false) {
    const next = bound(index);
    setSelected(next);
    if (focus) ruler.current?.querySelectorAll<HTMLButtonElement>('.ts-date')[next]?.focus({ preventScroll: true });
  }

  function finishDrag(cancel = false) {
    const gesture = pointer.current;
    if (!gesture) return;
    suppressClick.current = Math.abs(gesture.delta) > 6;
    if (!cancel && suppressClick.current) choose(gesture.index - Math.round(gesture.delta / step));
    pointer.current = null;
    setDragging(false);
    setDragX(0);
  }

  return <main className="ts-page" data-reduced={reduced}>
    <GalleryNav />
    <header className="ts-heading">
      <div><h1>시간의 정거장</h1><p>지나가는 곳에서, 머무르는 곳으로.</p></div>
      <label className="ts-reduce"><input type="checkbox" checked={force} onChange={e => setForce(e.target.checked)} /> 동작 줄이기</label>
    </header>
    <section className="ts-exhibit" aria-label="가상 역의 변천 연표">
      <div className="ts-photo" aria-label={`${current.year}년 분위기 참고 사진`}>
        {records.map((record, index) => <img key={record.year} src={record.image} alt={index === shown ? record.alt : ''} aria-hidden={index !== shown} draggable={false} className={index === shown ? 'is-shown' : ''} />)}
        <div className="ts-photo-shade" />
        <div className="ts-photo-top"><span>한 장소의 다섯 장면</span><span>1972 — 2026</span></div>
        <div className="ts-photo-caption"><span className="ts-year">{current.year}</span><div><span>{current.label}</span><p>시간이 바꾼 쓰임,<br/>그 안에 남은 기억.</p></div></div>
        <span className="ts-photo-index">{String(shown + 1).padStart(2, '0')} / 05</span>
      </div>
      <div className="ts-navigation">
        <div className="ts-ruler-heading"><span>연도를 골라 이야기를 이어 보세요.</span><span>눈금 드래그 · 연도 선택</span></div>
        <div ref={ruler} className="ts-ruler" data-dragging={dragging} role="group" aria-label="연도 선택" style={{ '--step': `${step}px`, '--offset': `${-selected * step + dragX}px` } as CSSProperties}
          onPointerDown={e => {
            if (e.button !== 0) return;
            suppressClick.current = false;
            pointer.current = { id: e.pointerId, start: e.clientX, delta: 0, index: selected };
          }}
          onPointerMove={e => {
            const gesture = pointer.current;
            if (!gesture || gesture.id !== e.pointerId) return;
            gesture.delta = e.clientX - gesture.start;
            if (Math.abs(gesture.delta) <= 6 && !dragging) return;
            if (!e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            setDragX(Math.max(-(records.length - 1 - selected) * step, Math.min(selected * step, gesture.delta)));
          }}
          onPointerUp={e => { if (pointer.current?.id === e.pointerId) finishDrag(); }}
          onPointerCancel={() => finishDrag(true)}
          onLostPointerCapture={() => { if (pointer.current) finishDrag(true); }}
          onKeyDown={e => {
            const targets: Record<string, number> = { ArrowLeft: selected - 1, ArrowRight: selected + 1, Home: 0, End: records.length - 1 };
            if (e.key in targets) { e.preventDefault(); choose(targets[e.key], true); }
          }}>
          <span className="ts-needle" aria-hidden="true" />
          <div className="ts-ruler-track">{records.map((record, index) => <button key={record.year} type="button" className="ts-date" aria-pressed={selected === index} aria-controls="ts-story" aria-label={`${record.year}년 ${record.label}`} tabIndex={selected === index ? 0 : -1} onClick={e => { if (e.detail === 0 || !suppressClick.current) choose(index); suppressClick.current = false; }}>
            <span className="ts-ticks" aria-hidden="true">{Array.from({ length: 11 }, (_, i) => <i key={i} />)}</span><span>{record.year}</span>
          </button>)}</div>
        </div>
        <div className="ts-ruler-bottom"><span>이벤트 간 간격은 동일합니다.</span><span>← → 이동 · Home 처음 · End 마지막</span></div>
      </div>
      <div className="ts-story-layout" id="ts-story">
        <div className="ts-count"><span>{String(shown + 1).padStart(2, '0')}</span><small>다섯 개의 기록</small></div>
        <article aria-live="polite" aria-atomic="true"><h2>{current.title}</h2><p>{current.text}</p><dl><dt>{current.note}</dt><dd>{current.detail}</dd></dl></article>
        <div className="ts-arrows"><button type="button" disabled={selected === 0} onClick={() => choose(selected - 1)} aria-label="이전 기록"><Arrow back /></button><button type="button" disabled={selected === records.length - 1} onClick={() => choose(selected + 1)} aria-label="다음 기록"><Arrow /></button><span>{records[selected].year}</span></div>
      </div>
    </section>
    <footer className="ts-footer"><p>가상 공간의 변천 이야기입니다. 사진은 각 시기의 분위기를 위한 참고 이미지입니다.</p><div><span>11월 27일 모션 노트</span><a href="https://www.awwwards.com/sites/huxley-saga" target="_blank" rel="noreferrer">Huxley Saga · 공식 평가</a><a href="https://www.huxleysaga.com/story" target="_blank" rel="noreferrer">원본 연대기 체험</a></div></footer>
  </main>;
}

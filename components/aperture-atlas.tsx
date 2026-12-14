"use client";
import { useEffect, useRef, useState } from 'react';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';

const works = [
  { title: '느린 여름', file: 'slow-summer', note: '빛이 오래 머무는 오후' },
  { title: '밤의 지도', file: 'night-map', note: '길을 잃고 발견한 풍경' },
  { title: '우리의 정원', file: 'our-garden', note: '작은 계절을 모으는 일' },
  { title: '파도의 편지', file: 'wave-letters', note: '멀리서 도착한 안부' },
];
export default function ApertureAtlas() {
  const [index, setIndex] = useState(0);
  const [incoming, setIncoming] = useState<number | null>(null);
  const [quiet, setQuiet] = useState(false);
  const reduced = useReduced();
  const stage = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLSpanElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  const busy = useRef(false);
  const position = useRef({ x: 0, y: 0 });
  
  const next = (index + 1) % works.length;

  function change(direction: number) {
    if (busy.current) return;
    const target = (index + direction + works.length) % works.length;
    if (quiet || reduced) { setIndex(target); return; }
    busy.current = true;
    setIncoming(target);
  }
  useEffect(() => {
    if (incoming === null || !overlay.current || !stage.current) return;
    const bounds = stage.current.getBoundingClientRect();
    const preview = thumb.current?.getBoundingClientRect();
    const x = preview ? preview.left - bounds.left : bounds.width / 2;
    const y = preview ? preview.top - bounds.top : bounds.height / 2;
    const w = preview?.width ?? 100, h = preview?.height ?? 100;
    const finish = () => { setIndex(incoming); setIncoming(null); busy.current = false; };
    const motion = overlay.current.animate([
      { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` },
      { left: '0px', top: '0px', width: `${bounds.width}px`, height: `${bounds.height}px` },
    ], { duration: quiet || reduced ? 0 : 1000, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'both' });

    motion.onfinish = finish;
    return () => { motion.onfinish = null; motion.cancel(); };
  }, [incoming, quiet, reduced]);

  return <main className="aperture-page">
    <GalleryNav />
    <header className="aperture-heading"><div><p>FRAME STUDIES / 04</p><h1>다음 장면의 입구</h1></div><p>작은 미리보기가 한 장의 풍경이 됩니다.<br />화면을 누르거나 ← → 키로 넘겨보세요.</p></header>
    <button ref={stage} className="aperture-stage" aria-label="다음 전시 프리뷰" aria-disabled={incoming !== null}
      onClick={() => change(1)} onKeyDown={event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); change(event.key === 'ArrowLeft' ? -1 : 1); } }}
      onPointerMove={event => { if (event.pointerType !== 'mouse' || quiet || reduced || busy.current || !thumb.current) return; const rect = event.currentTarget.getBoundingClientRect(); position.current = { x: Math.max(16, Math.min(rect.width - 152, event.clientX - rect.left)), y: Math.max(16, Math.min(rect.height - 172, event.clientY - rect.top)) }; thumb.current.style.left = `${position.current.x}px`; thumb.current.style.top = `${position.current.y}px`; }}>
      <span className="aperture-art" style={{ backgroundImage: `url(/film-gallery/${works[index].file}.svg)` }} />
      {incoming !== null && <span ref={overlay} className="aperture-art aperture-incoming" style={{ backgroundImage: `url(/film-gallery/${works[incoming].file}.svg)` }} />}
      <span className="aperture-caption"><span>EXHIBITION PREVIEW</span><strong>{works[index].title}</strong><span>{works[index].note}</span></span>
      <span ref={thumb} className="aperture-thumb" style={{ opacity: incoming === null ? 1 : 0 }}><span style={{ backgroundImage: `url(/film-gallery/${works[next].file}.svg)` }} /><b>다음 · {works[next].title} ↗</b></span>
    </button>
    <footer className="aperture-controls"><p aria-live="polite">0{index + 1} / 04 — {works[index].title}</p><div><button onClick={() => change(-1)} disabled={incoming !== null}>← 이전</button><button onClick={() => change(1)} disabled={incoming !== null}>다음 →</button></div><label><input type="checkbox" checked={quiet} onChange={event => setQuiet(event.target.checked)} /> 동작 줄이기</label></footer>
    <p className="aperture-credit">전환 연구 · <a href="https://www.esrbespoke.au/" target="_blank" rel="noreferrer">ESR Bespoke</a>에서 영감. 그림은 기존 로컬 갤러리 자산을 재사용했습니다.</p>
  </main>;
}


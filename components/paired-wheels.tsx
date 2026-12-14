"use client";

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';
import { wheelIndex } from '../lib/paired-wheels';

const workshops = [
  { title: '한 권의 노트', medium: '종이 · 제본', time: '90', kit: '종이, 실, 바늘', result: '손바느질로 엮은 작은 노트', color: '#e4c77b', shape: 'book' },
  { title: '흙으로 빚은 잔', medium: '흙 · 손성형', time: '120', kit: '점토, 나무 도구, 앞치마', result: '손의 흔적을 담은 찻잔', color: '#cea48d', shape: 'cup' },
  { title: '빛을 담는 조각', medium: '유리 · 모자이크', time: '100', kit: '유리 조각, 접착제, 장갑', result: '창가에 걸어 두는 빛 모빌', color: '#a7c7be', shape: 'glass' },
  { title: '나무 한 스푼', medium: '목재 · 카빙', time: '150', kit: '나무 블랭크, 조각칼, 사포', result: '매일 사용하는 나무 숟가락', color: '#c8b594', shape: 'spoon' },
  { title: '한 장의 풍경', medium: '잉크 · 판화', time: '80', kit: '고무판, 조각도, 수성 잉크', result: '직접 새기고 찍은 풍경 엽서', color: '#b7bed5', shape: 'print' },
  { title: '실로 그린 선', medium: '섬유 · 자수', time: '110', kit: '수틀, 천, 자수실, 바늘', result: '옷과 가방에 더하는 작은 자수', color: '#c5cda2', shape: 'thread' },
];

function Material({ shape }: { shape: string }) {
  return <svg viewBox="0 0 180 130" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {shape === 'book' && <><path d="M48 23h82v88H48zM60 23v88M70 42h43M70 53h31"/><path d="M43 37h10m-10 16h10m-10 16h10m-10 16h10m-10 16h10"/></>}
    {shape === 'cup' && <><path d="M48 48h73v42q0 22-36 22T48 90zM121 55h11q24 0 17 22-4 12-28 12M62 32q-7-10 2-19m21 19q-7-10 2-19m21 19q-7-10 2-19"/></>}
    {shape === 'glass' && <><path d="m90 18 43 42-43 51-43-51zM90 18v93M47 60h86M68 39l43 47M112 39 69 86M90 18V5"/></>}
    {shape === 'spoon' && <><path d="M79 65C44 45 70 10 91 13c28 3 37 42 10 52l5 44q1 10-14 10t-13-10z"/><path d="M77 31q-10 20 12 24"/></>}
    {shape === 'print' && <><path d="M35 24h110v86H35zM47 98V36h86v62zM47 90l26-31 20 19 15-16 25 28"/><circle cx="110" cy="49" r="7"/></>}
    {shape === 'thread' && <><circle cx="90" cy="68" r="43"/><circle cx="90" cy="68" r="36"/><path d="M80 25V15h20v10M63 80l17-24 17 24 20-24M68 67l10 8m7-6 9-5m9 7 9 5"/></>}
  </svg>;
}

export default function PairedWheels() {
  const [position, setPosition] = useState(0);
  const [forceReduced, setForceReduced] = useState(false);
  const reduced = useReduced() || forceReduced;
  const selected = wheelIndex(position, workshops.length);
  const item = workshops[selected];
  const stage = useRef<HTMLDivElement>(null);
  const gesture = useRef<{ x: number; y: number; id: number } | null>(null);
  const wheelTime = useRef(0);
  const move = (direction: number) => setPosition(p => p + direction);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const onWheel = (event: WheelEvent) => {
      if (document.activeElement !== element || event.ctrlKey || Math.abs(event.deltaY) < 8) return;
      event.preventDefault();
      const now = performance.now();
      if (now - wheelTime.current < 420) return;
      wheelTime.current = now;
      setPosition(p => p + Math.sign(event.deltaY));
    };
    element.addEventListener('wheel', onWheel, { passive: false });
    return () => element.removeEventListener('wheel', onWheel);
  }, []);

  return <main className="pw-page" data-reduced={reduced}>
    <GalleryNav />
    <div className="pw-content">
      <header className="pw-header">
        <div><h1>손으로 보내는 오후</h1><p>하고 싶은 일과 필요한 준비를, 함께 골라 보세요.</p></div>
        <label className="pw-reduce"><input type="checkbox" checked={forceReduced} onChange={e => setForceReduced(e.target.checked)} /> 동작 줄이기</label>
      </header>
      <section className="pw-workbench" aria-label="공방 활동과 준비물 선택기">
        <div className="pw-labels"><span>하고 싶은 일</span><span>시간과 준비물</span></div>
        <div className="pw-stage" ref={stage} role="group" tabIndex={0} aria-label="공방 선택 휠" aria-describedby="pw-help" data-selected={selected}
          onKeyDown={e => {
            if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
            if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'].includes(e.key)) {
              e.preventDefault();
              if (e.key === 'Home') setPosition(p => p - wheelIndex(p, workshops.length));
              else if (e.key === 'End') setPosition(p => p + workshops.length - 1 - wheelIndex(p, workshops.length));
              else move(e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1);
            }
          }}
          onPointerDown={e => {
            if (e.button !== 0) return;
            gesture.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
            e.currentTarget.focus({ preventScroll: true });
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerUp={e => {
            const start = gesture.current;
            gesture.current = null;
            if (!start || start.id !== e.pointerId) return;
            const dx = e.clientX - start.x;
            if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(e.clientY - start.y)) move(dx < 0 ? 1 : -1);
          }}
          onPointerCancel={() => { gesture.current = null; }}>
          {[false, true].map(details => <div key={String(details)} className={`pw-wheel ${details ? 'pw-wheel--details' : ''}`} aria-hidden="true">
            <div className="pw-rotor" style={{ '--turn': `${position * 60 * (details ? -1 : 1)}deg` } as CSSProperties}>
              {workshops.map((record, index) => <div className={`pw-card ${index === selected ? 'is-selected' : ''}`} key={record.title} data-index={index}
                style={{ '--angle': `${index * 60 * (details ? 1 : -1)}deg`, '--stock': record.color } as CSSProperties}>
                {details ? <><span className="pw-card-caption">{record.medium}</span><div className="pw-time">{record.time}<span>분</span></div><div className="pw-kit"><span>준비할 것</span><strong>{record.kit}</strong></div></>
                  : <><span className="pw-card-caption">{String(index + 1).padStart(2, '0')} / 06</span><Material shape={record.shape}/><h2>{record.title}</h2><span className="pw-medium">{record.medium}</span></>}
              </div>)}
            </div>
          </div>)}
          <div className="pw-centerline" aria-hidden="true"><span/><span/></div>
        </div>
        <div className="pw-controls">
          <button onClick={() => move(-1)} aria-label="이전 공방"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5-7 7 7 7M7 12h14"/></svg><span>이전</span></button>
          <span className="pw-count">{String(selected + 1).padStart(2, '0')} <span>/ 06</span></span>
          <button onClick={() => move(1)} aria-label="다음 공방"><span>다음</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10 5 7 7-7 7M17 12H3"/></svg></button>
        </div>
        <p id="pw-help" className="pw-help">좌우로 밀기 · 선택 영역에서 방향키 또는 휠 · Home / End</p>
      </section>
      <section className="pw-selection" aria-label="선택한 공방" aria-live="polite" aria-atomic="true">
        <div><span>이 오후에 남을 것</span><h2>{item.result}</h2></div>
        <p><strong>{item.title} · {item.time}분</strong><span>{item.kit}</span></p>
      </section>
      <footer className="pw-footer"><p>여섯 가지 가상 공방을 둘러보는 인터랙션 데모입니다.</p><button onClick={() => setPosition(p => p - wheelIndex(p, workshops.length))}>처음으로</button></footer>
    </div>
  </main>;
}

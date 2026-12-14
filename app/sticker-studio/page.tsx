"use client";
import { useRef, useState } from "react";
import GalleryNav from "../../components/gallery-nav";
import "./style.css";

const pieces = [
  { name: "제목", text: "SLOW\nSUNDAY", x: 12, y: 12, angle: -5 },
  { name: "날짜", text: "12.06\n오후 두 시", x: 58, y: 18, angle: 7 },
  { name: "장소", text: "책과 커피\n작은 모임", x: 35, y: 57, angle: -3 },
];
export default function StickerStudio() {
  const [positions, setPositions] = useState(pieces.map(({ x, y }) => ({ x, y })));
  const [active, setActive] = useState<number | null>(null);
  const [status, setStatus] = useState("세 장의 종이를 옮겨 나만의 초대장을 만드세요.");
  const board = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; px: number; py: number; x: number; y: number } | null>(null);
  function move(id: number, x: number, y: number) {
    setPositions(prev => prev.map((p, i) => i === id ? { x: Math.max(0, Math.min(68, x)), y: Math.max(0, Math.min(72, y)) } : p));
  }
  return <main className="sticker-page">
    <GalleryNav />
    <header><h1>작은 포스터 조판실</h1><p>끌어서 놓고, 마음에 들 때까지 다시 옮겨보세요.</p></header>
    <div className="sticker-workspace">
      <div className="sticker-board" ref={board} aria-label="초대장 편집 영역">
        <span className="sticker-board-title">A SUNDAY WELL SPENT.</span>
        {pieces.map((piece, id) => <button key={piece.name} className={`sticker-piece piece-${id}`} data-dragging={active === id} aria-label={`${piece.name} 스티커, 방향키로 이동`} aria-describedby="sticker-help" style={{ left: `${positions[id].x}%`, top: `${positions[id].y}%`, rotate: `${piece.angle}deg` }}
          onPointerDown={e => { if (e.button !== 0) return; e.currentTarget.setPointerCapture(e.pointerId); drag.current = { id, px: e.clientX, py: e.clientY, ...positions[id] }; setActive(id); }}
          onPointerMove={e => { const d = drag.current; const rect = board.current?.getBoundingClientRect(); if (!d || d.id !== id || !rect) return; move(id, d.x + (e.clientX - d.px) / rect.width * 100, d.y + (e.clientY - d.py) / rect.height * 100); }}
          onPointerUp={() => { drag.current = null; setActive(null); setStatus(`${piece.name} 스티커를 놓았습니다.`); }}
          onPointerCancel={() => { drag.current = null; setActive(null); }}
          onLostPointerCapture={() => { drag.current = null; setActive(null); }}
          onKeyDown={e => { const delta: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }; if (!delta[e.key]) return; e.preventDefault(); const [x, y] = delta[e.key]; const step = e.shiftKey ? 5 : 1; move(id, positions[id].x + x * step, positions[id].y + y * step); setStatus(`${piece.name} 스티커를 이동했습니다.`); }}>
          <span>{piece.text}</span><small>{id === 0 ? "MAKE TIME FOR NOTHING" : id === 1 ? "SUNDAY CLUB" : "함께 느리게 보내는 시간"}</small>
        </button>)}
        <span className="sticker-board-footer">좋아하는 사람들에게 건네는 작은 초대</span>
      </div>
      <aside><h2>종이 세 장, 자유로운 배치.</h2><p id="sticker-help">마우스나 손가락으로 종이를 끌어 옮기세요. 키보드는 Tab으로 종이를 선택하고 방향키로 이동합니다. Shift를 누르면 더 크게 움직입니다.</p><button className="sticker-reset" onClick={() => { drag.current = null; setActive(null); setPositions(pieces.map(({ x, y }) => ({ x, y }))); setStatus("처음 배치로 돌아왔습니다."); }}>처음 배치로</button><p role="status" className="sticker-status">{status}</p><p className="sticker-source">움직임 참고: <a href="https://www.awwwards.com/sites/chande-bootcamp-2026" target="_blank" rel="noreferrer">Chande Bootcamp의 스티커 벽</a><br />이 화면은 독립적으로 만든 배치 실험입니다. 새로고침하면 처음 배치로 돌아갑니다.</p></aside>
    </div>
  </main>;
}

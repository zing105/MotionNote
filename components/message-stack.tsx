"use client";
import { useState } from 'react';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';

const notes = [
  ['수진', '10:24', '창가에 자리를 잡았어요. 천천히 와요.'],
  ['민호', '10:18', '필름 사진 인화했어요. 오늘 가져갈게요.'],
  ['서연', '09:52', '지난번 말한 책, 가방에 넣어뒀어요.'],
  ['지우', '09:30', '오늘은 조금 멀리 걸어볼까요?'],
];

export default function MessageStack() {
  const [open, setOpen] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const reduced = useReduced();
  return <main className="message-page" data-quiet={quiet || reduced}>
    <GalleryNav />
    <header className="message-heading"><h1>도착한 안부</h1><p>겹쳐 둔 네 통의 메모.<br />펼치면, 기다리고 있던 말들이 보입니다.</p></header>
    <section className="message-desk" aria-label="예시 메모 묶음">
      <button className="message-stack" aria-expanded={open} aria-controls="message-list" aria-label={open ? '메모 접기' : '메모 네 통 펼치기'}
        onClick={() => setOpen(value => !value)}
        onKeyDown={event => { if (event.key === 'Escape') { event.preventDefault(); setOpen(false); } }}>
        <span id="message-list" className="message-list">
          {notes.map(([name, time, text], depth) => <span key={name} className="message-card" style={{ zIndex: 4 - depth, transform: `translateY(${open ? (depth - 1.5) * 116 : depth * 13.5}px) scale(${open ? 1 : 1 - depth * .055})` }}>
            <span className="message-initial" aria-hidden="true">{name[0]}</span>
            <span className="message-copy"><span className="message-meta"><strong>{name}</strong><time>{time}</time></span><span className="message-text" style={{ opacity: open || depth === 0 ? 1 : 0 }}>{text}</span></span>
          </span>)}
        </span>
      </button>
    </section>
    <footer className="message-controls"><p aria-live="polite">{open ? '네 통을 모두 펼쳤어요. 다시 누르면 접힙니다.' : '메모를 누르거나 Tab → Enter로 펼쳐보세요.'}</p><label><input type="checkbox" checked={quiet} onChange={e => setQuiet(e.target.checked)} /> 동작 줄이기</label></footer>
    <p className="message-credit">내용은 예시입니다. 전환 연구 · <a href="https://www.garcy.studio/" target="_blank" rel="noreferrer">Garcy Studio</a>의 알림 묶음에서 영감을 받았습니다.</p>
  </main>;
}

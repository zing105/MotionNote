"use client";
import { useState } from "react";
import "./revision-tools.css";

function luminance(hex: string) {
  const c = hex.match(/\w\w/g)!.map(v => parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return c[0] * .2126 + c[1] * .7152 + c[2] * .0722;
}
export default function PrecisionTools() {
  const [history, setHistory] = useState(["검토를 부탁드립니다."]);
  const [position, setPosition] = useState(0);
  const [draft, setDraft] = useState(history[0]);
  const [size, setSize] = useState([800, 600]);
  const [locked, setLocked] = useState(true);
  const [ratio, setRatio] = useState(4 / 3);
  const [foreground, setForeground] = useState("#31573f");
  const [background, setBackground] = useState("#ffffff");
  const a = luminance(foreground), b = luminance(background);
  const contrast = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  function resize(index: number, value: number) {
    if (!Number.isFinite(value) || value < 1 || value > 4000) return;
    const next = [...size]; next[index] = Math.round(value);
    if (locked) next[1 - index] = Math.round(index === 0 ? value / ratio : value * ratio);
    if (next.some(n => n < 1 || n > 4000)) return;
    setSize(next);
  }
  function travel(next: number) { setPosition(next); setDraft(history[next]); }
  return <section className="revision-tools" aria-label="정밀 편집 도구"><h2>확인하며 다듬는 편집</h2>
    <article><h3>문구 변경 이력</h3><p>안내 문구를 적용한 뒤 이전 문구로 되돌리거나 다시 실행하세요. 새로고침하면 초기화됩니다.</p>
      <label htmlFor="precision-copy">안내 문구</label><textarea id="precision-copy" value={draft} onChange={e => setDraft(e.target.value)} />
      <div className="revision-actions"><button disabled={!draft.trim() || draft === history[position]} onClick={() => { setHistory([...history.slice(0, position + 1), draft]); setPosition(position + 1); }}>문구 적용</button><button disabled={position === 0} onClick={() => travel(position - 1)}>변경 되돌리기</button><button disabled={position === history.length - 1} onClick={() => travel(position + 1)}>다시 실행</button></div>
      <p role="status">적용 문구: {history[position]} · 이력 {position + 1}/{history.length}</p></article>
    <article><h3>비율을 유지하는 크기 입력</h3><p>이미지 전달 크기를 정하세요. 비율 고정을 켠 순간의 가로·세로 비율을 유지합니다. 각 변은 1~4000px입니다.</p>
      <label><input type="checkbox" checked={locked} onChange={e => { setLocked(e.target.checked); setRatio(size[0] / size[1]); }} /> 비율 고정</label>
      <div className="revision-fields">{["가로", "세로"].map((name, index) => <label key={name}>{name} (px)<input type="number" min="1" max="4000" value={size[index]} onChange={e => resize(index, e.target.valueAsNumber)} /></label>)}</div><p role="status">출력 크기 {size[0]} × {size[1]}px · {locked ? "비율 고정 중" : "각 변 독립 편집"}</p></article>
    <article><h3>본문 색상 대비 확인</h3><p>본문과 배경색을 선택해 일반 크기 텍스트의 WCAG AA 기준 4.5:1을 확인하세요.</p>
      <div className="revision-fields"><label>본문색<input type="color" value={foreground} onChange={e => setForeground(e.target.value)} /></label><label>배경색<input type="color" value={background} onChange={e => setBackground(e.target.value)} /></label></div>
      <p style={{ color: foreground, background, padding: 24, border: "1px solid #9eae9d" }}>작은 문장도 편안하게 읽을 수 있도록.</p><p role="status">대비 {contrast.toFixed(2)}:1 · {contrast >= 4.5 ? "일반 본문 AA 충족" : "일반 본문 AA 미달 — 더 밝거나 어두운 색을 선택하세요."}</p>
    </article>
  </section>;
}

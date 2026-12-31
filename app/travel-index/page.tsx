"use client";
import { useState } from "react";
import "../entry.css";
import "./style.css";
const stops = [["바닷길", "물이 머무는 곳", "파도의 간격을 따라 걷는 아침."], ["숲길", "그늘이 깊은 곳", "나무 사이로 들어오는 오후의 빛."], ["골목길", "생활이 이어지는 곳", "작은 가게와 오래된 인사를 만나는 저녁."]];
export default function TravelIndex() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(0);
  const [reduced, setReduced] = useState(false);
  return <main className="entry travel-index" data-reduced={reduced}><h1>길을 고르는 책갈피</h1><p>목록을 펼치고 길 이름에 초점을 옮겨 보세요. 선택한 길의 풍경이 바뀌고, 목록을 닫으면 한 장의 여행 기록으로 돌아옵니다.</p>
    <label className="travel-reduce"><input type="checkbox" checked={reduced} onChange={e => setReduced(e.target.checked)} /> 동작 줄이기</label>
    <section className="travel-stage" data-open={open} onKeyDown={e => { if (e.key === "Escape") { setOpen(false); document.getElementById("travel-toggle")?.focus(); } }}>
      <div className="travel-landscape" data-scene={selected} aria-hidden="true"><div className="travel-sun" /><div className="travel-hill" /><div className="travel-road" /></div>
      <div className="travel-caption"><p>오늘의 산책</p><h2>{stops[selected][1]}</h2><p>{stops[selected][2]}</p></div>
      <button id="travel-toggle" aria-expanded={open} aria-controls="travel-list" onClick={() => setOpen(!open)}>{open ? "목록 접기" : "길 목록 펼치기"}<span aria-hidden="true">{open ? "−" : "+"}</span></button>
      <div id="travel-list" className="travel-list" inert={!open} aria-hidden={!open}><p>어느 길로 갈까요?</p><ol>{stops.map(([name], i) => <li key={name} style={{ transitionDelay: open ? `${i * 75}ms` : "0ms" }}><button aria-pressed={selected === i} onPointerEnter={() => setSelected(i)} onFocus={() => setSelected(i)} onClick={() => setSelected(i)}><span>{name}</span><span aria-hidden="true">0{i + 1}</span></button></li>)}</ol><p>Tab으로 이동 · Enter로 선택 · Esc로 접기</p></div>
    </section><p role="status">{stops[selected][0]} 선택 · {open ? "목록을 펼쳤습니다." : "목록을 접었습니다."}</p>
    <footer><a href="https://www.awwwards.com/sites/route-66-centennial">Route 66 공식 평가</a><p>목록의 시차 진입과 초점에 반응하는 배경을 참고해 자체 풍경으로 구성했습니다.</p></footer>
  </main>;
}

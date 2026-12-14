"use client";

import { useRef, useState, type CSSProperties } from "react";
import GalleryNav from "../../components/gallery-nav";
import { useReduced } from "../../components/labs/use-reduced";
import "./sheet.css";

const photos = [
  { src: "/remix/field.jpg", name: "능선 위의 해", place: "SUNRISE", note: "빛이 산의 윤곽을 깨우는 시간", alt: "산 능선 위로 떠오르는 해" },
  { src: "/remix/coast.jpg", name: "호수의 한가운데", place: "LAKE", note: "나무배 끝에서 바라본 고요", alt: "산으로 둘러싸인 호수 위 나무배" },
  { src: "/remix/dunes.jpg", name: "붉은 바위 사이", place: "CANYON", note: "굽은 길 너머로 이어지는 풍경", alt: "붉은 암벽 사이로 이어지는 도로" },
];

export default function ContactSheet() {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState(1);
  const [spread, setSpread] = useState(false);
  const [forced, setForced] = useState(false);
  const reduced = useReduced() || forced;
  const photo = photos[selected];
  const move = (step: number) => setSelected(value => Math.max(0, Math.min(photos.length - 1, value + step)));

  return <div className="sheet-page" data-reduced={reduced}>
    <GalleryNav />
    <main className="sheet-main">
      <header className="sheet-heading"><h1>한 장에서, 세 장으로.</h1><p>사진을 펼치고, 마음이 머무는 장면을 골라보세요.<br />고른 사진은 같은 자리에서 다시 커집니다.</p></header>
      <section className="sheet-workspace" aria-label="밀착 인화지" onKeyDown={event => {
        if (event.target instanceof HTMLInputElement) return;
        if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
        if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
        if (event.key === "Escape") { setSpread(false); toggleRef.current?.focus(); }
        if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && (event.target as HTMLElement).closest(".sheet-photo")) toggleRef.current?.focus();
      }}>
        <div className="sheet-toolbar"><span>풍경 보관함 <span className="sheet-count">{String(selected + 1).padStart(2, "0")} / 03</span></span><button ref={toggleRef} className="sheet-toggle" aria-expanded={spread} aria-controls="sheet-stage" onClick={() => setSpread(value => !value)}>{spread ? "선택한 한 장 크게" : "세 장 펼쳐보기"}<span aria-hidden="true">{spread ? "−" : "+"}</span></button></div>
        <div id="sheet-stage" className="sheet-stage" data-spread={spread} style={{ "--sheet-duration": reduced ? "0s" : "1.8s" } as CSSProperties}>
          <div className="sheet-rail">
            {photos.map((item, index) => <button key={item.src} className="sheet-photo" style={{ transform: `translateX(${(index - selected) * 108}%)` }} tabIndex={spread && index === selected ? 0 : -1} aria-hidden={!spread && index !== selected} aria-label={`${item.name} 선택`} aria-pressed={selected === index} onClick={() => setSelected(index)}>
              <img src={item.src} alt={item.alt} draggable={false} />
              <span className="sheet-frame-label" aria-hidden="true">{String(index + 1).padStart(2, "0")} · {item.place}</span>
            </button>)}
          </div>
          <div className="sheet-crosshair" aria-hidden="true" />
        </div>
        <div className="sheet-caption"><div aria-live="polite"><h2>{photo.name}</h2><p>{photo.note}</p></div><div className="sheet-arrows"><button aria-label="이전 사진" disabled={selected === 0} onClick={() => move(-1)}>이전</button><button aria-label="다음 사진" disabled={selected === photos.length - 1} onClick={() => move(1)}>다음</button></div></div>
      </section>
      <div className="sheet-help"><p>펼친 사진을 눌러 선택 · ← →로 이동 · Esc로 한 장 보기<br />전환 중에도 버튼을 누르면 현재 크기에서 되돌아갑니다.</p><label><input type="checkbox" checked={forced} onChange={event => setForced(event.target.checked)} /> 동작 줄이기</label></div>
      <footer className="sheet-reference"><p>Yehor Herasymenko의 SLIDER ↔ LIST 전환에서 관찰한 중심 유지 확대·축소를 바탕으로 만든 독립 실험입니다. 사진과 조작 방식은 로컬 갤러리에 맞게 구성했습니다.</p><a href="https://herasymenkox.com/" target="_blank" rel="noreferrer">원본 보기</a><a href="https://www.awwwards.com/sites/yehor-herasymenko-26" target="_blank" rel="noreferrer">공식 평가 · 7.41</a></footer>
    </main>
  </div>;
}

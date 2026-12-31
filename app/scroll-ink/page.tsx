"use client";
import { useEffect, useRef, useState } from "react";
import "../entry.css";
import "./scroll-ink.css";

const invitation = "천천히 바라보면 보이지 않던 마음이 드러납니다. 서로 다른 시선이 만나는 작은 전시에 당신을 초대합니다.";
export default function ScrollInk() {
  const stage = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduce, setReduce] = useState(false);
  const [systemReduce, setSystemReduce] = useState(false);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setSystemReduce(media.matches);
    updatePreference(); media.addEventListener("change", updatePreference);
    let frame = 0;
    const measure = () => { frame = 0; if (!stage.current) return; const rect = stage.current.getBoundingClientRect(); setProgress(Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)))); };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };
    addEventListener("scroll", schedule, { passive: true }); addEventListener("resize", schedule); measure();
    return () => { media.removeEventListener("change", updatePreference); removeEventListener("scroll", schedule); removeEventListener("resize", schedule); cancelAnimationFrame(frame); };
  }, []);
  function seek(value: number) {
    if (!stage.current) return;
    const rect = stage.current.getBoundingClientRect();
    window.scrollTo({ top: scrollY + rect.top + value * (rect.height - innerHeight), behavior: "instant" });
  }
  const still = reduce || systemReduce;
  return <main className="entry ink-page"><h1>천천히 읽는 초대</h1><p>아래로 스크롤하면 흐릿한 단어가 순서대로 선명해집니다. 위로 돌아오면 같은 순서를 되짚습니다.</p>
    <label className="ink-reduce"><input type="checkbox" checked={reduce} onChange={e => setReduce(e.target.checked)}/> 동작 줄이기 · 문장 바로 읽기</label>
    <section className="ink-stage" ref={stage} aria-label="전시 초대장">
      <div className="ink-sticky"><p className="ink-date">서로의 시선 · 가상 전시 초대장</p>
        <p className="ink-message" aria-label={invitation}>{invitation.split(" ").map((word, index, words) => {
          const phase = still ? 1 : Math.max(0, Math.min(1, (progress * (words.length + 4) - index) / 5));
          return <span aria-hidden="true" key={index}><span className="ink-word" style={{ filter: `blur(${7 * (1 - phase)}px)`, opacity: .12 + .88 * phase }}>{word}</span>{index < words.length - 1 ? " " : ""}</span>;
        })}</p>
        <div className="ink-controls"><button onClick={() => seek(0)}>처음</button><button onClick={() => seek(.5)}>중간</button><button onClick={() => seek(1)}>끝까지 읽기</button><output aria-live="off">{still ? "전체 표시" : `${Math.round(progress * 100)}%`}</output></div>
        <p className="ink-note">Page Down / Page Up으로 읽거나 위 버튼을 사용하세요.</p>
      </div>
    </section><p className="ink-after">읽는 속도가 달라도, 같은 자리에서 만납니다.</p>
    <p className="ink-source">참고: <a href="https://www.sondertattoolondon.com/">Sonder Tattoo</a>의 공개 글자 강조 모듈. 문구와 화면 구성은 독립 제작했습니다.</p>
  </main>;
}

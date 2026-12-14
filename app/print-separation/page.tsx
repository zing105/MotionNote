"use client";

import { useState, type CSSProperties } from "react";
import GalleryNav from "../../components/gallery-nav";
import { useReduced } from "../../components/labs/use-reduced";
import "./style.css";

const inks = ["청록", "분홍", "노랑", "먹색"];
const distances = [23, 15, 11, 9];

export default function PrintSeparation() {
  const [progress, setProgress] = useState(0);
  const [direct, setDirect] = useState(false);
  const [forced, setForced] = useState(false);
  const reduced = useReduced() || forced;
  function choose(value: number, scrub = false) {
    setDirect(scrub);
    setProgress(value);
  }
  return <div className="print-page" data-reduced={reduced}>
    <GalleryNav />
    <main className="print-main">
      <header className="print-header"><div><p className="print-eyebrow">모션 노트 · 12월 11일</p><h1>겹쳐서 만드는 색</h1></div><p>한 장의 인쇄물, 네 번의 색.<br />벌어진 판을 다시 한 점에 맞춰보세요.</p></header>
      <div className="print-workspace">
        <section className="print-stage" aria-label="네 색판의 양방향 분리 미리보기" style={{ "--travel": progress / 100, "--duration": reduced || direct ? "0s" : ".8s" } as CSSProperties}>
          <div className="print-stage-top"><span>색 맞춤 작업대</span><span>04 PLATES / 02 DIRECTIONS</span></div>
          <div className="print-art" role="img" aria-label={`네 색판 ${progress}% 분리. 0%에서 모든 판이 같은 위치에 겹칩니다.`}>
            {[false, true].map(copy => <div key={String(copy)} className="print-set" aria-hidden="true">
              {inks.map((ink, index) => <div key={ink} className={`print-plate print-plate-${index}`} data-copy={copy} data-ink={ink} style={{ "--offset": (copy ? -distances[3 - index] : distances[index]) * 1.65 + "%" } as CSSProperties}>
                <svg viewBox="0 0 400 480" focusable="false"><path className="print-register" d="M15 30h30M30 15v30M355 30h30M370 15v30M15 450h30M30 435v30M355 450h30M370 435v30" />
                  <circle cx={170 + index * 20} cy={205 + index * 12} r="104" fill="currentColor" />
                  <path d={`M65 ${340 + index * 11}h270v10H65z`} fill="currentColor" />
                </svg>
              </div>)}
            </div>)}
            <div className="print-caption" aria-hidden="true"><span>OVER</span><span>PRINT</span><small>색은 만나는 자리에서 생깁니다.</small></div>
          </div>
          <div className="print-stage-bottom"><span>＋ 기준점을 맞추면 한 장으로</span><span>01 / 01</span></div>
        </section>
        <aside className="print-controls"><p className="print-eyebrow">분리하고, 다시 포개기</p><h2>같은 길로 돌아오는 판</h2><p>위아래로 갈라지는 네 색판을 살펴보세요. 손잡이를 되돌리면 모든 판이 처음의 기준점으로 모입니다.</p>
          <label className="print-range-label" htmlFor="print-progress">분리 정도 <output htmlFor="print-progress">{progress}%</output></label>
          <input id="print-progress" type="range" min="0" max="100" step="1" value={progress} onChange={event => choose(Number(event.target.value), true)} onKeyDown={event => { if (event.key === "Escape") choose(0); }} />
          <div className="print-actions"><button onClick={() => choose(100)}>색판 분리</button><button onClick={() => choose(0)}>한 장으로 합치기</button></div>
          <p className="print-status" role="status">{progress === 0 ? "기준점에 포개짐" : progress === 100 ? "양방향 분리 선택" : `${progress}% 위치 선택`}{reduced ? " · 동작 줄이기" : ""}</p>
          <div className="print-legend">{inks.map((ink, i) => <span key={ink}><i className={`print-swatch-${i}`} />{ink}</span>)}</div>
          <label className="print-reduce"><input type="checkbox" checked={forced} onChange={e => setForced(e.target.checked)} /> 동작 줄이기</label>
          <p className="print-help">손잡이에서 ← →로 조절 · Home으로 합치기 · End로 분리<br />버튼은 Tab으로 선택한 뒤 Enter 또는 Space<br />동작 줄이기에서는 선택한 위치를 즉시 표시합니다.</p>
        </aside>
      </div>
      <footer className="print-reference"><p>Monument의 Utah 장면에서 관찰한 원본·복제 레이어의 반대 방향 이동에서 착안한 독립 실험입니다. 인쇄판 그래픽과 조작 방식은 이 데모를 위해 새로 만들었습니다.</p><a href="https://www.awwwards.com/sites/monument" target="_blank" rel="noreferrer">공식 평가 · 종합 7.43</a><a href="https://monument.tv/" target="_blank" rel="noreferrer">원본 보기</a></footer>
    </main>
  </div>;
}

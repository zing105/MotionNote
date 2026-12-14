"use client";

import { useState, type CSSProperties } from 'react';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';

const stages = [
  ['열을 세우다', '정보를 놓을 네 개의 기준선을 만듭니다.'],
  ['사이를 비우다', '열 사이에 숨 쉴 틈을 두면 서로 다른 정보가 구분됩니다.'],
  ['바깥을 남기다', '종이 가장자리와 내용 사이에 안전한 여백을 남깁니다.'],
];

export default function GridWorkbench() {
  const [value, setValue] = useState(0);
  const [quiet, setQuiet] = useState(false);
  const reduced = useReduced() || quiet;
  const gutter = Math.min(1, Math.max(0, (value - 20) / 40));
  const margin = Math.min(1, Math.max(0, (value - 60) / 40));
  const stage = value < 30 ? 0 : value < 70 ? 1 : 2;
  const style = { '--gap': `${gutter * 22}px`, '--margin': `${margin * 36}px` } as CSSProperties;

  return <main className="gw-page" data-reduced={reduced}>
    <GalleryNav />
    <header className="gw-heading"><div><p>LAYOUT STUDY / 01</p><h1>사이의 설계</h1><p>열, 간격, 여백. 작은 지면이 읽히는 순서를 직접 만져보세요.</p></div><label><input type="checkbox" checked={quiet} onChange={e => setQuiet(e.target.checked)} /> 동작 줄이기</label></header>
    <section className="gw-workspace" aria-label="편집 그리드 실험">
      <div className="gw-paper" style={style}>
        <div className="gw-paper-top"><span>FIELD NOTES</span><span>VOL. 04 / SEOUL</span></div>
        <div className="gw-grid" aria-hidden="true">{[1, 2, 3, 4].map(n => <div key={n}><span>0{n}</span></div>)}</div>
        <div className="gw-content"><div className="gw-title"><span>작은 정원 관찰기</span><h2>천천히<br />자라는 것들.</h2></div><div className="gw-art" aria-label="원을 겹쳐 표현한 식물 그림" role="img"><i /><i /><i /><i /><span>GROW AT YOUR OWN PACE</span></div><p className="gw-copy">빠르게 채우지 않아도 괜찮습니다. 잎과 잎 사이, 문장과 문장 사이의 빈 곳에서 새로운 이야기가 시작됩니다.</p><div className="gw-caption">OBSERVATION 004<br />빛이 머무르는 자리</div></div>
        <footer><span>DESIGNED WITH SPACE</span><span>04</span></footer>
      </div>
      <aside className="gw-controls"><p className="gw-step">0{stage + 1} / 03</p><h2>{stages[stage][0]}</h2><p className="gw-description">{stages[stage][1]}</p><ol>{stages.map(([title], i) => <li key={title} aria-current={stage === i ? 'step' : undefined}>{title}</li>)}</ol><label htmlFor="grid-progress">그리드 조립 <output>{value}%</output></label><input id="grid-progress" type="range" min="0" max="100" value={value} aria-valuetext={`${value}%, ${stages[stage][0]}`} onChange={e => setValue(Number(e.target.value))} /><p className="gw-help">손잡이를 밀거나 방향키로 조절하세요.<br />Home은 시작, End는 완성으로 이동합니다.</p><dl><div><dt>열</dt><dd>4</dd></div><div><dt>열 간격</dt><dd>{Math.round(gutter * 22)} px</dd></div><div><dt>바깥 여백</dt><dd>{Math.round(margin * 36)} px</dd></div></dl><button type="button" onClick={() => setValue(0)}>처음으로 되돌리기 ↶</button></aside>
    </section>
    <footer className="gw-source"><p>모션 참고: <a href="https://www.awwwards.com/sites/grids-1" target="_blank" rel="noreferrer">Obys · GRIDS — SOTD 7.63 / 애니메이션 8.40</a></p><p>원본의 스크롤 단계 설명을 직접 조절하는 편집 실험으로 재구성했습니다. 점수는 사이트 전체 평가입니다.</p></footer>
  </main>;
}

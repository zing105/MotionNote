"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';

const steps = [
  { title: '의도 정리', summary: '무엇을 만들지보다, 왜 필요한지부터.', text: '프로젝트가 끝났을 때 달라질 장면을 한 문장으로 적어보세요. 누구에게 필요한지, 어떤 문제를 해결하는지가 보이면 다음 결정이 쉬워집니다.', items: ['사용할 사람과 상황 적기', '해결할 문제 한 문장으로 쓰기', '완료를 판단할 기준 정하기'] },
  { title: '자료 모으기', summary: '좋아하는 이유까지 함께 모으세요.', text: '참고 자료에는 마음에 드는 부분과 피하고 싶은 부분을 짧게 덧붙입니다. 사용할 문구와 이미지가 준비돼 있다면 원본도 함께 모아두세요.', items: ['참고 사례와 선택 이유 모으기', '사용할 문구와 이미지 정리하기', '자료별 사용 권한 확인하기'] },
  { title: '범위 맞추기', summary: '꼭 필요한 것과 나중에 할 것을 나눕니다.', text: '첫 결과물에 반드시 들어갈 것부터 정합니다. 작업 순서와 검토 일정을 함께 적고, 범위가 바뀌면 무엇을 다시 합의해야 하는지도 확인하세요.', items: ['필수 결과물 목록 만들기', '담당자와 검토 일정 정하기', '이번에 하지 않을 것 적기'] },
  { title: '최종 확인', summary: '받는 사람이 바로 사용할 수 있도록.', text: '실제 사용할 크기와 기기에서 결과물을 확인합니다. 파일 이름, 전달 위치, 수정 가능한 원본까지 정리하면 다음 작업을 이어가기 쉬워집니다.', items: ['실제 사용 환경에서 확인하기', '최종 파일과 원본 구분하기', '전달 위치와 사용 방법 적기'] },
];

function PreparationStep({ index, open, reduced, checked, toggle, check }: {
  index: number; open: boolean; reduced: boolean; checked: boolean[];
  toggle: () => void; check: (item: number) => void;
}) {
  const body = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const step = steps[index];

  useEffect(() => {
    const panel = body.current;
    const inner = content.current;
    if (!panel || !inner) return;
    let tween: gsap.core.Tween | undefined;
    if (reduced) panel.style.height = open ? 'auto' : '0px';
    else {
      // Animate from the current height so rapid reversals do not snap.
      tween = gsap.to(panel, { height: open ? inner.offsetHeight : 0, duration: .8, ease: 'power3.out', overwrite: true,
        onComplete: () => { if (open) panel.style.height = 'auto'; } });
    }
    const resize = new ResizeObserver(() => {
      if (open && tween?.isActive()) {
        tween.vars.height = inner.offsetHeight;
        tween.invalidate();
      }
    });
    resize.observe(inner);
    return () => { resize.disconnect(); tween?.kill(); };
  }, [open, reduced]);

  return <section className={`prep-step ${open ? 'is-open' : ''}`}>
    <h2><button className="prep-trigger" id={`prep-trigger-${index}`} aria-expanded={open} aria-controls={`prep-panel-${index}`} onClick={toggle}>
      <span className="prep-number">0{index + 1}</span>
      <span className="prep-heading"><span>{step.title}</span><small>{checked.filter(Boolean).length} / {step.items.length} 준비</small></span>
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 12h16"/><path className="prep-plus" d="M12 4v16"/></svg>
    </button></h2>
    <div ref={body} className="prep-panel" id={`prep-panel-${index}`} role="region" aria-labelledby={`prep-trigger-${index}`} aria-hidden={!open} inert={!open}>
      <div className="prep-content" ref={content}>
        <div className="prep-description"><h3>{step.summary}</h3><p>{step.text}</p></div>
        <fieldset><legend>준비할 것</legend>{step.items.map((item, i) => <label key={item} className={checked[i] ? 'is-checked' : ''}>
          <input type="checkbox" checked={checked[i]} onChange={() => check(i)}/><span>{item}</span>
        </label>)}</fieldset>
      </div>
    </div>
  </section>;
}

export default function PreparationNotes() {
  const [active, setActive] = useState<number | null>(null);
  const [checked, setChecked] = useState(() => steps.map(step => step.items.map(() => false)));
  const [force, setForce] = useState(false);
  const reduced = useReduced() || force;
  const list = useRef<HTMLDivElement>(null);
  const count = checked.flat().filter(Boolean).length;

  function close() {
    if (active !== null) list.current?.querySelectorAll<HTMLButtonElement>('.prep-trigger')[active]?.focus({ preventScroll: true });
    setActive(null);
  }

  return <main className="prep-page" data-reduced={reduced}>
    <GalleryNav/>
    <header className="prep-page-header"><h1>프로젝트 준비 노트</h1><label><input type="checkbox" checked={force} onChange={e => setForce(e.target.checked)}/> 동작 줄이기</label></header>
    <div className="prep-layout">
      <aside className="prep-intro"><p className="prep-statement">좋은 시작은<br/>잘 정리된<br/><em>질문에서.</em></p><p className="prep-intro-copy">단계를 펼쳐 설명을 읽고,<br/>준비된 항목을 하나씩 표시해 보세요.</p>
        <div className="prep-progress"><span role="status" aria-live="polite">준비한 항목 <strong>{count} / 12</strong></span><div className="prep-track" aria-hidden="true"><span style={{width:`${count / 12 * 100}%`}}/></div><small>체크는 이 화면에 머무는 동안 유지됩니다.</small></div>
      </aside>
      <div className="prep-list" ref={list} onKeyDown={e => {
        if (e.key === 'Escape') { e.preventDefault(); close(); return; }
        const buttons = Array.from(list.current?.querySelectorAll<HTMLButtonElement>('.prep-trigger') ?? []);
        const current = buttons.indexOf(e.target as HTMLButtonElement);
        if (current < 0) return;
        const next = e.key === 'ArrowDown' ? (current + 1) % buttons.length : e.key === 'ArrowUp' ? (current - 1 + buttons.length) % buttons.length : e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : null;
        if (next !== null) { e.preventDefault(); buttons[next]?.focus(); }
      }}>
        {steps.map((step, index) => <PreparationStep key={step.title} index={index} open={active === index} reduced={reduced} checked={checked[index]} toggle={() => setActive(value => value === index ? null : index)} check={item => setChecked(value => value.map((row, r) => r === index ? row.map((v, c) => c === item ? !v : v) : row))}/>)}
        <p className="prep-hint">제목을 다시 누르면 접힙니다. ↑ ↓ 제목 이동 · Enter 펼침 · Esc 접기</p>
      </div>
    </div>
    <footer className="prep-reference"><p>가상 프로젝트 준비 안내 · 입력 내용은 전송하거나 저장하지 않습니다.</p><p><a href="https://santalarch.com/" target="_blank" rel="noreferrer">원본 SANTAL</a>의 높이 전환 아코디언을 응용했습니다. <a href="https://www.awwwards.com/sites/santal" target="_blank" rel="noreferrer">2026 SOTD 7.25 · 애니메이션 8.60</a></p></footer>
  </main>;
}

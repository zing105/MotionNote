"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import GalleryNav from "../../components/gallery-nav";
import { useReduced } from "../../components/labs/use-reduced";
import "./work-mode.css";

const modes = [
  { name: "깊이 집중하기", short: "집중", time: "50분", label: "FOCUS", title: "한 가지에 머무는 시간.", text: "알림을 잠시 내려놓고, 오늘 가장 중요한 한 가지부터 시작하세요.", task: "첫 번째 초안 완성하기", steps: ["완성할 한 가지 정하기", "필요한 자료만 남기기", "초안 한 페이지 채우기"], image: "/remix/field.jpg", alt: "산 능선을 비추는 아침 햇살" },
  { name: "차분히 검토하기", short: "검토", time: "20분", label: "REVIEW", title: "한 걸음 떨어져 보는 시간.", text: "만든 사람의 눈에서 읽는 사람의 눈으로. 빠진 연결을 찾아보세요.", task: "초안을 읽고 의견 남기기", steps: ["처음부터 소리 내어 읽기", "헷갈리는 지점 표시하기", "수정할 세 가지 고르기"], image: "/remix/coast.jpg", alt: "고요한 호수와 나무배" },
  { name: "다음 사람에게 전달하기", short: "전달", time: "10분", label: "HANDOFF", title: "다음 시작을 열어주는 시간.", text: "결정한 것과 남은 것을 정리해, 함께 일하는 사람이 바로 이어갈 수 있게 하세요.", task: "작업 맥락과 다음 단계 정리", steps: ["결정한 내용 한 줄로 쓰기", "남은 질문 함께 적기", "다음 담당자에게 건네기"], image: "/remix/dunes.jpg", alt: "붉은 바위 사이로 이어지는 길" },
];

export default function WorkMode() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [checked, setChecked] = useState<number[]>([]);
  const [phase, setPhase] = useState("closed");
  const systemReduced = useReduced();
  const reduced = systemReduced || quiet;
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const options = useRef<(HTMLButtonElement | null)[]>([]);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const mode = modes[selected];

  useEffect(() => {
    const context = gsap.context(() => {
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(".mode-curtain", { clipPath: "ellipse(120% 0% at 50% 0%)" }, { clipPath: "ellipse(120% 100% at 50% 20%)", duration: .8, ease: "power3.out" }, 0)
        .fromTo(".mode-print", { clipPath: "ellipse(120% 0% at 50% 0%)", y: 25 }, { clipPath: "ellipse(120% 100% at 50% 20%)", y: 0, duration: .8, stagger: .06, ease: "power3.out" }, .15)
        .fromTo(".mode-option", { clipPath: "ellipse(30% 0% at 50% 0%)", y: 20 }, { clipPath: "ellipse(120% 100% at 50% 20%)", y: 0, duration: .6, stagger: .08, ease: "back.out(1.2)" }, .35);
      timeline.current = tl;
    }, root);
    return () => { timeline.current = null; context.revert(); };
  }, []);

  useEffect(() => {
    const tl = timeline.current;
    if (!tl) return;
    if (reduced) {
      tl.pause().progress(open ? 1 : 0, true);
      setPhase(open ? "open" : "closed");
      return;
    }
    // Use elapsed time locally so a throttled tab does not stretch a short transition.
    const startTime = tl.time();
    const endTime = open ? tl.duration() : 0;
    if (startTime === endTime) { setPhase(open ? "open" : "closed"); return; }
    setPhase(open ? "opening" : "closing");
    const started = performance.now();
    let frame = 0;
    function render(now: number) {
      const distance = (now - started) / 1000 * (open ? 1 : 1.5);
      const time = open ? Math.min(endTime, startTime + distance) : Math.max(0, startTime - distance);
      tl!.time(time, true);
      if (time === endTime) setPhase(open ? "open" : "closed");
      else frame = requestAnimationFrame(render);
    }
    frame = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frame);
  }, [open, reduced]);

  function close() { setOpen(false); trigger.current?.focus({ preventScroll: true }); }
  function choose(index: number) { setSelected(index); setChecked([]); close(); }

  return <main className="mode-page" ref={root} data-reduced={reduced}>
    <GalleryNav />
    <header className="mode-heading"><div><p className="mode-eyebrow">WORKDAY / 작은 작업실</p><h1>일의 리듬을 바꾸다.</h1></div><p>지금 필요한 모드를 고르세요.<br />다음 할 일이 조금 더 선명해집니다.</p></header>
    <section className="mode-workspace" aria-label="작업 모드 전환판" data-phase={phase} onKeyDown={event => { if (event.key === "Escape" && open) { event.preventDefault(); close(); } }}>
      <div className="mode-toolbar"><span><i aria-hidden="true" /> 오늘의 작업실 <small>LOCAL ONLY</small></span><button ref={trigger} aria-expanded={open} aria-controls="mode-chooser" onClick={() => setOpen(value => !value)}>{open ? "선택판 닫기" : "작업 모드 바꾸기"}<span aria-hidden="true">{open ? "−" : "+"}</span></button></div>
      <div className="mode-stage">
        <div className="mode-current" inert={open} aria-hidden={open}>
          <div className="mode-current-copy"><p className="mode-eyebrow">0{selected + 1} / {mode.label}</p><h2>{mode.title}</h2><p>{mode.text}</p><div className="mode-time"><strong>{mode.time}</strong><span>추천 작업 시간<br />타이머 없이, 내 속도로</span></div></div>
          <div className="mode-task"><span className="mode-task-label">NEXT ON YOUR DESK</span><h3>{mode.task}</h3><ul>{mode.steps.map((step, index) => <li key={step}><label><input type="checkbox" checked={checked.includes(index)} onChange={() => setChecked(values => values.includes(index) ? values.filter(value => value !== index) : [...values, index])} /><span>{step}</span></label></li>)}</ul><p role="status">{checked.length === 3 ? "준비를 마쳤어요. 다음 리듬으로 넘어가도 좋아요." : `${checked.length} / 3 준비 완료`}</p><span className="mode-task-stamp" aria-hidden="true">MAKE ROOM<br />FOR GOOD WORK.</span></div>
        </div>
        <div id="mode-chooser" className="mode-curtain" inert={!open} aria-hidden={!open} style={{ visibility: phase === "closed" && !open ? "hidden" : "visible" }}>
          <div className="mode-prints" aria-hidden="true">{modes.slice(0,2).map((item,index) => <figure className="mode-print" key={item.label}><img src={item.image} alt="" /><figcaption>0{index+1} / {index === 0 ? "생각을 모으고" : "시선을 바꾸고"}</figcaption></figure>)}</div>
          <div className="mode-choice"><p>지금, 어떤 시간이 필요한가요?</p><div className="mode-options" aria-label="작업 모드 선택">{modes.map((item,index) => <button key={item.label} className="mode-option" ref={node => { options.current[index] = node; }} aria-pressed={selected === index} onClick={() => choose(index)} onKeyDown={event => { const next = event.key === "ArrowDown" ? (index+1)%3 : event.key === "ArrowUp" ? (index+2)%3 : event.key === "Home" ? 0 : event.key === "End" ? 2 : -1; if(next >= 0) { event.preventDefault(); options.current[next]?.focus({preventScroll:true}); } }}><span className="mode-option-number">0{index+1}</span><span>{item.short}<small>{item.name}</small></span><span className="mode-option-time">{item.time} <b aria-hidden="true">↗</b></span></button>)}</div><p className="mode-choice-note">모드를 선택하면 선택판이 걷히고<br />다음 작업을 위한 체크리스트가 나타납니다.</p></div>
        </div>
      </div>
      <div className="mode-bottom"><p role="status">{open ? "집중·검토·전달 중 하나를 선택하세요." : `${mode.short} 모드 · ${checked.length}개 준비됨`}</p><label><input type="checkbox" checked={quiet} onChange={event => setQuiet(event.target.checked)} /> 동작 줄이기</label></div>
    </section>
    <div className="mode-footnote"><p>Tab으로 이동 · ↑ ↓로 모드 탐색 · Enter로 선택 · Esc로 닫기<br />선택판 전환 중에도 다시 누르면 그 자리에서 돌아갑니다. 선택 내용은 새로고침하면 초기화됩니다.</p><details><summary>이 움직임의 참고</summary><p>Lando Norris 사이트의 타원형 메뉴와 순차 등장에서 출발했습니다. 전체 화면 메뉴를 작업실 안의 모드 선택판으로 바꾼 독립 구현입니다.</p><a href="https://landonorris.com/" target="_blank" rel="noreferrer">원본 메뉴 ↗</a><a href="https://www.awwwards.com/sites/lando-norris" target="_blank" rel="noreferrer">공식 평가 8.18 / 모션 8.60 ↗</a></details></div>
  </main>;
}

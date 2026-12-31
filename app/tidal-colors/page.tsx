"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import "../entry.css";
import "./tidal-colors.css";

const scenes = [
  { name: "잔물결", word: "고요가 번지는", note: "작은 원에서 시작해, 천천히 바깥으로.", colors: ["#dfe6ce", "#284b3f", "#e7ad71"], center: [280, 290] },
  { name: "밀물", word: "색이 차오르는", note: "아래에서 위로, 새로운 결이 밀려옵니다.", colors: ["#df8d70", "#6b322d", "#f2d6a5"], center: [650, 450] },
  { name: "깊은 물", word: "다시 잠잠해지는", note: "한 겹을 지나면, 또 다른 깊이가 보입니다.", colors: ["#b9ced0", "#254a5a", "#f0dfbc"], center: [520, 90] },
];

export default function TidalColors() {
  const stage = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const choose = useRef<(index: number) => void>(() => {});
  const active = useRef(0);
  const [selected, setSelected] = useState(0);
  const [busy, setBusy] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const root = stage.current;
    if (!root) return;
    const layers = Array.from(root.querySelectorAll<HTMLElement>(".tidal-layer"));
    const media = layers.map(layer => layer.querySelector(".tidal-art"));
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let current = active.current;
    let queued: number | null = null;
    let timeline: gsap.core.Timeline | null = null;
    const full = "inset(0% 0% 0% 0%)";
    const hidden = "inset(100% 0% 0% 0%)";
    const settle = () => {
      layers.forEach((layer, index) => gsap.set(layer, { clipPath: index === current ? full : hidden, zIndex: index === current ? 2 : 0 }));
      gsap.set(media, { yPercent: 0 });
    };
    const context = gsap.context(() => { settle(); }, root);
    context.add("select", (next: number) => {
      if (timeline?.isActive()) { queued = next; return; }
      if (next === current) return;
      const previous = current;
      const forward = next > previous;
      current = next;
      active.current = next;
      setSelected(next);
      if (reduced || preference.matches) { settle(); return; }
      setBusy(true);
      gsap.set(layers[previous], { zIndex: 1 });
      gsap.set(layers[next], { zIndex: 2, clipPath: forward ? hidden : "inset(0% 0% 100% 0%)" });
      gsap.set(media[next], { yPercent: forward ? 5 : -5 });
      timeline = gsap.timeline({ onComplete: () => {
        settle();
        setBusy(false);
        const pending = queued;
        queued = null;
        if (pending !== null) context.select(pending);
      } });
      timeline.to(layers[next], { clipPath: full, duration: 1, ease: "power2.inOut" }, 0)
        .to(media[next], { yPercent: 0, duration: 1.1, ease: "power1.inOut" }, 0)
        .to(media[previous], { yPercent: forward ? -10 : 10, duration: 1, ease: "power1.in" }, 0);
    });
    choose.current = index => context.select(index);
    const stopMotion = () => {
      if (!preference.matches) return;
      queued = null;
      timeline?.kill();
      context.add(() => settle());
      setBusy(false);
    };
    preference.addEventListener("change", stopMotion);
    setSelected(current);
    setBusy(false);
    return () => { preference.removeEventListener("change", stopMotion); choose.current = () => {}; context.revert(); };
  }, [reduced]);

  function navigate(index: number, key: string) {
    const next = key === "ArrowRight" ? (index + 1) % scenes.length : key === "ArrowLeft" ? (index + scenes.length - 1) % scenes.length : key === "Home" ? 0 : key === "End" ? scenes.length - 1 : -1;
    if (next < 0) return false;
    buttons.current[next]?.focus();
    choose.current(next);
    return true;
  }

  return <main className="entry tidal-page">
    <div className="tidal-heading"><h1>색이 밀려오는 자리</h1><p>서로 다른 세 가지 결.<br />아래의 이름을 눌러 색의 흐름을 바꿔보세요.</p></div>
    <div className="tidal-stage" ref={stage} role="img" aria-label={`${scenes[selected].name} — ${scenes[selected].note}`}>
      {scenes.map((scene, index) => <div className={`tidal-layer tidal-layer-${index}`} key={scene.name} aria-hidden="true">
        <div className="tidal-art" style={{ background: scene.colors[0], color: scene.colors[1] }}>
          <svg viewBox="0 0 960 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="960" height="600" fill={scene.colors[0]} />
            <circle cx={scene.center[0]} cy={scene.center[1]} r="135" fill={scene.colors[2]} />
            {Array.from({ length: 12 }, (_, i) => <ellipse key={i} cx={scene.center[0]} cy={scene.center[1]} rx={162 + i * 36} ry={145 + i * 23} fill="none" stroke={scene.colors[1]} strokeWidth={i % 3 === 0 ? 2 : 1} />)}
          </svg>
          <span className="tidal-word">{scene.word}<br />자리.</span>
          <span className="tidal-caption">{scene.name} <span>{String(index + 1).padStart(2, "0")} / 03</span></span>
        </div>
      </div>)}
    </div>
    <div className="tidal-choices" role="group" aria-label="색의 결 선택">
      {scenes.map((scene, index) => <button key={scene.name} ref={element => { buttons.current[index] = element; }} aria-pressed={selected === index} aria-controls="tidal-description" onClick={() => choose.current(index)} onKeyDown={event => { if (navigate(index, event.key)) event.preventDefault(); }}><span>{scene.name}</span><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M5 12h14m-6-6 6 6-6 6" /></svg></button>)}
    </div>
    <div className="tidal-foot"><p id="tidal-description" role="status">{busy ? "색이 이동하고 있어요. " : ""}{scenes[selected].note}</p><label><input type="checkbox" checked={reduced} onChange={event => setReduced(event.target.checked)} /> 움직임 없이 보기</label></div>
    <details className="tidal-notes"><summary>움직임을 읽는 법</summary><p>앞으로 고르면 아래에서 위로, 뒤로 고르면 위에서 아래로 색면이 열립니다. 내부의 선은 경계보다 조금 늦게 멈춥니다. 방향키와 Home·End로도 고를 수 있어요. 전환 중 다른 결을 고르면 마지막 선택으로 이어집니다.</p><p><a href="https://www.vonder.ai/#feature-showcase">VONDER 특징 전환</a>의 방향성 있는 마스크와 시차 이동을 참고했습니다. 형태와 색은 이 작품을 위해 새로 구성했으며 자동 재생은 하지 않습니다.</p></details>
  </main>;
}

"use client";

import { createTimeline } from "animejs";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { useReduced } from "../labs/use-reduced";

import TextEditor from "../text-editor";
import { buildHangul, validateHangul, type Stroke } from "../../lib/hangul";

const stops = [{ value: 0, label: "흩어짐" }, { value: 35, label: "정렬" }, { value: 68, label: "삽입" }, { value: 82, label: "결합" }, { value: 100, label: "완성" }];
const duration = 3200;

function SolidStroke({ stroke }: { stroke: Stroke }) {
  const style = { "--stroke-w": `${stroke.w}px`, "--stroke-h": `${stroke.h}px`, left: stroke.x, top: stroke.y, width: stroke.w, height: stroke.h, transform: `rotateZ(${stroke.angle ?? 0}deg)` } as CSSProperties;
  return <span className="jamo-stroke" style={style}>{["front", "back", "left", "right", "top", "bottom"].map(face => <i className={`jamo-face jamo-face-${face}`} key={face} />)}</span>;
}

export default function Jamo() {
  const [character, setCharacter] = useState("빛");
  const [revision, setRevision] = useState(0);
  return <><TextEditor label="완성형 한글 한 글자" initialValue="빛" help="가–힣 한 글자. 쌍자음·복합 모음·겹받침을 포함합니다. 여러 글자와 낱자는 지원하지 않습니다." validate={validateHangul} onApply={value => { setCharacter(value); setRevision(old => old + 1); }} /><JamoScene key={revision} character={character} /></>;
}

function JamoScene({ character }: { character: string }) {
  const parts = useMemo(() => buildHangul(character), [character]);
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const timeline = useRef<ReturnType<typeof createTimeline> | null>(null);
  const savedProgress = useRef(0);
  const [progress, setProgress] = useState(0);
  const [angled, setAngled] = useState(true);
  const reduced = useReduced();
  const shownProgress = reduced ? 100 : progress;
  const phase = shownProgress < 28 ? "흩어진 자모 부품" : shownProgress < 43 ? "깊이와 각도 정렬" : shownProgress < 71 ? "제자리로 삽입" : shownProgress < 87 ? "짧은 결합" : `${character} — 완성 글자 정지`;

  useEffect(() => {
    if (!root.current || !scroller.current) return;
    const find = (selector: string) => root.current!.querySelectorAll(selector);
    const instance = createTimeline({ autoplay: false, defaults: { ease: "inOutCubic" } });
    timeline.current = instance;
    const poses = [
      { translateX: [-115, -30], translateY: [-50, -8], translateZ: [160, 28], rotateX: [38, 0], rotateY: [-48, 0], rotateZ: [-22, 0] },
      { translateX: [135, 34], translateY: [-85, -5], translateZ: [-135, 42], rotateX: [-42, 0], rotateY: [62, 0], rotateZ: [26, 0] },
      { translateX: [-25, 0], translateY: [90, 30], translateZ: [120, 55], rotateX: [52, 0], rotateY: [-36, 0], rotateZ: [-28, 0] },
    ];
    parts.forEach((part, index) => instance.add(find(`.jamo-${part.id}`), { ...poses[index], duration: 1000 }, index * 80));
    instance
      .add(find(".jamo-piece"), { translateX: 0, translateY: 0, translateZ: 0, rotateX: 0, rotateY: 0, rotateZ: 0, duration: 1000 }, 1200)
      .add(find(".jamo-lock"), { scale: [1, 1.035, 1], duration: 400, ease: "inOutSine" }, 2300)
      .add(find(".jamo-aura"), { opacity: [0, .45, 0], duration: 400, ease: "inOutSine" }, 2300)
      .add({ hold: 0 }, { hold: 1, duration: 500 }, 2700);
    let frame = 0;
    const render = (value: number) => { savedProgress.current = value; instance.seek(duration * value / 100, true); setProgress(value); };
    const scroll = () => {
      if (reduced || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!scroller.current) return;
        const max = scroller.current.scrollHeight - scroller.current.clientHeight;
        render(max > 0 ? Math.min(100, Math.max(0, scroller.current.scrollTop / max * 100)) : 0);
      });
    };
    instance.seek(duration * (reduced ? 1 : savedProgress.current / 100), true);
    scroller.current.addEventListener("scroll", scroll, { passive: true });
    const element = scroller.current;
    const resize = new ResizeObserver(() => { if (!reduced) element.scrollTop = (element.scrollHeight - element.clientHeight) * savedProgress.current / 100; });
    resize.observe(element);
    return () => { cancelAnimationFrame(frame); resize.disconnect(); element.removeEventListener("scroll", scroll); instance.revert(); timeline.current = null; };
  }, [reduced, parts]);

  function seek(value: number) {
    savedProgress.current = value;
    setProgress(value);
    timeline.current?.seek(duration * (reduced ? 1 : value / 100), true);
    if (scroller.current) scroller.current.scrollTop = (scroller.current.scrollHeight - scroller.current.clientHeight) * value / 100;
  }

  return <section ref={root} className="art-scene jamo-scene">
    <div ref={scroller} className="jamo-scroll" role="region" aria-label={`${character} 자모 조립 스크롤 영역`} tabIndex={0}>
      <div className="jamo-track"><div className="jamo-camera">
        <div className="type-corner">ANIME.JS / SOLID HANGUL ASSEMBLY <span>COMPOSED, NOT REPLACED.</span></div>
        <div className="jamo-drafting" aria-hidden="true" />
        <div className="jamo-aura" aria-hidden="true" />
        <div className="jamo-scale" aria-hidden="true"><div className="jamo-world" style={{ transform: angled ? "rotateX(8deg) rotateY(-24deg)" : "rotateX(0deg) rotateY(0deg)" }}><div className="jamo-lock">{parts.map(part => <div className={`jamo-piece jamo-${part.id}`} key={part.id}>{part.strokes.map((stroke, index) => <SolidStroke key={index} stroke={stroke} />)}</div>)}</div></div></div>
        <div className="jamo-canvas-footer"><span>{phase}</span><strong>{Math.round(shownProgress).toString().padStart(3, "0")}%</strong></div>
      </div></div>
    </div>
    <div className="scene-control-panel"><div><span className="scene-kicker">{parts.map(part => part.name).join(" + ")} / ANIME.JS TIMELINE</span><h3>글자가 아니라, 글자를 이루는 것들.</h3><p>입력한 한 글자를 초성·중성·종성으로 나누고 두께 16px의 입체 획으로 조립합니다. 원형을 다각형으로 단순화한 조립용 글꼴이며, 쌍자음·복합 모음·겹받침도 각 위치에 배치합니다.</p><p className="jamo-reading">완성 글자 <strong>{character}</strong><span>{parts.map(part => `${({initial:"초성",vowel:"중성",final:"종성"})[part.id]} ${part.name}`).join(" · ")}</span></p><a href="https://animejs.com/documentation/timeline/timeline-methods/seek/" target="_blank" rel="noreferrer">Anime.js 타임라인 공식 문서 ↗</a></div>
      <div><label htmlFor="jamo-progress">자모 조립 진행 <output>{Math.round(shownProgress)}%</output></label><input id="jamo-progress" type="range" min="0" max="100" step="1" value={shownProgress} disabled={reduced} onChange={event => seek(Number(event.target.value))} />
        <div className="scene-buttons jamo-stops">{stops.map(stop => <button key={stop.value} aria-pressed={Math.abs(shownProgress - stop.value) < 2} disabled={reduced && stop.value !== 100} onClick={() => seek(stop.value)}>{stop.value === 100 ? `${character}, 완성` : stop.label}</button>)}</div>
        <div className="scene-buttons type-secondary"><button aria-pressed={angled} onClick={() => setAngled(true)}>사선 — 획의 두께</button><button aria-pressed={!angled} onClick={() => setAngled(false)}>정면 — 글자 읽기</button></div>
        <p className="scene-status" role="status">{phase}{reduced ? " · 동작 줄이기: 완성 상태 고정" : ""}</p><small>{reduced ? "동작 줄이기를 해제하면 원래 진행 위치에서 이어집니다. 사선/정면 보기는 그대로 사용할 수 있습니다." : "영역에서 터치 스크롤·Page Up/Down / 슬라이더 방향키·Home·End / 흩어짐 버튼으로 처음부터"}</small>
      </div></div>
  </section>;
}

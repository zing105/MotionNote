"use client";
import { gsap } from "gsap";
import { useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from "react";
import { type Film } from "../lib/films";
import { ROOM, roomPath, roomPoint, wallSegment } from "../lib/cinema-room";

export default function CinemaRoom({ films, position, onPosition, reduced, onOpen }: { films: Film[]; position: number; onPosition: Dispatch<SetStateAction<number>>; reduced: boolean; onOpen: (film: Film) => void }) {
  const viewport = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const initial = roomPath(position * ROOM.step);
  const travel = useRef({ distance: position * ROOM.step, x: initial.x, z: initial.z, heading: initial.heading, y: 0 });
  const [inspected, setInspected] = useState<number | null>(null);
  const [lens, setLens] = useState(ROOM.perspective);
  const previousInspection = useRef<number | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const drag = useRef<{ x: number; position: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const active = Math.round(position);
  const end = films.length - 1;
  const segments = useMemo(() => Array.from({ length: Math.ceil((end * ROOM.step + 3800) / 80) }, (_, i) => i * 80 - 600), [end]);
  const clamp = (value: number) => Math.max(0, Math.min(end, value));
  function stepBack() { setInspected(null); requestAnimationFrame(() => returnFocus.current?.focus({ preventScroll: true })); }
  function inspect(index: number) {
    if(inspected===index){onOpen(films[index]);return;}
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : viewport.current;
    setInspected(index);
  }
  useEffect(() => { setInspected(null); }, [films, position]);
  useEffect(()=>{if(!viewport.current)return;const element=viewport.current;const update=()=>setLens(Math.min(ROOM.perspective,Math.max(200,element.clientWidth*.6)));update();const observer=new ResizeObserver(update);observer.observe(element);return()=>observer.disconnect();},[]);
  useEffect(() => {
    const walking = inspected===null && previousInspection.current===null;
    previousInspection.current=inspected;
    const render = () => {
      if (!world.current) return;
      if(walking)Object.assign(travel.current,roomPath(travel.current.distance),{y:0});
      const camera = travel.current;
      world.current.style.transform = `translateZ(${lens}px) rotateY(${camera.heading * 180 / Math.PI}deg) translate3d(${-camera.x}px,${-camera.y}px,${-camera.z}px)`;
      world.current.dataset.distance = travel.current.distance.toFixed(2);
      world.current.dataset.camera = `${camera.x.toFixed(2)},${camera.y.toFixed(2)},${camera.z.toFixed(2)},${camera.heading.toFixed(3)}`;
    };
    let target = { ...roomPath(position * ROOM.step), y: 0 };
    if(inspected!==null){
      const side = inspected%2===0?-1:1;
      const point = roomPoint(inspected*ROOM.step+900,side,3);
      const nx=-side*Math.cos(point.heading), nz=-side*Math.sin(point.heading);
      target={x:point.x+nx*lens,z:point.z+nz*lens,y:-17.5,heading:Math.atan2(-nx,nz)};
    }
    // Take the nearest equivalent yaw when changing direction in mid-transition.
    target.heading=travel.current.heading+Math.atan2(Math.sin(target.heading-travel.current.heading),Math.cos(target.heading-travel.current.heading));
    const tween = gsap.to(travel.current, { ...target, distance: position * ROOM.step, duration: reduced ? 0 : walking ? .65 : .85, ease: walking ? "power2.out" : "power2.inOut", onUpdate: render, onComplete: render });
    render();
    return () => { tween.kill(); };
  }, [position, reduced, inspected, lens]);
  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      const raw = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      if(inspected!==null){event.preventDefault();return;}
      if (!raw || (position <= 0 && raw < 0) || (position >= end && raw > 0)) return;
      event.preventDefault();
      const pixels = raw * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? element.clientHeight : 1);
      onPosition(previous => Math.max(0, Math.min(end, previous + Math.max(-250, Math.min(250, pixels)) / 650)));
    };
    element.addEventListener("wheel", wheel, { passive: false });
    return () => element.removeEventListener("wheel", wheel);
  }, [end, position, onPosition, inspected]);
  return <><div ref={viewport} className="film-space film-walk" style={{perspective:lens}} tabIndex={0} role="group" aria-label="공간 영화 갤러리, 방향키로 통로 이동" onKeyDown={event => {
    if(event.key==='Escape'&&inspected!==null){event.preventDefault();stepBack();return;}
    if(event.key==='Enter'&&event.target===event.currentTarget){event.preventDefault();inspect(inspected??active);return;}
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(event.key)) return;
    event.preventDefault();
    onPosition(event.key === "Home" ? 0 : event.key === "End" ? end : clamp(position + (["ArrowRight", "ArrowDown", "PageDown"].includes(event.key) ? 1 : -1)));
  }} onPointerDown={event => { if(event.button!==0)return;drag.current = { x: event.clientX, position, moved: false }; suppressClick.current = false; }} onPointerMove={event => {
    if (!drag.current || inspected!==null) return;
    const dx = event.clientX - drag.current.x;
    if (Math.abs(dx) > 8) { drag.current.moved = true; suppressClick.current = true; viewport.current?.setPointerCapture(event.pointerId); onPosition(clamp(drag.current.position - dx / 350)); }
  }} onPointerUp={event => { if(viewport.current?.hasPointerCapture(event.pointerId))viewport.current.releasePointerCapture(event.pointerId);drag.current=null; }} onPointerCancel={() => { drag.current = null; suppressClick.current=false; }} onClickCapture={event => { if(suppressClick.current){event.preventDefault();event.stopPropagation();suppressClick.current=false;} }} onClick={event=>{if(inspected!==null && !(event.target as Element).closest('button'))stepBack();}}>
    <div ref={world} className="cinema-world">
      {segments.map(distance => { const path = roomPath(distance), left = roomPoint(distance,-1); return <div className="room-section" key={distance}>
        {[-1,1].map(side => { const wall=wallSegment(distance,side);return <div key={side} className={`room-wall room-wall-${side<0?'left':'right'}`} style={{width:wall.width,height:ROOM.height,transform:`translate3d(${wall.x}px,${ROOM.top}px,${wall.z}px) rotateY(${wall.angle}deg)`,backgroundColor:`hsl(45 14% ${side<0?94+Math.sin(distance/1550)*1.5:97-Math.sin(distance/1550)*1.5}%)`}}/>; })}
        <div className="room-floor" style={{transform:`translate3d(${left.x}px,350px,${left.z}px) rotateY(${-path.heading*180/Math.PI}deg) rotateX(-90deg)`}}/>
        <div className="room-ceiling" style={{transform:`translate3d(${left.x}px,-400px,${left.z}px) rotateY(${-path.heading*180/Math.PI}deg) rotateX(-90deg)`}}/>
      </div>; })}
      {films.map((film,index)=>{const side=index%2===0?-1:1;const point=roomPoint(index*ROOM.step+900,side,3);return <button key={film.id} className="film-card room-art" data-film-index={index} tabIndex={(inspected??active)===index?0:-1} aria-label={`${film.title} ${inspected===index?'상세 열기':'가까이 보기'}`} style={{transform:`translate3d(${point.x}px,-190px,${point.z}px) rotateY(${side<0?90-point.heading*180/Math.PI:-90-point.heading*180/Math.PI}deg) translateX(-50%)`}} onClick={()=>inspect(index)}><img src={film.poster} alt={film.posterAlt} draggable={false}/><span><strong>{film.title}</strong><small>{film.englishTitle}<br/>{film.year} · {film.runtime}</small></span></button>;})}
    </div>
    <span className="cinema-room-label">CINEMA NOTE / CURVED GALLERY / {String(active+1).padStart(2,'0')} — {String(films.length).padStart(2,'0')}</span>
    <div className="walk-hint" aria-hidden="true">{inspected===null?'WALK THROUGH THE FILMS':'A CLOSER LOOK'}<span>{inspected===null?'휠 · 좌우 드래그 · 방향키 ↓':'다시 선택하면 상세 열기 · Esc / 빈 곳으로 돌아가기'}</span></div>
    {inspected!==null&&<div className="walk-inspect-controls"><button onClick={stepBack}>← 통로로 돌아가기</button><button onClick={()=>onOpen(films[inspected])}>영화 상세 열기 ↗</button></div>}
  </div><div className="walk-position" onKeyDown={event=>{if(event.key==='Escape'&&inspected!==null){event.preventDefault();stepBack();}}}><label htmlFor="cinema-position">통로 위치 <span>{Math.round(position/end*100)||0}%</span></label><input id="cinema-position" type="range" min={0} max={end} step={.01} value={position} onChange={event=>onPosition(Number(event.target.value))}/><p role="status">{inspected===null?'가까운 작품':'정면 감상'}: {films[inspected??active].title}{reduced?' · 동작 줄이기: 즉시 이동':''}</p><button className="walk-look" onClick={()=>inspected===null?inspect(active):stepBack()}>{inspected===null?"선택 작품 정면으로 보기 ↗":"통로 시점으로 돌아가기"}</button></div></>;
}

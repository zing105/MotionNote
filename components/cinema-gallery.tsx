"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import GalleryNav from "./gallery-nav";
import DemoViewport from "./demo-viewport";
import { useReduced } from "./labs/use-reduced";
import { films, type Film } from "../lib/films";
const CinemaRoom = dynamic(() => import("./cinema-room"), { ssr: false, loading: () => <div className="film-space film-walk" role="status">전시실 준비 중…</div> });

export default function CinemaGallery() {
  const [collection, setCollection] = useState("전체");
  const [view, setView] = useState<"space" | "list">("space");
  const [position, setPosition] = useState(0);
  const active = Math.round(position);
  const setActive = (value: number) => setPosition(value);
  const [reduce, setReduce] = useState(false);
  const [detail, setDetail] = useState<Film | null>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const reduced = useReduced() || reduce;
  const visibleFilms = useMemo(() => films.filter(film => collection === "전체" || film.collection === collection), [collection]);
  const selected = visibleFilms[active] ?? visibleFilms[0];
  const dialog = useRef<HTMLDialogElement>(null);
  function move(delta: number) { setPosition(old => Math.max(0, Math.min(visibleFilms.length - 1, Math.round(old) + delta))); }
  function open(film: Film) { setDetail(film); setImageIndex(0); }
  useEffect(() => {
    if (detail && dialog.current && !dialog.current.open) dialog.current.showModal();
    if (!detail && dialog.current?.open) dialog.current.close();
  }, [detail]);

  return <main className="scenes-page cinema-page"><header className="scenes-header"><Link href="/motion">← 모션 노트 갤러리</Link><span>A ROOM FOR MOVING PICTURES</span><span>CINEMA NOTE</span></header><GalleryNav />
    <div className="scenes-intro"><span className="scene-kicker">이미지를 지나, 한 편의 영화로</span><h1>영화가 걸린 방<span>.</span></h1><p>포스터 사이를 걷고, 마음에 남은 장면을 가까이.<br/>실제 포스터와 스틸로 쉽게 교체할 수 있는 가상 작품 샘플입니다.</p></div>
    <DemoViewport activeKey={0}><section className="art-scene cinema-gallery" aria-label="영화 이미지 갤러리"><div className="cinema-toolbar"><div className="cinema-collections" role="group" aria-label="영화 컬렉션">{["전체", "도시의 밤", "낯선 풍경", "우리의 시간"].map(value => <button key={value} aria-pressed={collection === value} onClick={() => { setCollection(value); setActive(0); }}>{value}</button>)}</div><div className="cinema-view" role="group" aria-label="영화 보기 방식"><button aria-pressed={view === "space"} onClick={() => setView("space")}>공간 보기</button><button aria-pressed={view === "list"} onClick={() => setView("list")}>목록 보기</button></div></div>
      {view === "space" ? <CinemaRoom key={collection} films={visibleFilms} position={position} onPosition={setPosition} reduced={reduced} onOpen={open}/> : <div className="film-list" aria-label="영화 목록">{visibleFilms.map((film, index) => <button key={film.id} onClick={() => { setActive(index); open(film); }}><span>{String(index + 1).padStart(2, "0")}</span><img src={film.poster} alt={film.posterAlt} /><span><strong>{film.title}</strong><small>{film.englishTitle}</small></span><span>{film.collection}</span><span>{film.runtime} ↗</span></button>)}</div>}
      <div className="cinema-controls"><div className="cinema-navigation"><button aria-label="이전 영화" disabled={position<=0} onClick={() => move(-1)}>←</button><button onClick={() => open(selected)}>선택한 영화 자세히 보기 ↗</button><button aria-label="다음 영화" disabled={position>=visibleFilms.length-1} onClick={() => move(1)}>→</button></div><label><input type="checkbox" checked={reduce} onChange={event => setReduce(event.target.checked)} /> 동작 줄이기</label><p>작품 위에서 휠 / 좌우 드래그·스와이프 / 방향키·Home·End / 포스터를 눌러 가까이 보기 · 처음과 끝에서는 페이지 스크롤</p></div>
    </section></DemoViewport>
    <div className="cinema-notes"><p>샘플은 실제 개봉작이 아닌 가상 영화입니다. 스틸은 분위기 확인용 풍경 사진이며 실제 영화 장면이 아닙니다.</p><p><a href="https://shutabug.com/" target="_blank" rel="noreferrer">탐색 구조 참고: Shutabug ↗</a> · 로컬 자료 교체: <code>lib/films.ts</code>와 <code>public/film-gallery/</code></p></div>
    <dialog ref={dialog} className="film-dialog" aria-labelledby="film-detail-title" onCancel={() => setDetail(null)} onClose={() => setDetail(null)} onClick={event => { if (event.target === event.currentTarget) setDetail(null); }}>
      {detail && <div className="film-detail"><button className="film-close" aria-label="영화 상세 닫기" onClick={() => setDetail(null)}>닫기 ✕</button><div className={`film-detail-image ${imageIndex === 0 ? "is-poster" : "is-still"}`}><img src={imageIndex === 0 ? detail.poster : detail.stills[imageIndex - 1].src} alt={imageIndex === 0 ? detail.posterAlt : detail.stills[imageIndex - 1].alt} /></div><div className="film-detail-copy"><span>{detail.collection} / SAMPLE FILM</span><h2 id="film-detail-title">{detail.title}</h2><p className="film-english">{detail.englishTitle}</p><p className="film-facts">{detail.year} · {detail.runtime} · {detail.director}</p><p>{detail.synopsis}</p><div className="film-image-tabs" role="group" aria-label="영화 이미지 선택">{["포스터", ...detail.stills.map((_, index) => `스틸 ${index + 1}`)].map((label, index) => <button key={label} aria-pressed={imageIndex === index} onClick={() => setImageIndex(index)}>{label}</button>)}</div><small>가상 작품 · 실제 영화와 무관한 샘플 이미지<br/>Esc 또는 닫기 버튼으로 갤러리에 돌아갑니다.</small></div></div>}
    </dialog>
  </main>;
}

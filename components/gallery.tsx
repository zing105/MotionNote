"use client";

import { useState } from "react";
import { examples, type Category } from "../lib/examples";
import { demos } from "./demos";
import LibraryLab from "./library-lab";
import GalleryNav from "./gallery-nav";

export default function Gallery() {
  const [category, setCategory] = useState<Category | "전체">("전체");
  const [query, setQuery] = useState("");
  const [guide, setGuide] = useState(false);
  const filtered = examples.filter(item => (category === "전체" || item.category === category) && `${item.title} ${item.description} ${item.tags.join(" ")}`.includes(query.trim()));
  return <div className="app-shell">
    <aside className="sidebar"><a href="/" className="brand"><span className="brand-icon">m<span>↗</span></span>모션 노트<span className="brand-dot">.</span></a><div className="sidebar-label">WORKSPACE</div><div className="sidebar-menu"><GalleryNav sidebar homeActive={!guide} onHome={()=>setGuide(false)}/><button className={guide ? "nav-item active" : "nav-item"} onClick={() => setGuide(true)}><span>▤</span> 이용 가이드 <span className="nav-arrow">↗</span></button></div><div className="sidebar-note"><span className="note-symbol">✳</span><strong>작은 움직임, 더 나은 경험.</strong><p>직접 눌러보고 발견하며<br/>다음 아이디어를 찾아보세요.</p><span className="note-line" /></div><div className="sidebar-footer"><span className="status-dot"/> 함께 만드는 라이브러리 <span>v.01</span></div></aside>
    <main><header className="topbar"><div><span className="breadcrumb">라이브러리</span><span className="slash">/</span>{guide ? "이용 가이드" : "인터랙션 갤러리"}</div><span className="topbar-right">기획과 디자인 사이, 영감이 필요한 순간 <span>✦</span></span></header>
      <div className="content"><div className="eyebrow"><span/> INTERACTION LIBRARY</div><div className="page-heading"><div><h1>{guide ? "함께 채우는 모션 노트" : <>생각을 움직이는<br className="mobile-break"/> 작은 인터랙션<span>.</span></>}</h1><p>{guide ? "직접 경험하고, 맥락을 이해하고, 새로운 예시를 더해보세요." : "기획자와 디자이너를 위한 인터랙션 갤러리. 직접 만져보며 다음 화면의 힌트를 발견하세요."}</p></div><span className="heading-art" aria-hidden="true">✳</span></div>
      {guide ? <section className="guide"><div><span>01 / EXPLORE</span><h2>클릭하고, 바꾸고, 비교하세요.</h2><p>카드 안의 예시는 모두 직접 조작할 수 있습니다. 카테고리와 검색으로 필요한 패턴을 찾고, ‘활용 노트’를 펼쳐 사용 맥락을 확인하세요.</p></div><div><span>02 / CONTRIBUTE</span><h2>새로운 예시를 추가하는 방법</h2><p><code>lib/examples.ts</code>에 제목, 설명, 카테고리, 활용 노트를 추가하세요. <code>DemoKind</code>에 새 id를 넣고 <code>components/demos.tsx</code>의 <code>demos</code>에 같은 id로 컴포넌트를 등록하면 갤러리에 나타납니다.</p></div><div><span>03 / DESIGN WITH CARE</span><h2>누구에게나 편안한 움직임</h2><p>키보드 조작과 명확한 상태 안내를 함께 설계하세요. 이 갤러리는 기기의 ‘동작 줄이기’ 설정을 존중합니다. 데모의 상태는 현재 화면에서만 유지됩니다.</p></div><button className="save-button" onClick={() => setGuide(false)}>갤러리 둘러보기 ↗</button></section> : <>
        <LibraryLab />
        <h2 className="basic-heading">기본 인터랙션 <span>작은 패턴부터 살펴보세요</span></h2>
        <section className="collection-bar" aria-label="갤러리 필터"><div className="filters">{(["전체", "피드백", "탐색", "입력"] as const).map(value => <button key={value} className={value === category ? "selected" : ""} aria-pressed={value === category} onClick={() => setCategory(value)}>{value}{value === "전체" && <span>{examples.length}</span>}</button>)}</div><label className="search"><span aria-hidden="true">⌕</span><input aria-label="인터랙션 검색" value={query} onChange={e => setQuery(e.target.value)} placeholder="어떤 인터랙션을 찾으세요?"/><kbd>검색</kbd></label></section>
        <div className="results-line"><p>작은 디테일에서 시작하는 좋은 경험 <span>{filtered.length}</span></p><span>✥ &nbsp; 모든 예시는 직접 조작할 수 있어요</span></div>
        <section className="gallery-grid" aria-label="인터랙션 예시" aria-live="polite">{filtered.map(item => { const Demo = demos[item.id]; return <article className="example-card" key={item.id}><div className={`demo-stage stage-${item.id}`}><span className="stage-number">{item.number}</span><span className="interactive-badge"><span/> LIVE</span><Demo/></div><div className="card-content"><div className="card-category">{item.category}<span>↗</span></div><h2>{item.title}</h2><p>{item.description}</p><div className="tags">{item.tags.map(tag => <span key={tag}># {tag}</span>)}</div><details className="usage-note"><summary>활용 노트 <span>＋</span></summary><p>{item.note}</p></details></div></article>; })}</section>
        {filtered.length === 0 && <div className="empty-state"><span>⌕</span><h2>아직 일치하는 인터랙션이 없어요</h2><p>다른 키워드나 카테고리로 찾아보세요.</p><button onClick={() => { setQuery(""); setCategory("전체"); }}>전체 예시 보기 ↗</button></div>}
      </>}
      <footer className="page-footer"><span>좋은 경험은 작은 반응에서 시작됩니다.</span><span>MOTION NOTE © 2026</span></footer></div>
    </main>
  </div>;
}

"use client";
import {useEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import GalleryNav from './gallery-nav';
import {useReduced} from './labs/use-reduced';

const pages=[
 {label:'행사 소개',sub:'ABOUT THE NIGHT',title:'밤의 서가',description:'책과 빛, 그리고 느린 대화. 작은 전시장에 모여 한 페이지를 오래 바라보는 가상의 저녁 행사입니다.'},
 {label:'프로그램',sub:'WHAT TO EXPECT',title:'하루의 프로그램',description:'관심 있는 시간에 들러도 좋아요. 모든 프로그램은 같은 층에서 이어집니다.'},
 {label:'공간 안내',sub:'FIND YOUR PLACE',title:'공간을 만나는 방법',description:'입구에서 전시실, 작은 서가와 휴식 공간까지. 길을 한눈에 살펴보세요.'},
 {label:'관람 도움',sub:'A WARM WELCOME',title:'편안한 관람을 위해',description:'각자의 속도로 머물 수 있도록 준비한 관람 안내입니다.'},
];
function LibraryDrawing(){return <svg className="drawer-drawing" viewBox="0 0 500 350" fill="none" aria-hidden="true"><ellipse cx="250" cy="302" rx="178" ry="23" fill="#462a3520"/><path d="M72 292V108L234 38l190 72v182H72z" fill="#e6b883" stroke="#65394b" strokeWidth="2"/><path d="M234 38v254M72 108l162 72 190-70" stroke="#65394b" strokeWidth="2"/><path d="M99 142l109 46v77l-109-42z" fill="#422c3b"/><path d="M260 190l137-51v108l-137 43z" fill="#f6e9c9" stroke="#65394b" strokeWidth="2"/>{[0,1,2,3,4,5].map((n)=><g key={n}><path d={`M${107+n*16} ${161+n*6.5}v53l10 4v-53z`} fill={n%2?'#dba76a':'#d3c4a0'}/><path d={`M${268+n*20} ${197-n*7.4}v64l13-4v-65z`} fill={n%2?'#a1675f':'#7d846a'}/></g>)}<path d="M72 292l162 40 190-40H72z" fill="#c2896a" stroke="#65394b" strokeWidth="2"/><path d="M201 102l35-16 37 16-38 18z" fill="#f5dc96" stroke="#65394b" strokeWidth="2"/><path d="M235 87V56" stroke="#65394b" strokeWidth="2"/><path d="M224 116l-28 93 83-5-37-88" fill="#ffefb04d"/><path d="M177 274l58-22 59 19-59 23z" fill="#f2d8ad" stroke="#65394b" strokeWidth="2"/><path d="M206 263l29-11 28 9-29 11z" fill="#f8f0dc" stroke="#65394b"/><path d="M235 294v29" stroke="#65394b" strokeWidth="3"/></svg>;}
export default function EventDrawer(){
 const [open,setOpen]=useState(false),[active,setActive]=useState(0),[small,setSmall]=useState(false),[force,setForce]=useState(false);const reduced=useReduced()||force;
 const nav=useRef<HTMLElement>(null),panel=useRef<HTMLDivElement>(null),sheet=useRef<HTMLDivElement>(null),handle=useRef<HTMLButtonElement>(null),heading=useRef<HTMLHeadingElement>(null),motion=useRef<{drop:gsap.core.Timeline;contents:gsap.core.Timeline}|null>(null),closing=useRef<gsap.core.Tween|null>(null),openNow=useRef(open),focusFrame=useRef(0);openNow.current=open;
 useEffect(()=>{const mq=window.matchMedia('(max-width:700px)');const update=()=>setSmall(mq.matches);update();mq.addEventListener('change',update);return()=>mq.removeEventListener('change',update);},[]);
 function close(restore=true){setOpen(false);if(restore)handle.current?.focus({preventScroll:true});}
 useEffect(()=>{if(!open)return;const key=(e:KeyboardEvent)=>{if(e.key==='Escape'){e.preventDefault();close();}};const away=(e:PointerEvent)=>{if(!nav.current?.contains(e.target as Node))close(false);};document.addEventListener('keydown',key);document.addEventListener('pointerdown',away);return()=>{document.removeEventListener('keydown',key);document.removeEventListener('pointerdown',away);};},[open]);
 useEffect(()=>{
  if(!panel.current||!sheet.current||!nav.current)return;
  const p=panel.current,s=sheet.current;closing.current?.kill();motion.current=null;
  const ctx=gsap.context(()=>{
   gsap.set([p,s],{clearProps:'width,height,transform'});
   if(reduced)return;
   const drop=gsap.timeline({paused:true,onComplete:()=>{if(openNow.current)s.querySelector<HTMLButtonElement>('button')?.focus({preventScroll:true});}});
   drop.fromTo(p,small?{width:0}:{height:0},small?{width:()=>s.offsetWidth,duration:.7,ease:'back.out(1.9)'}:{height:()=>s.offsetHeight,duration:.7,ease:'back.out(1.9)'},0);
   drop.fromTo(s,small?{xPercent:100}:{yPercent:-100},{xPercent:0,yPercent:0,duration:.7,ease:'back.out(1.9)'},0);
   const contents=gsap.timeline({paused:true});
   s.querySelectorAll('.drawer-menu-item').forEach((item,i)=>{const at=.28+.16*i;contents.fromTo(item.querySelector('.drawer-menu-rule'),{scaleX:0},{scaleX:1,duration:.6,ease:'power2.out'},at);contents.fromTo(item.querySelectorAll('.drawer-menu-word'),{yPercent:110},{yPercent:0,duration:.6,ease:'power3.out'},at+.1);contents.fromTo(item.querySelector('.drawer-menu-arrow'),{scale:0},{scale:1,duration:.5,ease:'back.out(2.2)'},at+.26);});
   motion.current={drop,contents};if(openNow.current){drop.progress(1);contents.progress(1);}
  },nav);
  const observer=new ResizeObserver(()=>{const drop=motion.current?.drop;if(drop){const progress=drop.progress();drop.invalidate().progress(progress,true);}});observer.observe(s);
  return()=>{observer.disconnect();closing.current?.kill();motion.current=null;ctx.revert();};
 },[small,reduced]);
 useEffect(()=>{
  const p=panel.current,s=sheet.current;if(!p||!s)return;closing.current?.kill();
  if(reduced){gsap.set(p,{height:small?'auto':open?s.offsetHeight:0,width:small?(open?s.offsetWidth:0):s.offsetWidth});gsap.set(s,{xPercent:0,yPercent:0});const id=open?requestAnimationFrame(()=>s.querySelector<HTMLButtonElement>('button')?.focus({preventScroll:true})):0;return()=>cancelAnimationFrame(id);}
  const timelines=motion.current;if(!timelines)return;
  if(open){timelines.drop.play();timelines.contents.play();}
  else{timelines.contents.pause();if(timelines.drop.time()>0)closing.current=timelines.drop.tweenTo(0,{duration:.85,ease:'power2.inOut',onComplete:()=>timelines.contents.pause(0)});else timelines.contents.pause(0);}
 },[open,small,reduced]);
 useEffect(()=>()=>cancelAnimationFrame(focusFrame.current),[]);
 function choose(index:number){setActive(index);close(false);focusFrame.current=requestAnimationFrame(()=>heading.current?.focus({preventScroll:true}));}
 const current=pages[active];
 return <main className="drawer-page"><GalleryNav/><header className="drawer-page-header"><div><span>INTERACTION STUDY / USEFUL NAVIGATION</span><h1>행사 안내 서랍</h1><p>우측 손잡이를 눌러 안내를 꺼내 보세요. 항목을 고르면 해당 내용으로 이동합니다.</p></div><label><input type="checkbox" checked={force} onChange={e=>setForce(e.target.checked)}/> 동작 줄이기</label></header>
 <section className="drawer-stage" aria-label="가상 행사 밤의 서가 안내"><div className="drawer-masthead"><span>NOTE AFTER HOURS</span><span>2026 / FICTIONAL EVENT</span></div>
 <nav className="drawer-nav" ref={nav} aria-label="행사 안내" data-open={open}>
  <div className="drawer-panel" ref={panel} id="event-drawer-panel" aria-hidden={!open} inert={!open}><div className="drawer-sheet" ref={sheet}><div className="drawer-sheet-label">A LITTLE GUIDE TO YOUR NIGHT</div><ul>{pages.map((page,i)=><li key={page.label} className="drawer-menu-item"><span className="drawer-menu-rule"/><button onClick={()=>choose(i)} tabIndex={open?0:-1} aria-current={active===i?'page':undefined}><span className="drawer-menu-number">0{i+1}</span><span className="drawer-menu-clip"><span className="drawer-menu-word">{page.label}</span></span><span className="drawer-menu-arrow">↗</span></button></li>)}</ul><span className="drawer-sheet-note">Esc 또는 안내 바깥을 눌러 닫기</span></div></div>
  <button className="drawer-handle" ref={handle} aria-label={open?'행사 안내 닫기':'행사 안내 펼치기'} aria-controls="event-drawer-panel" aria-expanded={open} onClick={()=>setOpen(v=>!v)} onKeyDown={e=>{if(e.key==='ArrowDown'&&!open){e.preventDefault();setOpen(true);}}}><span>{open?'닫기':'안내 꺼내기'}</span><strong aria-hidden="true">{open?'↑':'↓'}</strong></button>
 </nav>
 <div className="drawer-content" data-section={active}><div className="drawer-main-copy"><span className="drawer-section-kicker">0{active+1} / {current.sub}</span><h2 ref={heading} tabIndex={-1}>{current.title}</h2><p>{current.description}</p>
 {active===0?<><div className="drawer-facts"><span>2026. 12. 12 SAT</span><span>17:00—21:00</span><span>노트 전시장 · 가상 공간</span></div><button className="drawer-content-action" onClick={()=>setOpen(true)}>오늘의 프로그램 확인하기 <span>↗</span></button></>:active===1?<ol className="drawer-program">{[['17:00','열리는 서가','종이의 질감을 살펴보는 작은 전시'],['18:00','한 페이지의 대화','서로 다른 문장을 함께 읽는 시간'],['19:30','빛을 접는 워크숍','종이와 빛으로 작은 오브제 만들기']].map(([time,title,text])=><li key={time}><time>{time}</time><div><strong>{title}</strong><p>{text}</p></div></li>)}</ol>:active===2?<div className="drawer-space-notes"><p><strong>한 층에서 이어지는 네 공간</strong><br/>입구 → 전시실 → 서가 → 휴식 공간 순서로 자유롭게 둘러보세요.</p><p>이 도면과 장소는 인터랙션 체험을 위한 가상 자료입니다.</p></div>:<dl className="drawer-access"><div><dt>천천히 머물기</dt><dd>중간에 쉬었다가 다시 관람할 수 있어요.</dd></div><div><dt>이동 동선</dt><dd>가상의 공간은 계단 없이 한 층으로 구성했어요.</dd></div><div><dt>사진과 소리</dt><dd>플래시 없이 촬영하고, 대화는 작은 목소리로 나눠요.</dd></div></dl>}
 </div><div className="drawer-art">{active===2?<svg className="drawer-floorplan" viewBox="0 0 420 350" aria-label="입구와 전시실, 서가, 휴식 공간의 가상 배치도" role="img"><path d="M35 45h350v260H35z" fill="#f2dfb8" stroke="#65394b" strokeWidth="2"/><path d="M230 45v175h155M35 220h120v85" fill="none" stroke="#65394b" strokeWidth="2"/><path d="M92 280V165h60l130-20" fill="none" stroke="#ae6853" strokeWidth="3" strokeDasharray="4 6"/>{[['입구',92,278],['전시실',130,128],['작은 서가',300,132],['휴식 공간',285,267]].map(([text,x,y])=><text key={text} x={x} y={y} textAnchor="middle" fill="#65394b" fontSize="16">{text}</text>)}</svg>:<LibraryDrawing/>}<span className="drawer-art-caption">BOOKS, LIGHT & A SLOW CONVERSATION</span></div></div><div className="drawer-stage-footer"><span>밤의 서가 / NOTE EXHIBITION</span><span>가상 행사 안내 · 실제 예약은 받지 않습니다.</span></div></section><footer className="drawer-footer"><p>Sweet Tape의 손잡이 메뉴와 화면 크기에 따른 펼침 방향을 연구한 독립 안내 화면</p><a href="https://www.awwwards.com/sites/sweet-tape" target="_blank" rel="noreferrer">공식 평가 7.36 ↗</a><a href="https://sweet-tape.com/" target="_blank" rel="noreferrer">원본 체험 ↗</a></footer></main>;
}

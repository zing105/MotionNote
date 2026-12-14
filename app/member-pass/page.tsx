"use client";
import { useEffect, useRef, useState } from "react";
import GalleryNav from "../../components/gallery-nav";
import "./pass.css";

export default function MemberPass() {
  const [annual, setAnnual] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [systemQuiet, setSystemQuiet] = useState(false);
  const [amount, setAmount] = useState(15000);
  const value = useRef(15000);
  const frame = useRef(0);
  const reduced = quiet || systemQuiet;
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setSystemQuiet(query.matches);
    update(); query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    cancelAnimationFrame(frame.current);
    const from = value.current, to = annual ? 10000 : 15000;
    if (reduced) { value.current = to; setAmount(to); return; }
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1100);
      value.current = from + (to - from) * (1 - (1 - t) ** 3);
      setAmount(Math.round(value.current));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [annual, reduced]);
  return <main className="pass-page" data-annual={annual} data-reduced={reduced}>
    <GalleryNav />
    <header className="pass-heading"><span>MEMBERSHIP / MOTION NOTE 08</span><h1>나의 속도로,<br />오래 읽는 시간.</h1><p>한 달의 발견부터 일 년의 습관까지.<br />읽는 리듬에 맞춰 이용권을 골라 보세요.</p></header>
    <section className="pass-card" aria-labelledby="pass-title">
      <div className="pass-label">느린 서재 <span>가상 이용권</span></div>
      <h2 id="pass-title">당신의 읽는 생활</h2>
      <fieldset className="pass-switch"><legend className="pass-sr">청구 주기</legend><span className="pass-marker" aria-hidden="true" />
        {[false,true].map((year) => <label key={String(year)}><input type="radio" name="billing" value={year?'year':'month'} checked={annual===year} onChange={()=>setAnnual(year)} /><span>{year?'연간':'월간'}{year&&<small>−33%</small>}</span></label>)}
      </fieldset>
      <div className="pass-price" aria-hidden="true"><strong>{amount.toLocaleString('ko-KR')}</strong><span>원 / 월</span></div>
      <div className="pass-note" aria-hidden="true"><span className="pass-note-month">매월 15,000원씩 청구해요.</span><span className="pass-note-year">연 120,000원을 한 번에 청구해요.</span></div>
      <p className="pass-sr" role="status">{annual?'연간 이용권, 월 환산 10,000원, 연 120,000원 일시 청구':'월간 이용권, 월 15,000원 청구'}</p>
      <ul><li>모든 읽을거리와 오디오 에세이</li><li>나만의 문장 보관함</li><li>매주 도착하는 새로운 이야기</li></ul>
      <p className="pass-demo">전환을 살펴보는 예시입니다. 결제되지 않습니다.</p>
    </section>
    <label className="pass-reduce"><input type="checkbox" checked={quiet} onChange={e=>setQuiet(e.target.checked)} /> 동작 줄이기{systemQuiet?' · 시스템 설정 적용 중':''}</label>
    <footer className="pass-footer"><p>주기를 빠르게 바꿔 보세요. 금액과 안내가 현재 위치에서 되돌아옵니다.</p><a href="https://www.awwwards.com/sites/premotio">premotio · 공식 종합 7.67/10 ↗</a><a href="https://premotio.com/">원본 보기 ↗</a></footer>
  </main>;
}

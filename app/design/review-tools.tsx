"use client";
import { useRef, useState } from "react";
import "./review-tools.css";

export default function ReviewTools(){
  const [checked,setChecked]=useState<boolean[]>([false,false,false]);
  const checks=useRef<(HTMLInputElement|null)[]>([]);
  const [inspected,setInspected]=useState(false);
  const [date,setDate]=useState("2026-12-31T18:00");
  const [zone,setZone]=useState("America/New_York");
  const [density,setDensity]=useState("comfortable");
  const labels=["원본 파일 확인","사용 권한 확인","최종 문안 확인"];
  const missing=checked.filter(v=>!v).length;
  const stamp=new Date(`${date}:00+09:00`);
  const valid=Boolean(date)&&Number.isFinite(stamp.getTime());
  const parts=valid?new Intl.DateTimeFormat("en-GB",{timeZone:zone,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(stamp):[];
  const value=(type:string)=>parts.find(part=>part.type===type)?.value;
  const formatted=valid?`${value("year")}년 ${value("month")}월 ${value("day")}일 ${value("hour")}:${value("minute")}`:"서울 날짜와 시간을 입력하세요.";
  return <section className="review-tools" aria-labelledby="review-tools-heading"><h2 id="review-tools-heading">빠뜨리지 않고, 함께 확인하기</h2><p>12월 31일 · 점검 위치로 이동하고, 시간대를 맞추고, 읽기 간격을 조절합니다. 설정은 이 화면 안에서만 유지됩니다.</p>
    <article className="review-check"><div><h3>미완료 항목으로 이동</h3><p>빠진 항목의 개수를 확인한 뒤 첫 미완료 체크박스로 바로 이동합니다. 완료 항목은 건너뜁니다.</p><button className="review-jump" disabled={!missing} onClick={()=>{setInspected(true);checks.current[checked.findIndex(v=>!v)]?.focus();}}>남은 {missing}개 확인하기 <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button><p role="status">{missing?`${inspected?"확인이 필요한":"아직 확인하지 않은"} 항목 ${missing}개` : "모든 항목을 확인했습니다."}</p></div><fieldset><legend>전달 전 점검</legend>{labels.map((label,i)=><label key={label}><input ref={el=>{checks.current[i]=el}} type="checkbox" checked={checked[i]} onChange={e=>setChecked(v=>v.map((x,j)=>j===i?e.target.checked:x))}/><span>{label}</span><small>{checked[i]?"확인 완료":"미완료"}</small></label>)}</fieldset></article>
    <article className="review-time"><div><h3>같은 회의, 다른 시간대</h3><p>서울의 회의 시각을 상대 지역의 날짜와 시각으로 바꿉니다. 날짜에 따른 서머타임도 반영합니다.</p></div><div className="review-time-fields"><label htmlFor="review-seoul">서울 날짜와 시각</label><input id="review-seoul" type="datetime-local" value={date} aria-invalid={!valid} aria-describedby="review-local-time" onChange={e=>setDate(e.target.value)}/><label htmlFor="review-zone">상대 지역</label><select id="review-zone" value={zone} onChange={e=>setZone(e.target.value)}><option value="America/New_York">뉴욕</option><option value="Europe/London">런던</option><option value="Asia/Tokyo">도쿄</option></select><output id="review-local-time" aria-live="polite">{formatted}</output></div></article>
    <article className="review-density"><div className="review-density-heading"><div><h3>검토표 읽기 간격</h3><p>내용과 열을 유지하면서 행 높이만 바꿉니다.</p></div><fieldset><legend>행 간격</legend><label><input name="review-density" type="radio" value="compact" checked={density==="compact"} onChange={()=>setDensity("compact")}/> 촘촘하게</label><label><input name="review-density" type="radio" value="comfortable" checked={density==="comfortable"} onChange={()=>setDensity("comfortable")}/> 여유롭게</label></fieldset></div><table data-density={density}><caption>전달 자료 3개</caption><thead><tr><th scope="col">자료</th><th scope="col">담당</th><th scope="col">상태</th></tr></thead><tbody>{[["소개 문안","민서","검토 중"],["표지 시안","지우","확인 완료"],["이미지 목록","도윤","검토 중"]].map(row=><tr key={row[0]}>{row.map((cell,i)=>i===0?<th scope="row" key={cell}>{cell}</th>:<td key={cell}>{cell}</td>)}</tr>)}</tbody></table><p role="status">{density==="compact"?"촘촘한 간격 · 행 높이 36px":"여유로운 간격 · 행 높이 56px"}</p></article>
  </section>;
}

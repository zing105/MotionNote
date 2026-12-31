"use client";
import {useState} from "react";
import "./production-tools.css";
export default function ProductionTools(){
 const [print,setPrint]=useState(false),[mm,setMm]=useState("210"),[time,setTime]=useState("09:00"),[saved,setSaved]=useState("");
 const value=Number(mm),valid=mm.trim()!==""&&Number.isFinite(value)&&value>0&&value<=10000;
 return <section className="production-tools"><h2>제작과 전달 준비</h2><p>현재 기기에서만 동작하는 실무 예시입니다.</p>
 <article><h3>인쇄 대화상자 열기</h3><p>이 화면을 종이 또는 PDF로 출력합니다. 저장 위치와 프린터는 브라우저에서 선택하세요.</p><button onClick={()=>{setPrint(true);window.print();}}>화면 인쇄하기</button><p role="status">{print?"인쇄 대화상자를 요청했습니다. 실제 출력 여부는 브라우저에서 확인하세요.":"인쇄할 내용을 먼저 확인하세요."}</p></article>
 <article><h3>제작 치수 변환</h3><p>인쇄물의 밀리미터 치수를 인치로 환산합니다.</p><label htmlFor="production-mm">길이 (mm)</label><input id="production-mm" type="text" inputMode="decimal" value={mm} aria-invalid={!valid} aria-describedby="production-result" onChange={e=>setMm(e.target.value)}/><p id="production-result" role="status">{valid?`${value} mm = ${(value/25.4).toFixed(3)} in`:"0보다 크고 10,000 이하인 길이를 입력하세요."}</p></article>
 <article><h3>매일 확인할 시간</h3><p>팀 검토 시간을 정하는 로컬 예시입니다. 실제 알림은 전송되지 않습니다.</p><form onSubmit={e=>{e.preventDefault();setSaved(time);}}><label htmlFor="production-time">검토 시간</label><input id="production-time" type="time" required value={time} onChange={e=>setTime(e.target.value)}/><button disabled={!time||saved===time}>시간 적용</button></form><p role="status">{saved?`매일 ${saved} 검토로 설정했습니다. (이 화면에서만 유지)`:"아직 적용하지 않았습니다."}</p></article>
 <p>참고: <a href="https://design-system.service.gov.uk/components/button/">GOV.UK 버튼</a> · <a href="https://carbondesignsystem.com/components/number-input/usage/">Carbon 숫자 입력</a> · <a href="https://m3.material.io/components/time-pickers/overview">Material 시간 선택</a></p></section>;
}

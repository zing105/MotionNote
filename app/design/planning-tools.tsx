"use client";
import { useState } from "react";
import "./planning-tools.css";

export default function PlanningTools() {
  const [scope, setScope] = useState("진행 중");
  const [download, setDownload] = useState("");
  const [amount, setAmount] = useState("150000");
  const [checked, setChecked] = useState(false);
  const [tasks, setTasks] = useState(["요구사항 확인", "시안 검토", "개발 전달"]);
  const [notice, setNotice] = useState("위아래 버튼으로 실행 순서를 바꾸세요.");
  const valid = /^\d+$/.test(amount) && Number(amount) <= 1000000000;
  function exportConditions() {
    const url = URL.createObjectURL(new Blob([JSON.stringify({ status: scope, currency: "KRW", budget: valid ? Number(amount) : null, tasks }, null, 2)], { type: "application/json" }));
    const anchor = document.createElement("a");
    anchor.href = url; anchor.download = "project-conditions.json"; anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setDownload("현재 상태·예산·작업 순서를 project-conditions.json 파일로 내려받도록 요청했어요.");
  }
  function move(index: number, direction: number) {
    const next = [...tasks]; const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setTasks(next); setNotice(`${tasks[index]}을 ${target + 1}번째로 옮겼어요.`);
  }
  return <section className="planning-tools" aria-labelledby="planning-title">
    <h2 id="planning-title">조건을 보관하고 작업을 준비하기</h2>
    <article><h3>현재 조건 내려받기</h3><p>선택한 상태와 아래 예산·작업 순서를 JSON 파일로 보관합니다. 서버로 전송하지 않습니다.</p>
      <label htmlFor="export-scope">작업 상태</label><select id="export-scope" value={scope} onChange={e => { setScope(e.target.value); setDownload(""); }}><option>진행 중</option><option>검토 대기</option><option>완료</option></select>
      <button disabled={!valid} onClick={exportConditions}>현재 조건 JSON 다운로드</button><p role="status">{download || (valid ? "내려받을 준비가 되었어요." : "올바른 예산을 입력하면 내려받을 수 있어요.")}</p>
    </article>
    <article><h3>원화 예산 입력</h3><p>0원부터 10억 원까지 정수로 입력하세요. 쉼표는 자동으로 정리합니다.</p>
      <label htmlFor="project-budget">예산 금액</label><div className="budget-field"><input id="project-budget" inputMode="numeric" value={amount} aria-invalid={checked && !valid} aria-describedby="budget-help" onBlur={() => setChecked(true)} onChange={e => { setAmount(e.target.value.replaceAll(",", "")); setDownload(""); }}/><span>원</span></div>
      <p id="budget-help" role="status">{valid ? `${Number(amount).toLocaleString("ko-KR")}원 · ${Number(amount) / 10000}만 원` : "숫자로 0~1,000,000,000원을 입력하세요. 소수·음수·문자는 사용할 수 없어요."}</p>
    </article>
    <article><h3>작업 순서 편집</h3><p>우선할 작업을 위로 옮기세요. 이름과 현재 위치가 함께 표시됩니다.</p><ol>{tasks.map((task, index) => <li key={task}><span>{task}</span><div><button aria-label={`${task} 위로 이동`} disabled={index === 0} onClick={() => move(index, -1)}>위로</button><button aria-label={`${task} 아래로 이동`} disabled={index === tasks.length - 1} onClick={() => move(index, 1)}>아래로</button></div></li>)}</ol><p role="status">{notice}</p></article>
  </section>;
}

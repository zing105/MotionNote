"use client";

import { useEffect, useRef, useState } from "react";
import "./revision-tools.css";

const initialCopy = "봄 전시 안내문을 확인하세요. 봄 전시의 접수는 금요일까지입니다.";
const columns = [{ key: "owner", label: "담당" }, { key: "due", label: "마감" }, { key: "state", label: "상태" }] as const;
type Column = typeof columns[number]["key"];
const rows = [
  { name: "안내문 교정", owner: "민서", due: "12월 30일", state: "검토 중" },
  { name: "전시 캡션", owner: "지우", due: "12월 31일", state: "초안" },
];

export default function RevisionTools() {
  const [job, setJob] = useState<"idle" | "running" | "cancelled" | "done">("idle");
  const [progress, setProgress] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const stop = () => { if (timer.current !== null) clearInterval(timer.current); timer.current = null; };
  useEffect(() => () => { if (timer.current !== null) clearInterval(timer.current); }, []);
  const start = () => {
    stop();
    setJob("running");
    setProgress(0);
    let count = 0;
    timer.current = setInterval(() => {
      count += 1;
      setProgress(count);
      if (count === 8) { stop(); setJob("done"); }
    }, 500);
  };
  const [copy, setCopy] = useState(initialCopy);
  const [find, setFind] = useState("봄 전시");
  const [replacement, setReplacement] = useState("겨울 전시");
  const [previous, setPrevious] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const matches = find ? copy.split(find).length - 1 : 0;
  const [visible, setVisible] = useState<Column[]>(["owner", "due", "state"]);

  return <section className="revision-tools" aria-labelledby="revision-heading">
    <h2 id="revision-heading">고치고, 멈추고, 필요한 것만</h2>
    <p>12월 29일 · 반복 작업을 다루는 세 가지 도구. 예시 데이터는 이 화면 안에서만 바뀝니다.</p>
    <article className="revision-job"><div><h3>멈출 수 있는 준비 작업</h3><p>자료 8개의 준비 과정을 시연합니다. 도중에 중단하면 현재 진행률을 보존하고, 다시 시작하면 처음부터 준비합니다.</p></div>
      <div className="revision-job-control"><button className={job === "running" ? "revision-stop" : ""} onClick={() => { if (job === "running") { stop(); setJob("cancelled"); } else start(); }}>
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">{job === "running" ? <rect x="6" y="6" width="12" height="12" rx="1" /> : <path d="m8 5 11 7-11 7Z" />}</svg>
        {job === "running" ? "준비 중단" : job === "idle" ? "자료 준비 시작" : "처음부터 다시 준비"}
      </button><label htmlFor="revision-progress">준비된 자료 {progress} / 8</label><progress id="revision-progress" value={progress} max="8" /><p role="status">{job === "running" ? "준비 중입니다. 언제든 중단할 수 있어요." : job === "cancelled" ? `중단했습니다. ${progress}개까지 준비했어요.` : job === "done" ? "자료 8개를 모두 준비했어요." : "시작을 기다리고 있어요."}</p></div>
    </article>
    <article className="revision-replace"><h3>안내문에서 찾아 바꾸기</h3><p>같은 문구를 한 번에 고칩니다. 공백과 대소문자가 같은 문구만 찾으며, 빈 대체어는 찾은 문구를 지웁니다.</p>
      <label htmlFor="revision-copy">교정할 안내문</label><textarea id="revision-copy" rows={3} value={copy} onChange={event => { setCopy(event.target.value); setPrevious(null); setMessage(""); }} />
      <div className="revision-fields"><div><label htmlFor="revision-find">찾을 문구</label><input id="revision-find" value={find} onChange={event => { setFind(event.target.value); setMessage(""); }} aria-describedby="revision-matches" /></div><div><label htmlFor="revision-with">바꿀 문구</label><input id="revision-with" value={replacement} onChange={event => { setReplacement(event.target.value); setMessage(""); }} /></div></div>
      <p id="revision-matches" role="status">{find ? `${matches}곳에서 찾았습니다.` : "찾을 문구를 입력하세요."}</p>
      <div className="revision-actions"><button disabled={!matches || find === replacement} onClick={() => { setPrevious(copy); setCopy(copy.split(find).join(replacement)); setMessage(`${matches}곳을 바꿨습니다.`); }}>모두 바꾸기</button><button disabled={previous === null} onClick={() => { if (previous !== null) setCopy(previous); setPrevious(null); setMessage("바꾸기 전 문장으로 되돌렸습니다."); }}>바꾸기 되돌리기</button></div><p role="status" className="revision-result">{message || "바꾼 결과는 위 안내문에 바로 반영됩니다."}</p>
    </article>
    <article className="revision-columns"><h3>검토표에서 필요한 열만 보기</h3><p>자료명은 항상 남겨두고, 지금 필요한 정보만 골라 보세요. 숨긴 열의 데이터는 유지됩니다.</p>
      <fieldset><legend>표에 표시할 정보</legend>{columns.map(column => <label key={column.key}><input type="checkbox" checked={visible.includes(column.key)} onChange={event => setVisible(current => event.target.checked ? [...current, column.key] : current.filter(key => key !== column.key))} />{column.label}</label>)}<button disabled={visible.length === columns.length} onClick={() => setVisible(columns.map(column => column.key))}>모든 열 복원</button></fieldset>
      <div className="revision-table-wrap"><table><caption>연말 전시 검토 자료 · 예시</caption><thead><tr><th scope="col">자료명</th>{columns.filter(column => visible.includes(column.key)).map(column => <th scope="col" key={column.key}>{column.label}</th>)}</tr></thead><tbody>{rows.map(row => <tr key={row.name}><th scope="row">{row.name}</th>{columns.filter(column => visible.includes(column.key)).map(column => <td key={column.key}>{row[column.key]}</td>)}</tr>)}</tbody></table></div><p role="status">자료명과 선택 정보 {visible.length}개를 표시합니다.</p>
    </article>
    <p className="revision-sources">참고: <a href="https://docs.github.com/en/actions/how-tos/manage-workflow-runs/cancel-a-workflow-run">GitHub 작업 중단</a> · <a href="https://support.google.com/docs/answer/62754">Google Docs 찾기·바꾸기</a> · <a href="https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines">Carbon 데이터 표</a></p>
  </section>;
}

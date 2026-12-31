"use client";
import { useEffect, useRef, useState } from "react";
import "./recovery-tools.css";

export default function RecoveryTools() {
  const [request, setRequest] = useState<"idle" | "pending" | "error" | "done">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [code, setCode] = useState("");
  const [checked, setChecked] = useState(false);
  const [sort, setSort] = useState<"ascending" | "descending">("ascending");
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  function send() {
    const retry = request === "error";
    setRequest("pending");
    timer.current = setTimeout(() => setRequest(retry ? "done" : "error"), 700);
  }
  const rows = [{ name: "브랜드 안내", days: 3 }, { name: "화면 검토", days: 1 }, { name: "출시 점검", days: 7 }]
    .sort((a, b) => sort === "ascending" ? a.days - b.days : b.days - a.days);
  return <section className="recovery-tools" aria-labelledby="recovery-title">
    <h2 id="recovery-title">실패해도 이어가는 작업</h2>
    <p>요청 복구, 코드 확인, 우선순위 정렬을 직접 체험하세요. 모두 화면 안에서만 동작하는 예시입니다.</p>
    <article><h3>다시 보내기 버튼</h3><p>첫 요청은 실패하고 재시도는 성공합니다. 중복 요청은 처리 중에 차단합니다.</p>
      <button aria-busy={request === "pending"} disabled={request === "pending" || request === "done"} onClick={send}>{request === "pending" ? "요청 처리 중…" : request === "error" ? "요청 다시 보내기" : request === "done" ? "요청 완료" : "검토 요청 보내기"}</button>
      <p role="status">{request === "error" ? "연결하지 못했습니다. 입력을 유지했으니 다시 보내세요." : request === "done" ? "검토 요청이 접수되었습니다. 실제 전송은 하지 않았습니다." : request === "pending" ? "예시 응답을 기다리고 있습니다." : "검토 자료 1개가 준비되어 있습니다."}</p>
      <button disabled={request === "pending" || request === "idle"} onClick={() => setRequest("idle")}>요청 예시 초기화</button>
    </article>
    <article><h3>한 칸으로 입력하는 인증번호</h3><p>붙여넣기와 숫자 키보드를 지원합니다. 예시 번호는 123456입니다.</p>
      <form noValidate onSubmit={e => { e.preventDefault(); setChecked(true); }}>
        <label htmlFor="demo-verification">예시 인증번호 6자리</label>
        <input id="demo-verification" inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} aria-describedby="demo-code-result" aria-invalid={checked && code !== "123456"} onChange={e => { setCode(e.target.value.replace(/\D/g, "").slice(0, 6)); setChecked(false); }} />
        <button type="submit">번호 확인</button>
        <p id="demo-code-result" role="status">{checked ? code === "123456" ? "예시 번호가 일치합니다." : "번호가 일치하지 않습니다. 123456을 입력하세요." : `${code.length} / 6자리 입력`}</p>
      </form>
    </article>
    <article><h3>마감순으로 정렬하는 표</h3><p>마감 열의 버튼을 눌러 가까운 순서와 먼 순서를 바꾸세요.</p>
      <table><caption>검토 작업 3개</caption><thead><tr><th scope="col">작업</th><th scope="col" aria-sort={sort}><button onClick={() => setSort(v => v === "ascending" ? "descending" : "ascending")}>마감 · {sort === "ascending" ? "가까운 순" : "먼 순"}</button></th></tr></thead><tbody>{rows.map(row => <tr key={row.name}><th scope="row">{row.name}</th><td>{row.days}일 후</td></tr>)}</tbody></table>
      <p role="status">{sort === "ascending" ? "마감이 가까운" : "마감이 먼"} 작업부터 표시합니다.</p>
    </article>
  </section>;
}

"use client";
import { useRef, useState } from "react";

export default function WorkflowLab() {
  const tagInput = useRef<HTMLInputElement>(null);
  const [archived, setArchived] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [message, setMessage] = useState("");
  const [date, setDate] = useState("");
  const [deadline, setDeadline] = useState("");
  return <section aria-labelledby="workflow-title" className="workflow-lab">
    <h2 id="workflow-title">작업을 정리하는 작은 도구</h2>
    <p>로컬 체험용입니다. 새로고침하면 초기화됩니다.</p>
    <div className="example-grid">
      <article><h3>되돌릴 수 있는 보관</h3><p>완료한 검토서를 보관함으로 옮기세요.</p><p>디자인 검토서 · {archived ? "보관함" : "작업 목록"}</p><button aria-pressed={archived} onClick={() => setArchived(v => !v)}>{archived ? "보관 실행 취소" : "검토서 보관"}</button><p role="status">{archived ? "보관했습니다. 시간 제한 없이 실행 취소할 수 있어요." : "검토서가 작업 목록에 있습니다."}</p></article>
      <article><h3>다중 태그 입력</h3><form onSubmit={e => { e.preventDefault(); const tag = draft.trim(); if (!tag) { setMessage("태그를 입력하세요."); return; } if (tags.includes(tag)) { setMessage("이미 추가한 태그입니다."); return; } if (tags.length === 5) { setMessage("태그는 최대 5개입니다."); return; } setTags(v => [...v, tag]); setDraft(""); setMessage(`${tag} 태그를 추가했습니다.`); }}><label htmlFor="workflow-tag">분류 태그 · 최대 5개</label><input ref={tagInput} id="workflow-tag" maxLength={20} value={draft} onChange={e => setDraft(e.target.value)} /><button>태그 추가</button></form><ul>{tags.map(tag => <li key={tag}>{tag} <button aria-label={`${tag} 태그 삭제`} onClick={() => { setTags(v => v.filter(t => t !== tag)); setMessage(`${tag} 태그를 삭제했습니다.`); tagInput.current?.focus(); }}>{tag} 삭제</button></li>)}</ul><p role="status">{message || "태그를 입력하고 Enter로 추가하세요."}</p></article>
      <article><h3>마감일 예약</h3><p>검토할 날짜를 고르고 예약하거나 취소하세요.</p><form onSubmit={e => { e.preventDefault(); setDeadline(date); }}><label htmlFor="workflow-date">검토 마감일</label><input id="workflow-date" type="date" required value={date} onChange={e => setDate(e.target.value)} /><button>마감일 예약</button></form><button disabled={!deadline} onClick={() => setDeadline("")}>예약 취소</button><p role="status">{deadline ? `${deadline} 검토를 예약했습니다.` : "예약한 마감일이 없습니다."}</p></article>
    </div>
    <p>참고: <a href="https://uiverse.io/buttons?orderBy=favorites">Uiverse 인기 버튼</a> · <a href="https://www.radix-ui.com/primitives/docs/components/toggle-group">Radix 선택 상태</a></p>
  </section>;
}

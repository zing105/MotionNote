"use client";
import { useId, useRef, useState } from "react";

export function validateLines(value: string, count: number, max: number) {
  const lines = value.split("\n").map(line => line.trim());
  if (lines.length !== count) return `${count}줄을 입력해 주세요. 줄마다 하나의 문구를 사용합니다.`;
  if (lines.some(line => !line)) return "빈 줄은 적용할 수 없습니다. 모든 문구를 입력해 주세요.";
  if (lines.some(line => Array.from(line).length > max)) return `각 문구는 공백 포함 ${max}글자까지 지원합니다. 입력을 줄여 주세요.`;
  return null;
}

export default function TextEditor({ label, initialValue, help, rows = 1, validate, onApply }: {
  label: string; initialValue: string; help: string; rows?: number;
  validate: (value: string) => string | null; onApply: (value: string) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const composing = useRef(false);
  function apply(value: string) {
    if (composing.current) return;
    const normalized = value.normalize("NFC").replace(/\r\n?/g, "\n").trim();
    const problem = validate(normalized);
    setError(problem); setMessage("");
    if (problem) return;
    onApply(normalized);
    setMessage("적용했습니다. 데모가 처음 상태로 준비되었습니다.");
  }
  return <form className="text-editor" onSubmit={event => { event.preventDefault(); apply(draft); }}>
    <div><label htmlFor={id}>{label}</label><p id={`${id}-help`}>{help} 입력 후 적용하세요. 한글 조합 중에는 적용하지 않습니다. 적용값은 현재 데모에서만 유지됩니다.</p></div>
    <textarea id={id} rows={rows} value={draft} aria-invalid={!!error} aria-describedby={`${id}-help${error ? ` ${id}-error` : ""}`} onChange={event => { setDraft(event.target.value); setError(null); setMessage(""); }} onCompositionStart={() => { composing.current = true; }} onCompositionEnd={() => { composing.current = false; }} />
    <div className="text-editor-actions"><button type="submit">입력 적용</button><button type="button" onClick={() => { setDraft(initialValue); apply(initialValue); }}>기본 예시 복원</button></div>
    {error && <p className="text-editor-error" id={`${id}-error`} role="alert">{error} 현재 데모는 유지됩니다.</p>}
    <p className="text-editor-status" role="status">{message}</p>
  </form>;
}

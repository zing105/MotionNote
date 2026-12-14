"use client";

import { useState, type ReactNode } from "react";

function Icon({ kind = "arrow" }: { kind?: "arrow" | "plus" | "play" | "pause" | "check" | "bell" | "down" }) {
  const paths = { arrow: "M5 12h14m-6-6 6 6-6 6", plus: "M12 5v14M5 12h14", play: "m9 5 11 7-11 7Z", pause: "M8 5v14M16 5v14", check: "m5 12 4 4L19 6", bell: "M6 9a6 6 0 0 1 12 0v5l2 3H4l2-3Zm4 12h4", down: "m6 9 6 6 6-6" };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind]} /></svg>;
}

function Sample({ name, description, material = "paper", children, feedback }: { name: string; description: string; material?: string; children: ReactNode; feedback: string }) {
  return <article className="button-sample"><h4>{name}</h4><p className="button-purpose">{description}</p><div className={`button-stage ${material}`}>{children}</div><p className="button-feedback" role="status">{feedback}</p></article>;
}

export default function ButtonLab() {
  const [glass, setGlass] = useState(false);
  const [keys, setKeys] = useState(0);
  const [metal, setMetal] = useState(false);
  const [border, setBorder] = useState(false);
  const [step, setStep] = useState(1);
  const [expanded, setExpanded] = useState(false);
  const [format, setFormat] = useState("PDF");
  const [exports, setExports] = useState(0);
  const [unread, setUnread] = useState(3);
  const [done, setDone] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [actions, setActions] = useState(false);
  const [draft, setDraft] = useState("");
  const [bookmarked, setBookmarked] = useState(false);

  return <div className="button-lab">
    <div className="button-lab-heading"><h3>재질과 동작으로 고르기</h3><p>12가지 재질과 실무 패턴을 비교하세요. Tab으로 이동하고 Enter · Space로 조작할 수 있어요.</p></div>
    <nav className="button-references" aria-label="인기 UI 참고 링크"><span>인기 UI 둘러보기</span><a href="https://uiverse.io/buttons?orderBy=favorites">Uiverse 즐겨찾기순 ↗</a><a href="https://uiverse.io/buttons?orderBy=views">버튼 조회순 ↗</a><a href="https://uiverse.io/spotlight/">주간 인기 UI ↗</a><a href="https://21st.dev/">21st.dev ↗</a></nav>
    <p className="button-reference-note">순위는 각 사이트에서 확인하세요. 아래는 재질과 실무 패턴을 응용한 자체 제작 예시이며 인기 순위가 아닙니다.</p>
    <div className="button-comparison">
      <Sample name="유리 패널" description="배경을 비추는 반투명 제어판" material="glass-scene" feedback={glass ? "집중 모드를 켰어요. 다시 누르면 해제합니다." : "배경을 남기고 집중 모드를 켜보세요."}><button className="lab-button glass-button" aria-pressed={glass} onClick={() => setGlass(v => !v)}><span className="glass-indicator" />집중 모드 {glass ? "켜짐" : "켜기"}</button></Sample>
      <Sample name="입체 키캡" description="손끝에 눌림이 느껴지는 빠른 실행" material="key-scene" feedback={`단축 실행 ${keys}회 · 누를 때 높이가 낮아집니다.`}><button className="lab-button key-button" onClick={() => setKeys(v => v + 1)}><span>실행</span><kbd>↵</kbd></button></Sample>
      <Sample name="광택 메탈" description="장비 패널처럼 확실한 전원 상태" material="metal-scene" feedback={metal ? "작업등이 켜졌어요." : "작업등이 꺼져 있어요."}><button className="lab-button metal-button" aria-pressed={metal} onClick={() => setMetal(v => !v)}><span className="metal-light" />작업등 {metal ? "ON" : "OFF"}</button></Sample>
      <Sample name="그라디언트 테두리" description="새 기능을 강조하는 얇은 컬러 프레임" material="ink-scene" feedback={border ? "새 작업 공간을 만들었어요." : "컬러 테두리 안의 버튼을 눌러보세요."}><button className="lab-button gradient-button" aria-pressed={border} onClick={() => setBorder(v => !v)}><Icon kind={border ? "check" : "plus"} />{border ? "공간 생성됨" : "새 공간 만들기"}</button></Sample>
      <Sample name="전진 화살표" description="다음 단계로 시선을 이끄는 CTA" feedback={`미리보기 ${step} / 3 단계 · 3단계 뒤 처음으로 돌아갑니다.`}><button className="lab-button arrow-button" onClick={() => setStep(v => v % 3 + 1)}>다음 단계<Icon /></button></Sample>
      <Sample name="넓어지는 아이콘" description="작은 도구가 설명과 함께 펼쳐지는 패턴" feedback={expanded ? "공유 도구를 펼쳤어요. 다시 눌러 접으세요." : "더하기 버튼을 눌러 도구를 펼쳐보세요."}><button className={`lab-button expand-button ${expanded ? "is-expanded" : ""}`} aria-label={expanded ? "공유 도구 접기" : "공유 도구 펼치기"} aria-expanded={expanded} onClick={() => setExpanded(v => !v)}><Icon kind="plus" /><span>공유 도구</span></button></Sample>
      <Sample name="분할 내보내기" description="기본 실행 옆에서 파일 형식을 선택" feedback={`선택 형식 ${format} · 내보내기 ${exports}회`}><div className="split-button"><button className="lab-button" onClick={() => setExports(v => v + 1)}>{format} 내보내기</button><label className="split-select"><span className="button-sr-only">내보내기 형식</span><select value={format} onChange={e => setFormat(e.target.value)}><option>PDF</option><option>PNG</option><option>SVG</option></select><Icon kind="down" /></label></div></Sample>
      <Sample name="알림 카운트" description="확인할 항목을 숫자와 함께 표시" feedback={unread ? `예시 알림 ${unread}개가 남았어요. 누르면 하나씩 확인합니다.` : "모든 알림을 확인했어요. 누르면 예시 3개를 채웁니다."}><button className="lab-button notification-button" onClick={() => setUnread(v => v ? v - 1 : 3)}><Icon kind="bell" />{unread ? "알림 확인" : "알림 채우기"}<span className="count-badge">{unread}</span></button></Sample>
      <Sample name="완료 전환" description="실행 결과를 버튼 안에서 바로 확인" feedback={done ? "검토를 완료했어요. 다시 눌러 되돌릴 수 있어요." : "검토를 마치면 완료 표시로 바뀝니다."}><button className="lab-button complete-button" aria-pressed={done} onClick={() => setDone(v => !v)}><Icon kind={done ? "check" : "plus"} />{done ? "검토 완료" : "검토 마치기"}</button></Sample>
      <Sample name="재생과 정지" description="하나의 자리에서 바뀌는 미디어 제어" material="ink-scene" feedback={playing ? "예시 재생 상태입니다. 실제 소리는 나오지 않아요." : "정지 상태입니다. 재생을 눌러보세요."}><button className="lab-button playback-button" aria-pressed={playing} onClick={() => setPlaying(v => !v)}><Icon kind={playing ? "pause" : "play"} /><span>{playing ? "일시정지" : "미리듣기"}</span><span className={`playback-bars ${playing ? "is-playing" : ""}`} aria-hidden="true"><i /><i /><i /></span></button></Sample>
      <Sample name="플로팅 액션" description="작성 도구를 여는 가벼운 보조 동작" material="float-scene" feedback={draft || (actions ? "메모 또는 할 일을 선택하세요." : "더하기를 눌러 작성 도구를 여세요.")}><div className="floating-tools"><div id="button-floating-options" hidden={!actions}><button onClick={() => { setDraft("새 메모 초안을 만들었어요."); setActions(false); }}>메모</button><button onClick={() => { setDraft("새 할 일 초안을 만들었어요."); setActions(false); }}>할 일</button></div><button className="lab-button floating-button" aria-label={actions ? "작성 도구 닫기" : "작성 도구 열기"} aria-expanded={actions} aria-controls="button-floating-options" onClick={() => setActions(v => !v)}><Icon kind="plus" /></button></div></Sample>
      <Sample name="책갈피 리본" description="형태까지 바뀌어 구분되는 개인 저장" feedback={bookmarked ? "읽기 목록에 추가했어요." : "나중에 읽을 자료를 표시해보세요."}><button className="lab-button bookmark-button" aria-pressed={bookmarked} onClick={() => setBookmarked(v => !v)}><svg width="20" height="24" viewBox="0 0 20 24" fill={bookmarked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 3h12v18l-6-4-6 4Z" /></svg>{bookmarked ? "읽기 목록에 저장됨" : "나중에 읽기"}</button></Sample>
    </div>
  </div>;
}


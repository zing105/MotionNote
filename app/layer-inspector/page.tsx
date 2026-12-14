"use client";

import { useState, type CSSProperties } from 'react';
import GalleryNav from '../../components/gallery-nav';
import { useReduced } from '../../components/labs/use-reduced';
import './style.css';

const items = [
  { name: '공간', detail: '작은 모임 공간 · 4시간', amount: 120000, calculation: '30,000원 × 4시간', color: '#e7eddf' },
  { name: '장비', detail: '프로젝터와 스피커 · 1세트', amount: 48000, calculation: '48,000원 × 1세트', color: '#e6eaf1' },
  { name: '운영', detail: '준비와 현장 정리 · 2시간', amount: 32000, calculation: '16,000원 × 2시간', color: '#f1e6d9' },
  { name: '부가세', detail: '공급가액 200,000원의 10%', amount: 20000, calculation: '200,000원 × 10%', color: '#eee3e5' },
];
const won = (value: number) => value.toLocaleString('ko-KR') + '원';
const total = items.reduce((sum, item) => sum + item.amount, 0);

export default function LayerInspector() {
  const [progress, setProgress] = useState(0);
  const [force, setForce] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const reduced = useReduced() || force;
  const change = (value: number) => { setProgress(value); if (value < 100) setSelected(null); };
  return <div className="estimate-page" data-reduced={reduced}>
    <GalleryNav />
    <main className="estimate-main" onKeyDown={event => { if (event.key === 'Escape') { change(0); } }}>
      <header className="estimate-heading"><h1>한 장의 견적,<br />그 안의 내역.</h1><p>총액 아래에 겹친 항목을 펼쳐 보세요.<br />어디에 얼마가 쓰이는지 한눈에 확인합니다.</p></header>
      <div className="estimate-workspace">
        <section className="estimate-stage" aria-label="견적서 레이어" style={{ '--spread': progress / 100 } as CSSProperties}>
          <div className="estimate-stage-label"><span>작은 모임 견적서<br />예시 · 4개 항목</span><button onClick={() => change(progress === 100 ? 0 : 100)}>{progress === 100 ? '명세 접기' : '명세 펼치기'}</button></div>
          <div className="estimate-sheets">
            {items.map((item, index) => <button key={item.name} className="estimate-sheet estimate-item" style={{ '--index': index + 1, '--paper-color': item.color, zIndex: 4 - index } as CSSProperties} tabIndex={progress === 100 ? 0 : -1} aria-hidden={progress < 100} aria-pressed={selected === index} onClick={() => setSelected(selected === index ? null : index)} disabled={progress < 100}>
              <span className="estimate-item-number">{String(index + 1).padStart(2, '0')}</span><span className="estimate-item-copy"><strong>{item.name}</strong><small>{item.detail}</small></span><b>{won(item.amount)}</b>
            </button>)}
            <div className="estimate-sheet estimate-cover" style={{ '--index': 0 } as CSSProperties}><div><span>합계 · 부가세 포함</span><strong>{won(total)}</strong></div><span className="estimate-stamp">내역<br />확인</span></div>
          </div>
          <p className="estimate-stage-foot">{progress === 100 ? '항목을 누르면 계산 근거를 볼 수 있어요.' : progress === 0 ? '한 장으로 모아 둔 견적입니다.' : '겹친 항목이 같은 순서로 펼쳐집니다.'}</p>
        </section>
        <aside className="estimate-controls">
          <h2>총액에서 내역으로</h2><p>슬라이더를 천천히 움직여 겹친 명세를 펼치거나, 한 번에 전체를 확인하세요.</p>
          <div className="estimate-range-label"><label htmlFor="estimate-spread">내역 펼침</label><output htmlFor="estimate-spread">{progress}%</output></div>
          <input id="estimate-spread" type="range" min="0" max="100" value={progress} aria-valuetext={`${progress}% 펼침`} onChange={event => change(Number(event.target.value))} />
          <div className="estimate-actions"><button onClick={() => change(0)} disabled={progress === 0}>한 장으로 접기</button><button onClick={() => change(100)} disabled={progress === 100}>전체 펼치기</button></div>
          <div className="estimate-detail" aria-live="polite"><h3>{selected === null ? '견적 읽는 법' : items[selected].name + ' 계산 근거'}</h3><p>{selected === null ? '전체를 펼친 뒤 각 항목을 눌러 계산 근거를 확인하세요. 항목을 다시 누르면 이 안내로 돌아옵니다.' : items[selected].calculation + ' = ' + won(items[selected].amount)}</p></div>
          <label className="estimate-reduce"><input type="checkbox" checked={force} onChange={event => setForce(event.target.checked)} /> 동작 줄이기</label>
          <p className="estimate-help">방향키로 조절 · Home / End로 접기와 펼치기<br />Esc로 접기{reduced && <><br />움직임 없이 선택한 상태를 바로 표시합니다.</>}</p>
          <details className="estimate-accessible"><summary>텍스트로 전체 내역 보기</summary><dl>{items.map(item => <div key={item.name}><dt>{item.name}</dt><dd>{won(item.amount)}<small>{item.calculation}</small></dd></div>)}<div><dt>합계</dt><dd>{won(total)}</dd></div></dl></details>
        </aside>
      </div>
      <footer className="estimate-reference"><p>Prägen Hätlen의 레이어 분리에서 착안한 독립 모션 실험입니다. 금액은 사용법을 설명하기 위한 예시이며 실제 견적·결제와 연결되지 않습니다.</p><a href="https://www.awwwards.com/sites/pragen-hatlen" target="_blank" rel="noreferrer">공식 평가 · 종합 7.30 / 애니메이션·전환 7.60</a><a href="https://www.pragenhatlen.com/" target="_blank" rel="noreferrer">원본 보기</a></footer>
    </main>
  </div>;
}

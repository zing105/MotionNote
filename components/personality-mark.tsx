"use client";
import { useState, type CSSProperties } from 'react';
import GalleryNav from './gallery-nav';
import { useReduced } from './labs/use-reduced';
import { personalityResult, type Answer } from '../lib/personality-result';
const questions = [
  {title:'에너지는 어디에서 오나요?',options:['혼자 충전하는 시간','사람과 나누는 대화'],letters:['I','E']},
  {title:'새로운 일을 만났을 때',options:['실제 사례부터 살펴요','가능성부터 그려요'],letters:['S','N']},
  {title:'중요한 결정을 내릴 때',options:['사람의 마음을 살펴요','판단의 근거를 살펴요'],letters:['F','T']},
  {title:'나다운 하루의 리듬은?',options:['계획한 순서대로','흐름에 따라 자유롭게'],letters:['J','P']},
];
const paths=['M110 210 C110 80 310 80 310 210 C310 340 110 340 110 210','M90 210 C90 130 330 130 330 210 C330 290 90 290 90 210','M140 210 C140 40 280 40 280 210 C280 380 140 380 140 210','M70 210 C70 170 350 170 350 210 C350 250 70 250 70 210'];
export default function PersonalityMark(){
  const [answers,setAnswers]=useState<Answer[]>([null,null,null,null]);
  const [revealed,setRevealed]=useState(false);
  const [quiet,setQuiet]=useState(false);
  const reduced=useReduced()||quiet;
  const result=personalityResult(answers);
  const count=answers.filter(a=>a!==null).length;
  const change=(i:number,a:0|1)=>{setAnswers(old=>old.map((v,j)=>j===i?a:v));setRevealed(false);};
  const reset=()=>{setAnswers([null,null,null,null]);setRevealed(false);};
  return <main className="personality-page" data-reduced={reduced} onKeyDown={e=>{if(e.key==='Escape')setRevealed(false);}}><GalleryNav/><div className="personality-wrap">
    <header className="personality-heading"><div><h1>나의 선.</h1><p>네 번의 선택으로 그리는 오늘의 성향.</p></div><label><input type="checkbox" checked={quiet} onChange={e=>setQuiet(e.target.checked)}/>동작 줄이기</label></header>
    <div className="personality-layout"><section className="personality-canvas" aria-label="답변으로 완성되는 성향의 선" data-revealed={revealed}>
      <div className="personality-meter"><span>선의 기록</span><span>{count} / 4</span></div>
      <svg viewBox="0 0 420 420" role="img" aria-label={revealed&&result?`${result.code} 성향의 선`:`${count}개의 답변이 그려진 선`}>
        <circle className="mark-guide" cx="210" cy="210" r="150"/>
        {paths.map((d,i)=><path key={d} className={`mark-stroke mark-stroke-${i}`} d={d} pathLength="1" style={{strokeDashoffset:answers[i]===null?1:0,transform:`rotate(${(answers[i]===1?35:-25)*(i+1)+(revealed?40:0)}deg) scale(${revealed?1.08:1})`,'--delay':`${revealed?i*65:0}ms`} as CSSProperties}/>)}
        <circle cx="210" cy="210" r={revealed?12:5} className="mark-center"/>
      </svg>
      <div className="personality-result" aria-live="polite" aria-atomic="true"><span className="personality-code">{revealed&&result?result.code:answers.map((a,i)=>a===null?'·':questions[i].letters[a]).join('')}</span><h2>{revealed&&result?result.name:count===0?'아직 그리지 않은 나':`${count}개의 선이 모였어요`}</h2><p>{revealed&&result?result.description:'오른쪽 질문에 답하면 각기 다른 선이 나타납니다. 모든 답변은 언제든 바꿀 수 있어요.'}</p></div>
    </section><section className="personality-questions" aria-label="네 가지 성향 질문">{questions.map((q,i)=><fieldset key={q.title}><legend><span>{i+1}</span>{q.title}</legend><div>{q.options.map((option,a)=><label className="personality-answer" key={option}><input type="radio" name={`personality-${i}`} checked={answers[i]===a} onChange={()=>change(i,a as 0|1)}/><span>{option}</span><svg viewBox="0 0 180 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 9 Q50 1 90 6 T178 5" pathLength="1"/></svg></label>)}</div></fieldset>)}<div className="personality-actions"><button onClick={reset}>처음부터</button><button disabled={!result} onClick={()=>setRevealed(v=>!v)}>{revealed?'답변으로 돌아가기':'나의 선 완성하기'}</button></div><p className="personality-hint" role="status">{revealed?'답변을 바꾸면 새 결과를 다시 완성할 수 있어요.':result?'네 가지 답변이 모였어요. 결과를 완성해 보세요.':`${4-count}개 질문에 더 답해 주세요.`}</p></section></div>
    <footer className="personality-source"><p>MBTI의 네 축을 빌린 가벼운 놀이입니다. 공식 검사·진단이 아니며 답변을 저장하거나 전송하지 않습니다.</p><p>Two26 Studio의 선 그리기·역재생에서 착안한 독립 응용. 결과 도형과 질문·분류 로직은 새로 만들었습니다.</p><a href="https://www.awwwards.com/sites/two26-studio" target="_blank" rel="noreferrer">2026 공식 평가 · 7.39 / 모션 7.40</a><a href="https://two26.studio/about" target="_blank" rel="noreferrer">원본 보기</a><span>Tab · 방향키로 답변 / Esc로 결과 접기</span></footer>
  </div></main>;
}

import Link from "next/link";
import "./entry.css";
export default function Page() { return <main className="entry"><header>모션 노트</header><h1>어떤 영감부터 살펴볼까요?</h1><p>움직임을 경험하고, 화면 구성의 힌트를 발견하세요.</p><div className="choices"><Link href="/motion"><h2>모션 UI ↗</h2><p>직접 조작하는 인터랙션 갤러리</p><strong>모션 둘러보기</strong></Link><Link href="/design"><h2>디자인 UI ↗</h2><p>입력부터 피드백까지, 직접 써보는 UI 컴포넌트</p><strong>컴포넌트 둘러보기</strong></Link><Link href="/gsap"><h2>GSAP ↗</h2><p>원본에서 발견한 움직임을 직접 조작하는 공간</p><strong>GSAP 체험하기</strong></Link></div></main>; }

# 모션 노트

Next.js와 TypeScript로 만든 한국어 인터랙션 갤러리입니다. 공통 메뉴에서 contact-sheet를 포함한 각 데모를 엽니다.

## 실행

```sh
npm ci
npm run dev
```

http://localhost:3000 에서 확인합니다.

## 확인

```sh
npm run typecheck
node --experimental-strip-types --test tests/*.test.mjs
```

연구용 원본 번들, 로컬 검증 기록과 비밀 환경 파일은 포함하지 않습니다.

## 최신 모션 노트

공통 메뉴에서 떠올랐다 제자리로(/floating-notes), 작업 전환판, 활자 다이브 등 새 작품을 엽니다. /design에는 미완료 항목으로 이동, 서울 기준 시간대 변환, 검토표 행 간격을 포함한 실무 UI가 추가되었습니다. /gsap에서 GSAP 실험을 확인할 수 있습니다.

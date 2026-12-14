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

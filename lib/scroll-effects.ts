export const scrollEffects = [
  {id:"hero",name:"프레임·로고 스크럽",mode:"SCROLL SCRUB",hint:"무대 안에서 앞뒤로 스크롤 · 슬라이더와 시작·중간·끝 버튼으로도 이동"},
  {id:"intro",name:"문구 진입·궤도 재생",mode:"ENTER → PLAY",hint:"조금 내리면 문구 재생 시작 · 스크롤을 멈춰도 재생 · 버튼으로 정지·재실행"},
  {id:"cards",name:"6장 카드 적층",mode:"SCROLL SCRUB",hint:"무대 안에서 아래로 내리면 다음 카드 · 위로 올리면 되돌리기"},
] as const;
export type ScrollEffect = typeof scrollEffects[number]["id"];

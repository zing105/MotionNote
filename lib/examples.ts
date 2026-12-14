export type Category = "피드백" | "탐색" | "입력";
export type DemoKind = "like" | "tabs" | "toggle" | "accordion" | "stepper" | "toast";
export type Example = { id: DemoKind; number: string; title: string; description: string; category: Category; tags: string[]; note: string };

// 새 데모: 아래 메타데이터를 추가하고 components/demos.tsx에 같은 id의 컴포넌트를 등록합니다.
export const examples: Example[] = [
  { id: "like", number: "01", title: "마음을 전하는 좋아요", description: "작은 반응에도 확실한 피드백을 더해보세요.", category: "피드백", tags: ["클릭", "상태 변화"], note: "사용자의 선택을 즉시 반영하고, 다시 누르면 취소할 수 있도록 합니다." },
  { id: "tabs", number: "02", title: "자연스럽게 이어지는 탭", description: "맥락은 유지하고, 필요한 내용만 바꿔보세요.", category: "탐색", tags: ["탭", "전환"], note: "관련된 콘텐츠를 한 화면에서 탐색할 때 사용합니다. 좌우 방향키로도 이동할 수 있습니다." },
  { id: "toggle", number: "03", title: "한 번에 바꾸는 설정", description: "켜짐과 꺼짐을 명확하게 전달하는 스위치.", category: "입력", tags: ["토글", "설정"], note: "즉시 적용되는 설정에 적합합니다. 저장이 필요한 폼에서는 체크박스를 고려하세요." },
  { id: "accordion", number: "04", title: "필요할 때 펼치는 정보", description: "정보의 밀도를 낮추고 읽는 흐름을 만드세요.", category: "탐색", tags: ["펼치기", "정보 구조"], note: "보조 정보를 접어두되 제목만으로 내용을 예상할 수 있게 작성합니다." },
  { id: "stepper", number: "05", title: "가볍게 조절하는 수량", description: "반복 입력을 줄여주는 작고 친절한 컨트롤.", category: "입력", tags: ["수량", "버튼"], note: "최솟값과 최댓값에서는 버튼을 비활성화하여 입력 범위를 알려줍니다." },
  { id: "toast", number: "06", title: "흐름을 지키는 알림", description: "작업을 방해하지 않고 완료를 알려주세요.", category: "피드백", tags: ["알림", "완료"], note: "짧은 작업 결과를 전달할 때 사용합니다. 중요한 오류는 화면에 계속 표시하세요." },
];

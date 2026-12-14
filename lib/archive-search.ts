export type ArchiveKind='포스터'|'사진'|'노트';
export type ArchiveItem={id:number;title:string;kind:ArchiveKind;tags:string[];description:string;year:string};
export const archiveItems:ArchiveItem[]=[
{id:1,title:'오후의 빛',kind:'포스터',tags:['빛','전시','노랑'],description:'오후의 기울어진 빛을 원과 직선으로 정리한 가상 전시 포스터입니다. 색면의 여백과 작은 제목의 대비를 관찰하는 자료예요.',year:'2026'},
{id:2,title:'바다의 간격',kind:'사진',tags:['바다','여백','푸른색'],description:'수평선 사이의 간격과 고요한 리듬을 상상한 시각 스터디입니다. 실제 촬영 사진을 대신한 독자적인 추상 샘플이에요.',year:'2026'},
{id:3,title:'밤을 읽는 문장',kind:'노트',tags:['밤','글','책'],description:'짙은 배경 위에서 읽히는 문장의 길이와 정보의 순서를 기록한 가상 디자인 노트입니다.',year:'2025'},
{id:4,title:'초록의 조각',kind:'포스터',tags:['자연','초록','전시'],description:'잎과 정원을 단순한 형태로 나눈 가상 포스터입니다. 여러 색의 초록이 만드는 깊이를 살펴보세요.',year:'2026'},
{id:5,title:'물가의 반사',kind:'사진',tags:['바다','빛','반사'],description:'반사되는 빛의 리듬을 선과 원으로 그린 추상 샘플입니다. 사진 목록의 탐색을 체험하기 위한 가상 자료예요.',year:'2025'},
{id:6,title:'작은 서가의 규칙',kind:'노트',tags:['책','격자','정보'],description:'책등의 반복에서 발견한 정렬 규칙을 적었습니다. 제목·번호·보조 정보가 어떻게 나뉘는지 관찰해보세요.',year:'2026'},
{id:7,title:'도시의 밤',kind:'포스터',tags:['도시','밤','보라'],description:'불이 켜진 창을 색면으로 엮은 가상 문화 행사 포스터입니다. 세부 묘사보다 큰 덩어리의 리듬에 집중했어요.',year:'2026'},
{id:8,title:'느린 파도',kind:'사진',tags:['바다','자연','곡선'],description:'느리게 반복되는 파도를 상상해 만든 추상 이미지입니다. 곡선이 한 화면의 시선을 어떻게 이어주는지 살펴봐요.',year:'2025'},
{id:9,title:'빛과 글자의 거리',kind:'노트',tags:['빛','글','여백'],description:'제목 주변에 충분한 여백을 두었을 때 읽기의 속도가 어떻게 달라지는지 정리한 가상 관찰 기록입니다.',year:'2026'},
{id:10,title:'둥근 정원',kind:'포스터',tags:['자연','정원','원'],description:'걷는 길과 머무는 공간을 원으로 표현한 가상 정원 행사 포스터입니다.',year:'2025'},
{id:11,title:'벽의 기억',kind:'사진',tags:['도시','건축','선'],description:'도시의 벽에서 발견할 법한 반복과 틈을 선으로 구성한 추상 샘플입니다. 실제 건물 사진이나 장소를 뜻하지 않아요.',year:'2026'},
{id:12,title:'한밤의 색 기록',kind:'노트',tags:['밤','색','보라'],description:'낮은 채도의 색과 작은 강조색을 조합한 가상 색 기록입니다. 짙은 바탕에서 정보의 위계를 탐색해보세요.',year:'2026'},
];
export const normalizeQuery=(value:string)=>value.normalize('NFKC').toLocaleLowerCase('ko-KR').replace(/\s+/g,' ').trim();
export function findArchive(query:string,kind:ArchiveKind|'전체'){
 const q=normalizeQuery(query);
 return archiveItems.filter(item=>(kind==='전체'||item.kind===kind)&&(!q||normalizeQuery([String(item.id).padStart(2,'0'),item.title,item.kind,...item.tags,item.description].join(' ')).includes(q)));
}

// 기존 영화 갤러리의 공유 가상 영화 자료를 재사용. 시간표는 로컬 체험용 가상 회차입니다.
export type Screening={id:string;film:number;day:number;start:number;minutes:number;hall:string};
export const screenings:Screening[]=[
{id:'a1',film:0,day:0,start:780,minutes:102,hall:'1관'},
{id:'a2',film:1,day:0,start:810,minutes:94,hall:'2관'},
{id:'a3',film:2,day:0,start:900,minutes:89,hall:'1관'},
{id:'a4',film:3,day:0,start:1035,minutes:108,hall:'1관'},
{id:'a5',film:4,day:0,start:1050,minutes:116,hall:'2관'},
{id:'b1',film:5,day:1,start:780,minutes:97,hall:'1관'},
{id:'b2',film:0,day:1,start:900,minutes:102,hall:'1관'},
{id:'b3',film:1,day:1,start:930,minutes:94,hall:'2관'},
{id:'b4',film:2,day:1,start:1050,minutes:89,hall:'1관'},
];
export const clock=(n:number)=>`${Math.floor(n/60).toString().padStart(2,'0')}:${(n%60).toString().padStart(2,'0')}`;
export const days=['12.05 토','12.06 일'];
export const overlaps=(a:Screening,b:Screening)=>a.day===b.day&&a.start<b.start+b.minutes&&b.start<a.start+a.minutes;

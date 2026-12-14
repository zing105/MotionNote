export type Answer = 0 | 1 | null;
const axes = [['I','E'],['S','N'],['F','T'],['J','P']];
export function personalityResult(answers: readonly (number | null)[]) {
  if(answers.length !== 4 || answers.some(a => a !== 0 && a !== 1)) return null;
  const code = answers.map((a,i)=>axes[i][a as number]).join('');
  const parts = [answers[0]===0?'혼자 생각하며 에너지를 모으고':'대화를 나누며 에너지를 얻고', answers[1]===0?'눈앞의 작은 단서를 발견해요.':'아직 없는 가능성을 그려요.', answers[2]===0?'사람의 마음을 먼저 살피며':'판단의 근거를 먼저 살피며', answers[3]===0?'차근차근 완성하는 편이에요.':'뜻밖의 변화를 즐기는 편이에요.'];
  return {code, name: `${answers[0]===0?'고요한':'활기찬'} ${answers[1]===0?'관찰자':'상상가'}`, description: parts.join(' ')};
}

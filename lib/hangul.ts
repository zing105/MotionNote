export type Stroke = { x: number; y: number; w: number; h: number; angle?: number };
type Point = [number, number];
type Path = Point[];
type Box = { x: number; y: number; w: number; h: number };
export type HangulPart = { id: "initial" | "vowel" | "final"; name: string; strokes: Stroke[] };
const initials = Array.from("ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ");
const vowels = Array.from("ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ");
const finals = ["", ...Array.from("ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ")];
const pairs: Record<string, string> = { "ㄲ": "ㄱㄱ", "ㄸ": "ㄷㄷ", "ㅃ": "ㅂㅂ", "ㅆ": "ㅅㅅ", "ㅉ": "ㅈㅈ", "ㄳ": "ㄱㅅ", "ㄵ": "ㄴㅈ", "ㄶ": "ㄴㅎ", "ㄺ": "ㄹㄱ", "ㄻ": "ㄹㅁ", "ㄼ": "ㄹㅂ", "ㄽ": "ㄹㅅ", "ㄾ": "ㄹㅌ", "ㄿ": "ㄹㅍ", "ㅀ": "ㄹㅎ", "ㅄ": "ㅂㅅ" };
function ring(cx: number, cy: number, rx: number, ry: number): Path {
  return Array.from({ length: 25 }, (_, i) => { const angle = i / 24 * Math.PI * 2; return [cx + Math.cos(angle) * rx, cy + Math.sin(angle) * ry]; });
}
const consonants: Record<string, Path[]> = {
  "ㄱ": [[[10, 10], [85, 10], [85, 90]]],
  "ㄴ": [[[15, 10], [15, 90], [90, 90]]],
  "ㄷ": [[[85, 10], [15, 10], [15, 90], [85, 90]]],
  "ㄹ": [[[15, 10], [85, 10], [85, 50], [15, 50], [15, 90], [85, 90]]],
  "ㅁ": [[[15, 10], [85, 10], [85, 90], [15, 90], [15, 10]]],
  "ㅂ": [[[15, 5], [15, 90], [85, 90], [85, 5]], [[15, 48], [85, 48]]],
  "ㅅ": [[[10, 90], [50, 12], [90, 90]]],
  "ㅇ": [ring(50, 50, 36, 40)],
  "ㅈ": [[[10, 12], [90, 12]], [[50, 15], [50, 30]], [[10, 90], [50, 30], [90, 90]]],
  "ㅊ": [[[50, 0], [50, 12]], [[10, 28], [90, 28]], [[10, 95], [50, 37], [90, 95]]],
  "ㅋ": [[[10, 10], [85, 10], [85, 90]], [[10, 48], [85, 48]]],
  "ㅌ": [[[85, 10], [15, 10], [15, 90], [85, 90]], [[15, 48], [85, 48]]],
  "ㅍ": [[[5, 12], [95, 12]], [[5, 88], [95, 88]], [[25, 12], [25, 88]], [[75, 12], [75, 88]]],
  "ㅎ": [[[50, 0], [50, 10]], [[10, 25], [90, 25]], ring(50, 67, 30, 25)],
};
const vowelPaths: Record<string, Path[]> = {
  "ㅏ": [[[35, 5], [35, 95]], [[35, 50], [90, 50]]],
  "ㅐ": [[[20, 5], [20, 95]], [[20, 50], [55, 50]], [[85, 5], [85, 95]]],
  "ㅑ": [[[35, 5], [35, 95]], [[35, 35], [90, 35]], [[35, 65], [90, 65]]],
  "ㅒ": [[[20, 5], [20, 95]], [[20, 35], [55, 35]], [[20, 65], [55, 65]], [[85, 5], [85, 95]]],
  "ㅓ": [[[65, 5], [65, 95]], [[10, 50], [65, 50]]],
  "ㅔ": [[[50, 5], [50, 95]], [[5, 50], [50, 50]], [[85, 5], [85, 95]]],
  "ㅕ": [[[65, 5], [65, 95]], [[10, 35], [65, 35]], [[10, 65], [65, 65]]],
  "ㅖ": [[[50, 5], [50, 95]], [[5, 35], [50, 35]], [[5, 65], [50, 65]], [[85, 5], [85, 95]]],
  "ㅗ": [[[5, 65], [95, 65]], [[50, 10], [50, 65]]],
  "ㅛ": [[[5, 65], [95, 65]], [[35, 10], [35, 65]], [[65, 10], [65, 65]]],
  "ㅜ": [[[5, 35], [95, 35]], [[50, 35], [50, 90]]],
  "ㅠ": [[[5, 35], [95, 35]], [[35, 35], [35, 90]], [[65, 35], [65, 90]]],
  "ㅡ": [[[5, 50], [95, 50]]], "ㅣ": [[[50, 5], [50, 95]]],
};
const compoundVowels: Record<string, [string, string]> = { "ㅘ": ["ㅗ", "ㅏ"], "ㅙ": ["ㅗ", "ㅐ"], "ㅚ": ["ㅗ", "ㅣ"], "ㅝ": ["ㅜ", "ㅓ"], "ㅞ": ["ㅜ", "ㅔ"], "ㅟ": ["ㅜ", "ㅣ"], "ㅢ": ["ㅡ", "ㅣ"] };

export function validateHangul(value: string) {
  if (!value) return "완성형 한글 한 글자를 입력해 주세요.";
  if (Array.from(value).length !== 1) return "자모 조립은 완성형 한글 한 글자만 지원합니다. 예: 빛, 꽉, 값, 왜.";
  const code = value.codePointAt(0)!;
  if (code < 0xac00 || code > 0xd7a3) return "가–힣 범위의 완성형 한글만 지원합니다. 낱자·영문·숫자·이모지는 적용할 수 없습니다.";
  return null;
}
function pathsToStrokes(paths: Path[], box: Box, weight?: number): Stroke[] {
  const thickness = weight ?? Math.max(5, Math.min(13, Math.min(box.w, box.h) * .14));
  return paths.flatMap(path => path.slice(1).map((point, index) => {
    const a = path[index], dx = (point[0] - a[0]) * box.w / 100, dy = (point[1] - a[1]) * box.h / 100;
    return { x: box.x + a[0] * box.w / 100 - thickness / 2, y: box.y + a[1] * box.h / 100, w: thickness, h: Math.hypot(dx, dy) + .8, angle: -Math.atan2(dx, dy) * 180 / Math.PI };
  }));
}
function consonantStrokes(name: string, box: Box): Stroke[] {
  if (pairs[name]) return Array.from(pairs[name]).flatMap((part, index) => consonantStrokes(part, { ...box, x: box.x + index * box.w * .54, w: box.w * .46 }));
  return pathsToStrokes(consonants[name], box);
}
export function buildHangul(value: string): HangulPart[] {
  const problem = validateHangul(value); if (problem) throw new Error(problem);
  const offset = value.codePointAt(0)! - 0xac00;
  const initial = initials[Math.floor(offset / 588)], vowel = vowels[Math.floor(offset % 588 / 28)], final = finals[offset % 28];
  const hasFinal = !!final, compound = compoundVowels[vowel];
  const horizontal = ["ㅗ", "ㅛ", "ㅜ", "ㅠ", "ㅡ"].includes(vowel);
  const initialBox: Box = compound ? { x: 35, y: 28, w: 100, h: hasFinal ? 88 : 135 } : horizontal ? { x: 60, y: 25, w: 120, h: hasFinal ? 85 : 135 } : { x: 35, y: 30, w: 110, h: hasFinal ? 125 : 210 };
  let vowelStrokes: Stroke[];
  if (compound) {
    vowelStrokes = [...pathsToStrokes(vowelPaths[compound[0]], { x: 30, y: hasFinal ? 123 : 180, w: 112, h: 44 }, 11), ...pathsToStrokes(vowelPaths[compound[1]], { x: 158, y: 28, w: 48, h: hasFinal ? 143 : 210 }, 11)];
  } else {
    vowelStrokes = pathsToStrokes(vowelPaths[vowel], horizontal ? { x: 32, y: hasFinal ? 119 : 180, w: 176, h: hasFinal ? 48 : 60 } : { x: 158, y: 30, w: 48, h: hasFinal ? 125 : 210 }, 12);
  }
  const result: HangulPart[] = [{ id: "initial", name: initial, strokes: consonantStrokes(initial, initialBox) }, { id: "vowel", name: vowel, strokes: vowelStrokes }];
  if (hasFinal) result.push({ id: "final", name: final, strokes: consonantStrokes(final, { x: 40, y: 190, w: 160, h: 65 }) });
  return result;
}

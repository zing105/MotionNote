import assert from "node:assert/strict";
import { buildHangul, validateHangul } from "../lib/hangul.ts";

assert.deepEqual(buildHangul("빛").map(part => part.name), ["ㅂ", "ㅣ", "ㅊ"]);
assert.deepEqual(buildHangul("꽉").map(part => part.name), ["ㄲ", "ㅘ", "ㄱ"]);
assert.deepEqual(buildHangul("값").map(part => part.name), ["ㄱ", "ㅏ", "ㅄ"]);
assert.deepEqual(buildHangul("왜").map(part => part.name), ["ㅇ", "ㅙ"]);
for (const invalid of ["", "빛나", "ㄱ", "A", "🌟", "ᄀ"]) {
  assert.ok(validateHangul(invalid));
  assert.throws(() => buildHangul(invalid));
}
for (let code = 0xac00; code <= 0xd7a3; code++) {
  const parts = buildHangul(String.fromCodePoint(code));
  assert.ok(parts.length === 2 || parts.length === 3);
  for (const part of parts) {
    assert.ok(part.strokes.length > 0);
    for (const stroke of part.strokes) {
      assert.ok([stroke.x, stroke.y, stroke.w, stroke.h, stroke.angle ?? 0].every(Number.isFinite));
      assert.ok(stroke.w > 0 && stroke.h > 0);
    }
  }
}
console.log("PASS: 11,172 Hangul syllables, compound layouts and invalid input rejection");

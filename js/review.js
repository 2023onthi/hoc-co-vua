// Điểm giải đố, hộp ôn câu sai (ôn lại sau 1, 3, 7, 14 ngày) và 5 câu đố mỗi ngày.
import { todayKey } from './store.js';
import { expected, ELO_FLOOR } from './elo.js';

export const INTERVALS = [1, 3, 7, 14];
export const DAILY_COUNT = 5;
export const PUZZLE_START = { adult: 800, kid: 400 };
const STEP_BASE = { 2: 450, 3: 700 };

function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return todayKey(new Date(y, m - 1, d + n));
}

// Độ khó của một câu: theo Step, thứ tự bài trong Step và thứ tự câu trong bài.
export function puzzleRating(stepId, lessonIdx, levelIdx) {
  return (STEP_BASE[stepId] || 600) + lessonIdx * 40 + levelIdx * 10;
}

export function puzzleElo(p) {
  return p.puzzleElo || PUZZLE_START[p.kind] || 600;
}

// Ghi kết quả một câu đố. ok = giải đúng ngay lần đầu.
export function recordPuzzle(p, key, ok, rating, today = todayKey()) {
  p.puzzles = p.puzzles || {};
  p.review = p.review || {};
  const first = !p.puzzles[key];
  const rec = p.puzzles[key] || (p.puzzles[key] = { tries: 0, solved: 0 });
  rec.tries++;
  if (ok) rec.solved++;
  // Điểm giải đố chỉ tính lần gặp đầu tiên của mỗi câu, để làm lại không bị cộng dồn.
  if (first) {
    const k = p.kind === 'kid' ? 40 : 32;
    const before = puzzleElo(p);
    p.puzzleElo = Math.max(ELO_FLOOR, Math.round(before + k * ((ok ? 1 : 0) - expected(before, rating))));
  }
  const box = p.review[key];
  if (!ok) p.review[key] = { box: 0, due: addDays(today, INTERVALS[0]) };
  else if (box) {
    const nb = box.box + 1;
    if (nb >= INTERVALS.length) delete p.review[key];
    else p.review[key] = { box: nb, due: addDays(today, INTERVALS[nb]) };
  }
}

export function dueReviews(p, today = todayKey()) {
  return Object.entries(p.review || {}).filter(([, v]) => v.due <= today).sort((a, b) => (a[1].due < b[1].due ? -1 : 1)).map(([k]) => k);
}

// Chọn câu đố hôm nay: câu cần ôn trước, rồi câu chưa làm, rồi câu cũ (xoay theo ngày).
// keys: danh sách khóa câu đố mà người này được làm, theo thứ tự bài.
export function dailySet(p, keys, today = todayKey()) {
  const allowed = new Set(keys);
  const out = dueReviews(p, today).filter((k) => allowed.has(k)).slice(0, DAILY_COUNT);
  const seen = p.puzzles || {};
  for (const k of keys) { if (out.length >= DAILY_COUNT) break; if (!seen[k] && !out.includes(k)) out.push(k); }
  if (out.length < DAILY_COUNT && keys.length) {
    const seed = Number(today.replace(/-/g, ''));
    for (let i = 0; out.length < DAILY_COUNT && i < keys.length; i++) {
      const k = keys[(seed * 7 + i * 13) % keys.length];
      if (!out.includes(k)) out.push(k);
    }
  }
  return out;
}

export function dailyDone(p, today = todayKey()) {
  return !!(p.daily && p.daily.date === today && p.daily.done);
}

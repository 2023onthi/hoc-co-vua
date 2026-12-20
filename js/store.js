// Lưu dữ liệu trên chính máy này (localStorage). Chưa đồng bộ giữa các máy.
import { START_ELO } from './elo.js';

const KEY = 'covua.v1';

export function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function newProfile(id, name, kind, avatar) {
  return {
    id, name, kind, avatar,
    elo: START_ELO[kind],
    games: 0,
    botLevel: 1,          // cấp máy hiện tại (trẻ em tự điều chỉnh)
    winStreak: 0,
    loseStreak: 0,
    lessons: {},          // { 's1-2': { done: true, stars: 3, levels: {0: 3} } }
    dailyMinutes: kind === 'kid' ? 20 : 0,   // 0 = không giới hạn
    usage: {},            // { '2026-12-19': giây đã dùng }
    history: [],          // ván đấu gần đây
  };
}

export function defaultState() {
  return {
    version: 1,
    profiles: [
      newProfile('p1', 'Bố', 'adult', '🦁'),
      newProfile('p2', 'Bé', 'kid', '🐰'),
    ],
    settings: { voice: true, sound: true },
  };
}

export function load(storage = globalThis.localStorage) {
  try {
    const raw = storage.getItem(KEY);
    if (!raw) return defaultState();
    const s = JSON.parse(raw);
    if (!s || s.version !== 1 || !Array.isArray(s.profiles)) return defaultState();
    s.settings = { voice: true, sound: true, ...(s.settings || {}) };
    return s;
  } catch (e) {
    return defaultState();
  }
}

export function save(state, storage = globalThis.localStorage) {
  storage.setItem(KEY, JSON.stringify(state));
}

export function secondsUsedToday(p) {
  return (p.usage && p.usage[todayKey()]) || 0;
}

export function addUsage(p, seconds) {
  const k = todayKey();
  p.usage = p.usage || {};
  p.usage[k] = (p.usage[k] || 0) + seconds;
  // chỉ giữ 14 ngày gần nhất
  const keys = Object.keys(p.usage).sort();
  while (keys.length > 14) delete p.usage[keys.shift()];
}

export function minutesLeft(p) {
  if (!p.dailyMinutes) return Infinity;
  return Math.max(0, p.dailyMinutes - secondsUsedToday(p) / 60);
}

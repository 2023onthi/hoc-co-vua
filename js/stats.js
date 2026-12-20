// Nhật ký hoạt động theo ngày, tổng kết tuần, biểu đồ Elo và báo cáo tuần cho phụ huynh.
import { todayKey } from './store.js';
import { rankFor, RANKS } from './elo.js';
import { puzzleElo } from './review.js';

const KEEP_DAYS = 70;

function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }

// Thứ Hai của tuần chứa ngày d (giờ máy).
export function weekStart(d = new Date()) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const wd = (x.getDay() + 6) % 7; // 0 = Thứ Hai
  return addDays(x, -wd);
}

export function weekDays(start) {
  return [0, 1, 2, 3, 4, 5, 6].map((i) => todayKey(addDays(start, i)));
}

export function weekLabel(start) {
  const end = addDays(start, 6);
  const f = (d) => `${d.getDate()}/${d.getMonth() + 1}`;
  return `${f(start)} đến ${f(end)}`;
}

// Ghi một sự kiện vào nhật ký của hồ sơ.
// kind: 'level' {stars, puzzle} | 'lesson' | 'game' {score} | 'wrong' {lesson}
export function logEvent(p, kind, data = {}, d = new Date()) {
  p.log = p.log || {};
  const k = todayKey(d);
  const e = p.log[k] || (p.log[k] = {});
  const inc = (f, n = 1) => { e[f] = (e[f] || 0) + n; };
  if (kind === 'level') { inc('levels'); inc('stars', data.stars || 0); if (data.puzzle) inc('puzzles'); }
  else if (kind === 'lesson') inc('lessons');
  else if (kind === 'game') { inc('games'); inc(data.score === 1 ? 'wins' : data.score === 0.5 ? 'draws' : 'losses'); }
  else if (kind === 'wrong' && data.lesson) { e.wrong = e.wrong || {}; e.wrong[data.lesson] = (e.wrong[data.lesson] || 0) + 1; }
  const keys = Object.keys(p.log).sort();
  while (keys.length > KEEP_DAYS) delete p.log[keys.shift()];
}

export function weekSummary(p, start = weekStart()) {
  const s = { days: 0, minutes: 0, lessons: 0, levels: 0, stars: 0, puzzles: 0, games: 0, wins: 0, draws: 0, losses: 0, wrong: {} };
  for (const k of weekDays(start)) {
    const e = (p.log || {})[k] || {};
    const secs = (p.usage || {})[k] || 0;
    const active = secs >= 60 || e.levels || e.games || e.lessons;
    if (active) s.days++;
    s.minutes += secs / 60;
    for (const f of ['lessons', 'levels', 'stars', 'puzzles', 'games', 'wins', 'draws', 'losses']) s[f] += e[f] || 0;
    for (const [id, n] of Object.entries(e.wrong || {})) s.wrong[id] = (s.wrong[id] || 0) + n;
  }
  s.minutes = Math.round(s.minutes);
  return s;
}

// Huy hiệu khen cố gắng, không so sánh giữa các thành viên.
export function badges(s) {
  const b = [];
  if (s.days >= 4) b.push('🔥 Chăm chơi: ' + s.days + ' ngày');
  if (s.stars >= 15) b.push('⭐ Thợ săn sao');
  if (s.puzzles >= 5) b.push('🧩 Giải đố giỏi');
  if (s.games >= 5) b.push('♟️ Chiến binh');
  if (s.wins >= 3) b.push('🏆 Thắng ' + s.wins + ' ván');
  return b;
}

// Các điểm Elo theo thời gian, cũ nhất trước.
export function eloPoints(p) {
  const h = (p.history || []).slice().reverse();
  if (!h.length) return [];
  return [{ at: h[0].at, elo: h[0].before }, ...h.map((g) => ({ at: g.at, elo: g.after }))];
}

// Biểu đồ Elo dạng SVG. Trẻ em: không hiện con số, chỉ hiện các bậc quân cờ.
export function eloChartSVG(p, { width = 320, height = 160, kid = p.kind === 'kid' } = {}) {
  const pts = eloPoints(p);
  if (pts.length < 2) return '';
  const vals = pts.map((x) => x.elo);
  let lo = Math.min(...vals), hi = Math.max(...vals);
  if (hi - lo < 100) { const m = (hi + lo) / 2; lo = m - 50; hi = m + 50; }
  lo = Math.floor((lo - 20) / 50) * 50; hi = Math.ceil((hi + 20) / 50) * 50;
  const L = kid ? 56 : 40, R = 8, T = 10, B = 20;
  const x = (i) => L + (i * (width - L - R)) / (pts.length - 1);
  const y = (v) => T + ((hi - v) * (height - T - B)) / (hi - lo);
  const line = pts.map((pt, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(pt.elo).toFixed(1)}`).join(' ');
  let grid = '';
  if (kid) {
    for (const r of RANKS) {
      if (r.min > lo && r.min < hi) grid += `<line x1="${L}" x2="${width - R}" y1="${y(r.min)}" y2="${y(r.min)}" class="cg"/><text x="${L - 4}" y="${y(r.min) + 4}" text-anchor="end" class="ct">${r.name}</text>`;
    }
  } else {
    for (let v = lo; v <= hi; v += (hi - lo > 300 ? 100 : 50)) grid += `<line x1="${L}" x2="${width - R}" y1="${y(v)}" y2="${y(v)}" class="cg"/><text x="${L - 4}" y="${y(v) + 4}" text-anchor="end" class="ct">${v}</text>`;
  }
  const lastX = x(pts.length - 1), lastY = y(vals[vals.length - 1]);
  const label = `Biểu đồ ${kid ? 'cấp bậc' : 'Elo'} qua ${pts.length - 1} ván`;
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}">${grid}
    <path d="${line}" class="cl"/><circle cx="${lastX}" cy="${lastY}" r="4" class="cd"/>
    <text x="${L}" y="${height - 4}" class="ct">Ván đầu</text><text x="${width - R}" y="${height - 4}" text-anchor="end" class="ct">Ván gần nhất</text></svg>`;
}

// Báo cáo tuần ngắn cho phụ huynh, dạng chữ để sao chép.
export function weeklyReport(p, { titles = {}, botName = '', start = weekStart() } = {}) {
  const s = weekSummary(p, start);
  const kid = p.kind === 'kid';
  const out = [`${p.avatar} ${p.name}, tuần ${weekLabel(start)}`];
  out.push(`- Thời gian: học ${s.days}/7 ngày, khoảng ${s.minutes} phút.`);
  out.push(`- Bài học: xong ${s.lessons} bài, ${s.levels} màn, được ${s.stars} sao${s.puzzles ? `, giải ${s.puzzles} câu đố` : ''}.`);
  out.push(s.games ? `- Đánh cờ: ${s.games} ván, thắng ${s.wins}, hòa ${s.draws}, thua ${s.losses}.` : '- Đánh cờ: chưa có ván nào.');
  const pts = eloPoints(p).filter((x) => new Date(x.at) >= start);
  const firstOfWeek = pts.length ? pts[0].elo : p.elo;
  if (kid) out.push(`- Cấp bậc: ${rankFor(p.elo).name} (Elo ${p.elo}, ${p.elo - firstOfWeek >= 0 ? '+' : ''}${p.elo - firstOfWeek} trong tuần)${botName ? `, đang đấu ${botName}` : ''}.`);
  else out.push(`- Elo: ${p.elo} (${p.elo - firstOfWeek >= 0 ? '+' : ''}${p.elo - firstOfWeek} trong tuần).`);
  const tried = Object.keys(p.puzzles || {}).length;
  if (tried) out.push(`- Câu đố: đã làm ${tried} câu, ${kid ? `bậc giải đố ${rankFor(puzzleElo(p)).name}` : `điểm giải đố ${puzzleElo(p)}`}, hộp ôn còn ${Object.keys(p.review || {}).length} câu.`);
  const weak = Object.entries(s.wrong).sort((a, b) => b[1] - a[1]).filter(([, n]) => n >= 3).slice(0, 2);
  if (weak.length) out.push(`- Nên luyện thêm: ${weak.map(([id, n]) => `${titles[id] || id} (đi sai ${n} lần)`).join('; ')}.`);
  if (!s.days) out.push('- Tuần này chưa vào học.');
  return out.join('\n');
}

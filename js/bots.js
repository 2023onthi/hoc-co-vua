// 10 cấp máy. Cấp 1-6 là "bot tập sự" cố ý đi sai theo tỉ lệ; cấp 7-10 dùng giới hạn sức mạnh của Stockfish.
export const BOT_LEVELS = [
  { level: 1, elo: 200, name: 'Gà Con', avatar: '🐣', random: 1, avoidCaptures: true },
  { level: 2, elo: 400, name: 'Mèo Mướp', avatar: '🐱', random: 1, greedy: true },
  { level: 3, elo: 600, name: 'Cáo Nhỏ', avatar: '🦊', random: 0.5, depth: 1 },
  { level: 4, elo: 800, name: 'Gấu Nâu', avatar: '🐻', random: 0.3, depth: 1 },
  { level: 5, elo: 1000, name: 'Cú Mèo', avatar: '🦉', random: 0.15, depth: 2 },
  { level: 6, elo: 1200, name: 'Sói Xám', avatar: '🐺', random: 0.05, depth: 3 },
  { level: 7, elo: 1400, name: 'Hổ Vằn', avatar: '🐯', limitElo: 1400 },
  { level: 8, elo: 1600, name: 'Sư Tử', avatar: '🦁', limitElo: 1600 },
  { level: 9, elo: 1800, name: 'Đại Bàng', avatar: '🦅', limitElo: 1800 },
  { level: 10, elo: 2000, name: 'Rồng Lửa', avatar: '🐉', limitElo: 2000 },
];

const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

function pick(arr, rnd) { return arr[Math.floor(rnd() * arr.length)]; }

// Máy dự phòng viết bằng JS (khi Stockfish không chạy được): tìm kiếm alpha-beta theo giá trị quân.
const PV = { p: 100, n: 300, b: 310, r: 500, q: 900, k: 0 };
const CENTER = new Set(['d4', 'e4', 'd5', 'e5']);
function evaluate(chess) {
  let s = 0;
  for (const row of chess.board()) for (const c of row) {
    if (!c) continue;
    let v = PV[c.type] + (CENTER.has(c.square) && c.type !== 'k' ? 10 : 0);
    s += c.color === 'w' ? v : -v;
  }
  return chess.turn() === 'w' ? s : -s;
}
function negamax(chess, depth, alpha, beta) {
  if (chess.isCheckmate()) return -100000 - depth;
  if (chess.isDraw()) return 0;
  if (depth === 0) return evaluate(chess);
  const moves = chess.moves({ verbose: true }).sort((a, b) => (b.captured ? PV[b.captured] : 0) - (a.captured ? PV[a.captured] : 0));
  let best = -Infinity;
  for (const m of moves) {
    chess.move(m);
    const v = -negamax(chess, depth - 1, -beta, -alpha);
    chess.undo();
    if (v > best) best = v;
    if (v > alpha) alpha = v;
    if (alpha >= beta) break;
  }
  return best;
}
export function simpleBest(chess, depth, rnd = Math.random) {
  const moves = chess.moves({ verbose: true });
  let best = -Infinity, bestMoves = [];
  for (const m of moves) {
    chess.move(m);
    const v = -negamax(chess, depth - 1, -Infinity, Infinity);
    chess.undo();
    if (v > best) { best = v; bestMoves = [m]; } else if (v === best) bestMoves.push(m);
  }
  const m = pick(bestMoves, rnd);
  return m ? { from: m.from, to: m.to, promotion: m.promotion } : null;
}

// chess: đối tượng Chess (chess.js); engine: Engine hoặc null; rnd: hàm ngẫu nhiên [0,1)
export async function chooseMove(chess, level, engine, rnd = Math.random) {
  const cfg = BOT_LEVELS[level - 1];
  const moves = chess.moves({ verbose: true });
  if (!moves.length) return null;
  const asMove = (m) => ({ from: m.from, to: m.to, promotion: m.promotion });

  if (cfg.avoidCaptures) {
    const quiet = moves.filter((m) => !m.captured);
    return asMove(pick(quiet.length ? quiet : moves, rnd));
  }
  if (cfg.greedy) {
    const caps = moves.filter((m) => m.captured);
    if (caps.length) {
      const best = Math.max(...caps.map((m) => VALUE[m.captured]));
      return asMove(pick(caps.filter((m) => VALUE[m.captured] === best), rnd));
    }
    return asMove(pick(moves, rnd));
  }
  if (cfg.random && rnd() < cfg.random) return asMove(pick(moves, rnd));
  const fallbackDepth = Math.min(cfg.depth || 2, 2);
  if (!engine || engine.failed) return simpleBest(chess, fallbackDepth, rnd);
  try {
    const mv = cfg.limitElo
      ? await engine.bestMove(chess.fen(), { limitElo: cfg.limitElo, movetime: 600 })
      : await engine.bestMove(chess.fen(), { depth: cfg.depth });
    return mv || simpleBest(chess, fallbackDepth, rnd);
  } catch (e) {
    return simpleBest(chess, fallbackDepth, rnd);
  }
}

// Tự chỉnh độ khó cho trẻ em: thua 2 ván liền thì hạ cấp, thắng 3 ván liền thì lên cấp.
export function adjustKidLevel(profile, score, maxLevel = 4) {
  if (score === 1) { profile.winStreak = (profile.winStreak || 0) + 1; profile.loseStreak = 0; }
  else if (score === 0) { profile.loseStreak = (profile.loseStreak || 0) + 1; profile.winStreak = 0; }
  else { profile.winStreak = 0; profile.loseStreak = 0; }
  let changed = 0;
  if (profile.loseStreak >= 2 && profile.botLevel > 1) { profile.botLevel -= 1; profile.loseStreak = 0; changed = -1; }
  if (profile.winStreak >= 3 && profile.botLevel < maxLevel) { profile.botLevel += 1; profile.winStreak = 0; changed = 1; }
  return changed;
}

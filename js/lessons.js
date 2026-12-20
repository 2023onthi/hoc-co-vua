// Nội dung 4 bài đầu Step 1 và luật của trò "ăn sao".
// Nội dung do em tự soạn, không chép từ sách. Anh duyệt trước khi bé học.
import { FILES, parseSquare, squareName } from './board.js';

export const GUIDE = { name: 'Bạn Rùa', avatar: '🐢' };

const DIRS = {
  R: [[1, 0], [-1, 0], [0, 1], [0, -1]],
  B: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
};
DIRS.Q = [...DIRS.R, ...DIRS.B];
const STEPS = {
  N: [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]],
  K: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]],
};

const onBoard = (f, r) => f >= 0 && f < 8 && r >= 0 && r < 8;

// Các ô một quân (R, B, Q, N, K) đi tới được từ `from`.
// own: Set ô có quân mình (không đi vào, chặn đường); enemy: Set ô có quân đen (ăn được, chặn đường phía sau).
export function pieceMoves(type, from, own = new Set(), enemy = new Set()) {
  const { f, r } = parseSquare(from);
  const out = [];
  if (DIRS[type]) {
    for (const [df, dr] of DIRS[type]) {
      let nf = f + df, nr = r + dr;
      while (onBoard(nf, nr)) {
        const sq = squareName(nf, nr);
        if (own.has(sq)) break;
        out.push(sq);
        if (enemy.has(sq)) break;
        nf += df; nr += dr;
      }
    }
  } else if (type === 'P') {
    // Tốt trắng: đi thẳng 1 ô (2 ô từ hàng 2) vào ô trống, ăn chéo quân đen.
    const empty = (sq) => !own.has(sq) && !enemy.has(sq);
    if (onBoard(f, r + 1) && empty(squareName(f, r + 1))) {
      out.push(squareName(f, r + 1));
      if (r === 1 && empty(squareName(f, r + 2))) out.push(squareName(f, r + 2));
    }
    for (const df of [-1, 1]) {
      if (onBoard(f + df, r + 1) && enemy.has(squareName(f + df, r + 1))) out.push(squareName(f + df, r + 1));
    }
  } else if (STEPS[type]) {
    for (const [df, dr] of STEPS[type]) {
      const nf = f + df, nr = r + dr;
      if (!onBoard(nf, nr)) continue;
      const sq = squareName(nf, nr);
      if (!own.has(sq)) out.push(sq);
    }
  }
  return out;
}

// Số nước ít nhất để ăn hết sao và quân đen. Trả về -1 nếu không làm được.
export function optimalMoves(level) {
  const targets = [...(level.stars || []), ...(level.enemies || []).map((e) => e.sq)];
  const enemyIdx = new Set((level.enemies || []).map((e) => e.sq));
  const own = new Set(level.blockers || []);
  const full = (1 << targets.length) - 1;
  const start = level.piece.sq;
  const key = (sq, m, t) => sq + '|' + m + '|' + t;
  const seen = new Set([key(start, 0, level.piece.type)]);
  let frontier = [[start, 0, level.piece.type]];
  let depth = 0;
  if (full === 0) return 0;
  while (frontier.length) {
    depth++;
    const next = [];
    for (const [sq, mask, type] of frontier) {
      const enemy = new Set(targets.filter((t, i) => enemyIdx.has(t) && !(mask & (1 << i))));
      for (const to of pieceMoves(type, sq, own, enemy)) {
        const i = targets.indexOf(to);
        const m2 = i >= 0 ? mask | (1 << i) : mask;
        if (m2 === full) return depth;
        const t2 = promoteType(type, to);
        const k = key(to, m2, t2);
        if (!seen.has(k)) { seen.add(k); next.push([to, m2, t2]); }
      }
    }
    frontier = next;
    if (depth > 64) break;
  }
  return -1;
}

// Tốt trắng đi tới hàng 8 thì phong thành Hậu.
export function promoteType(type, sq) {
  return type === 'P' && sq[1] === '8' ? 'Q' : type;
}

// Kiểm tra nước đi của bé ở bài dạng "đi một nước". mv: nước đi dạng chess.js (verbose).
// Trả về true nếu đạt yêu cầu của màn.
export function evaluateMove(level, fenBefore, mv) {
  const uci = mv.from + mv.to;
  if (level.goal === 'exact') return level.moves.some((m) => m.slice(0, 4) === uci && (!m[4] || m[4] === (mv.promotion || 'q')));
  if (level.goal === 'escape') return true; // mọi nước hợp lệ khi bị chiếu đều là thoát chiếu
  const san = mv.san || '';
  if (level.goal === 'mate') return san.endsWith('#');
  if (level.goal === 'check') return san.endsWith('+') || san.endsWith('#');
  return false;
}

export function starsFor(moves, optimal) {
  if (moves <= optimal) return 3;
  if (moves <= optimal + 2) return 2;
  return 1;
}

export function findSquareStars(firstTryCorrect, total) {
  if (firstTryCorrect >= total - 1) return 3;
  if (firstTryCorrect >= Math.ceil(total * 0.6)) return 2;
  return 1;
}

// Ô di chuyển được của một quân, dùng để vẽ chấm minh họa trong phần giảng.
export function demoDots(type, sq, own = [], enemy = []) {
  return pieceMoves(type, sq, new Set(own), new Set(enemy));
}

const fileLabels = Object.fromEntries(FILES.map((f) => [f + '1', f]));
const rankLabels = Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((n) => ['a' + n, String(n)]));
const darkDiagC1 = ['c1', 'd2', 'e3', 'f4', 'g5', 'h6', 'b2', 'a3'];

export const STEP1 = [
  {
    id: 's1-1',
    title: 'Bàn cờ và tên ô',
    icon: '🗺️',
    intro: [
      { text: 'Chào bạn! Tớ là Bạn Rùa. Hôm nay mình cùng khám phá bàn cờ nhé.' },
      { text: 'Bàn cờ có 64 ô vuông. Ô sáng và ô tối nằm xen kẽ nhau.' },
      { text: 'Mỗi cột dọc có tên là một chữ cái: a, bê, xê, đê, e, ép, gờ, hát.', show: 'a b c d e f g h', marks: { labels: fileLabels } },
      { text: 'Mỗi hàng ngang có tên là một con số, từ 1 ở dưới cùng đến 8 ở trên cùng.', marks: { labels: rankLabels } },
      { text: 'Tên của một ô ghép từ chữ của cột và số của hàng. Ô này tên là e bốn.', show: 'e4', marks: { highlight: ['e4'], labels: { e4: 'e4' } } },
      { text: 'Khi bày bàn cờ, ô ở góc dưới bên tay phải luôn là ô sáng.', marks: { highlight: ['h1'] } },
      { text: 'Giờ mình chơi trò tìm ô nhé. Rùa đọc tên ô, bạn chạm vào đúng ô đó.' },
    ],
    levels: [
      { type: 'find', targets: ['e4', 'a1', 'h8', 'd5', 'c3', 'f6', 'b7', 'g2'] },
    ],
  },
  {
    id: 's1-2',
    title: 'Quân Xe',
    icon: '🏰',
    intro: [
      { text: 'Đây là quân Xe. Xe đi thẳng theo hàng ngang hoặc cột dọc.', pieces: { d4: 'wR' }, dots: ['R', 'd4'] },
      { text: 'Xe đi bao xa cũng được, nhưng không nhảy qua quân khác được.', pieces: { a1: 'wR', a4: 'wP' }, dots: ['R', 'a1', ['a4']] },
      { text: 'Xe ăn quân đen bằng cách đi vào đúng ô của quân đó.', pieces: { d1: 'wR', d6: 'bP' }, dots: ['R', 'd1', [], ['d6']] },
      { text: 'Giờ bạn giúp Xe ăn hết các ngôi sao nhé. Đi càng ít nước, bạn càng được nhiều sao.' },
    ],
    levels: [
      { type: 'collect', piece: { sq: 'a1', type: 'R' }, stars: ['a5'] },
      { type: 'collect', piece: { sq: 'a1', type: 'R' }, stars: ['a5', 'e5'] },
      { type: 'collect', piece: { sq: 'd4', type: 'R' }, stars: ['d8', 'h8', 'h1'] },
      { type: 'collect', piece: { sq: 'a1', type: 'R' }, stars: ['c1', 'c4', 'f4'] },
      { type: 'collect', piece: { sq: 'a1', type: 'R' }, stars: ['a6'], blockers: ['a3'] },
      { type: 'collect', piece: { sq: 'h1', type: 'R' }, enemies: [{ sq: 'h5', p: 'bP' }, { sq: 'c5', p: 'bN' }] },
      { type: 'collect', piece: { sq: 'e1', type: 'R' }, stars: ['e8', 'a8'], blockers: ['e4'] },
      { type: 'collect', piece: { sq: 'a8', type: 'R' }, stars: ['c7'], enemies: [{ sq: 'a2', p: 'bP' }, { sq: 'g2', p: 'bB' }] },
    ],
  },
  {
    id: 's1-3',
    title: 'Quân Tượng',
    icon: '⛪',
    intro: [
      { text: 'Đây là quân Tượng. Tượng đi chéo, bao xa cũng được.', pieces: { d4: 'wB' }, dots: ['B', 'd4'] },
      { text: 'Tượng đứng ô tối thì luôn đi trên ô tối. Tượng đứng ô sáng thì luôn đi trên ô sáng.', pieces: { c1: 'wB' }, marks: { highlight: darkDiagC1 } },
      { text: 'Tượng cũng không nhảy qua quân khác. Tượng ăn quân đen bằng cách đi vào ô của quân đó.', pieces: { c1: 'wB', b2: 'wP', f4: 'bP' }, dots: ['B', 'c1', ['b2'], ['f4']] },
      { text: 'Nào, giúp Tượng ăn hết các ngôi sao nhé!' },
    ],
    levels: [
      { type: 'collect', piece: { sq: 'c1', type: 'B' }, stars: ['h6'] },
      { type: 'collect', piece: { sq: 'c1', type: 'B' }, stars: ['a3', 'c5'] },
      { type: 'collect', piece: { sq: 'f1', type: 'B' }, stars: ['b5', 'e8'] },
      { type: 'collect', piece: { sq: 'd4', type: 'B' }, stars: ['a1', 'h8', 'g1'] },
      { type: 'collect', piece: { sq: 'c1', type: 'B' }, stars: ['e3'], blockers: ['d2'] },
      { type: 'collect', piece: { sq: 'f1', type: 'B' }, enemies: [{ sq: 'c4', p: 'bP' }, { sq: 'a6', p: 'bN' }] },
      { type: 'collect', piece: { sq: 'e3', type: 'B' }, stars: ['c1'], blockers: ['f4'], enemies: [{ sq: 'b6', p: 'bR' }] },
      { type: 'collect', piece: { sq: 'g2', type: 'B' }, stars: ['a8', 'h1'], enemies: [{ sq: 'e4', p: 'bP' }, { sq: 'c6', p: 'bQ' }] },
    ],
  },
  {
    id: 's1-4',
    title: 'Quân Hậu',
    icon: '👑',
    intro: [
      { text: 'Đây là quân Hậu, quân mạnh nhất. Hậu đi được như Xe và như Tượng gộp lại.', pieces: { d4: 'wQ' }, dots: ['Q', 'd4'] },
      { text: 'Hậu cũng không nhảy qua quân khác được.', pieces: { d1: 'wQ', d3: 'wP', f3: 'wP' }, dots: ['Q', 'd1', ['d3', 'f3']] },
      { text: 'Giúp Hậu ăn sao và ăn quân đen nhé!' },
    ],
    levels: [
      { type: 'collect', piece: { sq: 'd1', type: 'Q' }, stars: ['h5'] },
      { type: 'collect', piece: { sq: 'a1', type: 'Q' }, stars: ['a8', 'h8', 'h1'] },
      { type: 'collect', piece: { sq: 'd4', type: 'Q' }, stars: ['b6', 'g6', 'g1'] },
      { type: 'collect', piece: { sq: 'e1', type: 'Q' }, enemies: [{ sq: 'e7', p: 'bP' }, { sq: 'b4', p: 'bN' }] },
      { type: 'collect', piece: { sq: 'a1', type: 'Q' }, stars: ['h8'], blockers: ['b2', 'a2'] },
      { type: 'collect', piece: { sq: 'h8', type: 'Q' }, stars: ['a1', 'c7'], enemies: [{ sq: 'b1', p: 'bR' }] },
      { type: 'collect', piece: { sq: 'd1', type: 'Q' }, stars: ['d8', 'a5'], blockers: ['c2', 'd2', 'e2'] },
      { type: 'collect', piece: { sq: 'c3', type: 'Q' }, enemies: [{ sq: 'a5', p: 'bP' }, { sq: 'f6', p: 'bN' }, { sq: 'c8', p: 'bR' }] },
    ],
  },
  {
    id: 's1-5',
    title: 'Quân Vua',
    icon: '🤴',
    intro: [
      { text: 'Đây là quân Vua, quân quan trọng nhất trên bàn cờ.', pieces: { e4: 'wK' } },
      { text: 'Vua đi từng ô một, sang bất kỳ hướng nào: thẳng, ngang hay chéo.', pieces: { e4: 'wK' }, dots: ['K', 'e4'] },
      { text: 'Vua cũng ăn quân đen bằng cách đi vào ô của quân đó, mỗi lần một ô.', pieces: { e4: 'wK', f5: 'bP' }, dots: ['K', 'e4', [], ['f5']] },
      { text: 'Mất Vua là thua cả ván, nên mình phải giữ Vua thật cẩn thận. Giờ giúp Vua ăn sao nhé!' },
    ],
    levels: [
      { type: 'collect', piece: { sq: 'e1', type: 'K' }, stars: ['e3'] },
      { type: 'collect', piece: { sq: 'd4', type: 'K' }, stars: ['f6'] },
      { type: 'collect', piece: { sq: 'a1', type: 'K' }, stars: ['c3', 'c1'] },
      { type: 'collect', piece: { sq: 'e4', type: 'K' }, enemies: [{ sq: 'd5', p: 'bP' }, { sq: 'f5', p: 'bN' }] },
      { type: 'collect', piece: { sq: 'h1', type: 'K' }, stars: ['h4'], blockers: ['h2', 'g2'] },
      { type: 'collect', piece: { sq: 'd1', type: 'K' }, stars: ['d3', 'f3'] },
    ],
  },
  {
    id: 's1-6',
    title: 'Quân Mã',
    icon: '🐴',
    intro: [
      { text: 'Đây là quân Mã. Mã đi hình chữ L: đi thẳng 2 ô rồi rẽ sang 1 ô.', pieces: { d4: 'wN' }, dots: ['N', 'd4'] },
      { text: 'Mã là quân duy nhất nhảy qua được các quân khác.', pieces: { b1: 'wN', a2: 'wP', b2: 'wP', c2: 'wP' }, dots: ['N', 'b1', ['a2', 'b2', 'c2']] },
      { text: 'Mã ăn quân đen bằng cách nhảy vào đúng ô của quân đó.', pieces: { e4: 'wN', f6: 'bP' }, dots: ['N', 'e4', [], ['f6']] },
      { text: 'Mã đi hơi lạ nên bạn cứ thử nhiều lần nhé. Giúp Mã ăn sao nào!' },
    ],
    levels: [
      { type: 'collect', piece: { sq: 'b1', type: 'N' }, stars: ['c3'] },
      { type: 'collect', piece: { sq: 'g1', type: 'N' }, stars: ['f3', 'e5'] },
      { type: 'collect', piece: { sq: 'a1', type: 'N' }, stars: ['b3', 'c5', 'e6'] },
      { type: 'collect', piece: { sq: 'g1', type: 'N' }, stars: ['g5'], blockers: ['e2', 'f2', 'g2', 'h2'] },
      { type: 'collect', piece: { sq: 'b1', type: 'N' }, enemies: [{ sq: 'd4', p: 'bP' }, { sq: 'e6', p: 'bB' }] },
      { type: 'collect', piece: { sq: 'e4', type: 'N' }, stars: ['e5'] },
    ],
  },
  {
    id: 's1-7',
    title: 'Quân Tốt và phong cấp',
    icon: '🪖',
    intro: [
      { text: 'Đây là quân Tốt. Tốt chỉ đi thẳng về phía trước, mỗi lần một ô, không được đi lùi.', pieces: { e3: 'wP' }, dots: ['P', 'e3'] },
      { text: 'Khi còn đứng ở hàng 2, Tốt được chọn đi 1 ô hoặc 2 ô.', pieces: { d2: 'wP' }, dots: ['P', 'd2'] },
      { text: 'Tốt không ăn thẳng mà ăn chéo lên phía trước một ô.', pieces: { d4: 'wP', c5: 'bN', e5: 'bP', d5: 'bP' }, dots: ['P', 'd4', [], ['c5', 'e5', 'd5']] },
      { text: 'Khi Tốt đi tới hàng cuối cùng, Tốt được phong thành Hậu. Đó là phép màu của Tốt!', pieces: { c7: 'wP' }, marks: { highlight: ['c8'] } },
      { text: 'Giờ giúp Tốt ăn sao nhé!' },
    ],
    levels: [
      { type: 'collect', piece: { sq: 'e2', type: 'P' }, stars: ['e4'] },
      { type: 'collect', piece: { sq: 'a2', type: 'P' }, stars: ['a5'] },
      { type: 'collect', piece: { sq: 'd4', type: 'P' }, stars: ['e7'], enemies: [{ sq: 'e5', p: 'bP' }] },
      { type: 'collect', piece: { sq: 'c5', type: 'P' }, stars: ['d8'], blockers: ['c6'], enemies: [{ sq: 'd6', p: 'bP' }] },
      { type: 'collect', piece: { sq: 'g6', type: 'P' }, stars: ['g8'] },
      { type: 'collect', piece: { sq: 'b7', type: 'P' }, stars: ['b8', 'h8'] },
    ],
  },
  {
    id: 's1-8',
    title: 'Chiếu và thoát chiếu',
    icon: '⚠️',
    intro: [
      { text: 'Khi một quân tấn công Vua, ta gọi là chiếu. Ở đây Xe trắng đang chiếu Vua đen.', fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', marks: { highlight: ['a8', 'b8', 'c8', 'd8', 'e8'] }, pieces: { a8: 'wR', e8: 'bK', e1: 'wK' } },
      { text: 'Bị chiếu thì phải cứu Vua ngay. Có 3 cách: đi Vua sang ô an toàn, chặn đường chiếu, hoặc ăn quân đang chiếu.' },
      { text: 'Vua không bao giờ được đi vào ô đang bị quân đối phương tấn công.' },
      { text: 'Mình cùng tập chiếu và thoát chiếu nhé!' },
    ],
    levels: [
      { type: 'move', goal: 'check', fen: '4k3/8/8/8/8/8/8/R3K3 w - - 0 1', prompt: 'Dùng Xe chiếu Vua đen.' },
      { type: 'move', goal: 'check', fen: '4k3/8/8/8/8/8/8/4KB2 w - - 0 1', prompt: 'Dùng Tượng chiếu Vua đen.' },
      { type: 'move', goal: 'escape', fen: '4k3/8/8/8/8/8/8/r3K3 w - - 0 1', prompt: 'Xe đen đang chiếu Vua trắng. Bạn đi Vua sang ô an toàn nhé.' },
      { type: 'move', goal: 'exact', moves: ['d2c1'], fen: '4k3/8/8/8/8/8/3B4/r3K3 w - - 0 1', prompt: 'Dùng Tượng chặn đường chiếu.', hint: 'Tượng đi chéo xuống ô giữa Xe đen và Vua trắng.' },
      { type: 'move', goal: 'exact', moves: ['a2a1'], fen: '4k3/8/8/8/8/8/R7/r3K3 w - - 0 1', prompt: 'Dùng Xe trắng ăn quân đang chiếu.', hint: 'Xe trắng ở ngay trên Xe đen đấy.' },
      { type: 'move', goal: 'escape', fen: '4k3/8/8/8/8/8/5q2/4K3 w - - 0 1', prompt: 'Hậu đen đang chiếu. Bạn cứu Vua bằng cách nào cũng được.' },
    ],
  },
  {
    id: 's1-9',
    title: 'Chiếu hết 1 nước',
    icon: '🏆',
    intro: [
      { text: 'Chiếu hết là khi Vua bị chiếu mà không còn cách nào thoát. Ai chiếu hết Vua đối phương là thắng ván cờ.' },
      { text: 'Ở đây Vua đen bị Xe chiếu, các ô trốn đều bị Tốt đen tự chặn. Đó là chiếu hết!', pieces: { a8: 'wR', g8: 'bK', f7: 'bP', g7: 'bP', h7: 'bP', g1: 'wK' }, marks: { highlight: ['g8'] } },
      { text: 'Giờ bạn tìm nước chiếu hết trong 1 nước nhé!' },
    ],
    levels: [
      { type: 'move', goal: 'mate', fen: '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', prompt: 'Chiếu hết bằng Xe.', hint: 'Vua đen bị chính Tốt của mình chặn. Đưa Xe lên hàng cuối.' },
      { type: 'move', goal: 'mate', fen: '6k1/1R6/8/8/8/8/8/R5K1 w - - 0 1', prompt: 'Hai Xe phối hợp chiếu hết.', hint: 'Một Xe giữ hàng 7, Xe kia lên hàng 8.' },
      { type: 'move', goal: 'mate', fen: '7k/8/6K1/8/8/8/8/Q7 w - - 0 1', prompt: 'Hậu chiếu hết, có Vua trắng giúp.', hint: 'Hậu đi chéo tới ô g7, hoặc lên hàng 8.' },
      { type: 'move', goal: 'mate', fen: 'k7/8/1K6/8/8/8/8/7Q w - - 0 1', prompt: 'Hậu chiếu hết Vua đen ở góc.', hint: 'Có 2 cách, một cách là đưa Hậu lên hàng 8.' },
      { type: 'move', goal: 'mate', fen: '6rk/6pp/8/6N1/8/8/8/6K1 w - - 0 1', prompt: 'Mã chiếu hết Vua đen bị vây kín.', hint: 'Mã nhảy tới ô f7.' },
      { type: 'move', goal: 'mate', fen: 'rnbqkbnr/ppppp2p/5p2/6p1/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 3', prompt: 'Bên đen vừa đi sai. Bạn chiếu hết ngay đi!', hint: 'Hậu trắng đi chéo tới ô h5.' },
    ],
  },
  {
    id: 's1-10',
    title: 'Nhập thành, bắt tốt qua đường, hòa cờ',
    icon: '🔀',
    intro: [
      { text: 'Nhập thành là nước đặc biệt: Vua đi 2 ô về phía Xe, Xe nhảy qua đứng cạnh Vua. Chỉ được làm khi Vua và Xe chưa đi lần nào, giữa chúng không có quân, và Vua không bị chiếu.', pieces: { e1: 'wK', h1: 'wR' }, marks: { highlight: ['g1', 'f1'] } },
      { text: 'Bắt tốt qua đường: khi Tốt đen vừa đi 2 ô và đứng ngay cạnh Tốt trắng, Tốt trắng được ăn chéo nó như thể nó chỉ đi 1 ô. Phải làm ngay nước sau.', pieces: { e5: 'wP', d5: 'bP' }, marks: { highlight: ['d6'] } },
      { text: 'Hòa cờ do hết nước đi: bên đến lượt không bị chiếu nhưng không còn nước nào đi được. Khi đó ván cờ hòa.' },
      { text: 'Mình cùng thử nhé!' },
    ],
    levels: [
      { type: 'move', goal: 'exact', moves: ['e1g1'], fen: '4k3/8/8/8/8/8/8/4K2R w K - 0 1', prompt: 'Nhập thành về phía Xe bên phải. Bạn chạm Vua rồi chạm ô g1.' },
      { type: 'move', goal: 'exact', moves: ['e1c1'], fen: '4k3/8/8/8/8/8/8/R3K3 w Q - 0 1', prompt: 'Nhập thành về phía Xe bên trái. Bạn chạm Vua rồi chạm ô c1.' },
      { type: 'move', goal: 'exact', moves: ['e5d6'], fen: '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', prompt: 'Tốt đen vừa đi 2 ô tới d5. Bạn bắt tốt qua đường nhé!', hint: 'Tốt trắng ăn chéo vào ô d6.' },
      { type: 'quiz', fen: '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', prompt: 'Đến lượt đen. Đây là chiếu hết hay hòa?', options: ['Chiếu hết', 'Hòa (hết nước đi)'], answer: 1, explain: 'Vua đen không bị chiếu nhưng không còn ô nào đi được, nên là hòa.' },
      { type: 'quiz', fen: '7k/6Q1/6K1/8/8/8/8/8 b - - 0 1', prompt: 'Đến lượt đen. Đây là chiếu hết hay hòa?', options: ['Chiếu hết', 'Hòa (hết nước đi)'], answer: 0, explain: 'Hậu đang chiếu Vua đen, Vua trắng bảo vệ Hậu, nên Vua đen không thoát được: chiếu hết.' },
    ],
  },
];

// Bài sau Step 1.
export const STEP1_LATER = [];

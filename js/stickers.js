// Sticker gắn với kỹ năng thật: chỉ nhận khi làm được việc cụ thể, không nhận chỉ vì mở app.
import { weekSummary } from './stats.js';

const done = (p, id) => !!(p.lessons && p.lessons[id] && p.lessons[id].done);
const solvedIn = (p, id) => Object.entries(p.puzzles || {}).filter(([k, v]) => k.startsWith(id + ':') && v.solved > 0).length;
const botWins = (p, level) => (p.history || []).filter((g) => g.level && g.level >= level && g.score === 1).length;
const familyGames = (p) => (p.history || []).filter((g) => !g.level).length;

export const STICKERS = [
  { id: 'board', icon: '🗺️', name: 'Nhà thám hiểm bàn cờ', how: 'Qua trạm Bàn cờ và tên ô', test: (p) => done(p, 's1-1') },
  { id: 'rook', icon: '🏰', name: 'Bạn của Xe', how: 'Qua trạm Xe', test: (p) => done(p, 's1-2') },
  { id: 'knight', icon: '🐴', name: 'Kỵ sĩ nhảy chữ L', how: 'Qua trạm Mã', test: (p) => done(p, 's1-6') },
  { id: 'promote', icon: '✨', name: 'Tốt hóa Hậu', how: 'Qua trạm Tốt và phong cấp', test: (p) => done(p, 's1-7') },
  { id: 'mate1', icon: '🏁', name: 'Chiếu hết đầu tiên', how: 'Qua trạm Chiếu hết 1 nước', test: (p) => done(p, 's1-9') },
  { id: 'step1', icon: '🎓', name: 'Đi hết Làng Tốt', how: 'Qua cả 10 trạm ở Làng Tốt', test: (p) => done(p, 's1-10') },
  { id: 'hanging', icon: '🎯', name: 'Thợ săn quân treo', how: 'Giải đúng 5 câu Ăn quân không được bảo vệ', test: (p) => solvedIn(p, 's2-1') >= 5 },
  { id: 'nfork', icon: '🍴', name: 'Mã bắt đôi', how: 'Giải đúng 3 câu Mã bắt đôi', test: (p) => solvedIn(p, 's2-2') >= 3 },
  { id: 'pin', icon: '📌', name: 'Bậc thầy ghim', how: 'Giải đúng 3 câu Ghim quân', test: (p) => solvedIn(p, 's2-3') >= 3 },
  { id: 'backrank', icon: '🧱', name: 'Chiếu hết hàng cuối', how: 'Giải đúng 3 câu Chiếu hết ở hàng cuối', test: (p) => solvedIn(p, 's2-4') >= 3 },
  { id: 'qmate', icon: '👑', name: 'Chiếu hết bằng Hậu', how: 'Giải đúng 3 câu Chiếu hết bằng Hậu và Vua', test: (p) => solvedIn(p, 's3-4') >= 3 },
  { id: 'rmate', icon: '🏯', name: 'Chiếu hết bằng Xe', how: 'Giải đúng 3 câu Chiếu hết bằng Xe và Vua', test: (p) => solvedIn(p, 's3-5') >= 3 },
  { id: 'nostale', icon: '⚠️', name: 'Không để hòa pat', how: 'Giải đúng 5 câu Cẩn thận hòa pat', test: (p) => solvedIn(p, 's3-6') >= 5 },
  { id: 'mate3', icon: '🎇', name: 'Nhìn xa 3 nước', how: 'Giải đúng 1 câu Chiếu hết 3 nước', test: (p) => solvedIn(p, 's5-1') + solvedIn(p, 's6-3') >= 1 },
  { id: 'win2', icon: '🥉', name: 'Thắng máy cấp 2', how: 'Thắng máy từ cấp 2 trở lên', test: (p) => botWins(p, 2) >= 1 },
  { id: 'win4', icon: '🥈', name: 'Thắng máy cấp 4', how: 'Thắng máy từ cấp 4 trở lên', test: (p) => botWins(p, 4) >= 1 },
  { id: 'win6', icon: '🥇', name: 'Thắng máy cấp 6', how: 'Thắng máy từ cấp 6 trở lên', test: (p) => botWins(p, 6) >= 1 },
  { id: 'family', icon: '🤝', name: 'Ván cờ gia đình', how: 'Đánh một ván tính điểm với người thân', test: (p) => familyGames(p) >= 1 },
  { id: 'daily5', icon: '🧩', name: 'Năm lần câu đố hôm nay', how: 'Làm xong Câu đố hôm nay 5 lần', test: (p) => (p.dailyCount || 0) >= 5 },
  { id: 'week4', icon: '🔥', name: 'Chăm chơi cả tuần', how: 'Chơi ít nhất 4 ngày trong một tuần', test: (p) => weekSummary(p).days >= 4 },
  { id: 'teacher', icon: '👨‍🏫', name: 'Nhà đố vui nhí', how: 'Ra đố cho bố mẹ một lần', test: (p) => (p.taught || 0) >= 1 },
  { id: 'challenge', icon: '🏅', name: 'Thử thách cả nhà', how: 'Giải được thử thách cả nhà của một tuần', test: (p) => (p.challengesSolved || 0) >= 1 },
];

// Ghi các sticker mới đạt được, trả về danh sách sticker mới.
export function checkStickers(p, now = new Date()) {
  p.stickers = p.stickers || {};
  const fresh = [];
  for (const s of STICKERS) {
    if (p.stickers[s.id]) continue;
    let ok = false;
    try { ok = s.test(p); } catch (e) { ok = false; }
    if (ok) { p.stickers[s.id] = now.toISOString(); fresh.push(s); }
  }
  return fresh;
}

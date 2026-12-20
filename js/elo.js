// Elo chuẩn: E = 1 / (1 + 10^((Rb - Ra)/400)); R' = R + K(S - E).
export const START_ELO = { adult: 800, kid: 400 };
export const ELO_FLOOR = 100;

export function expected(ra, rb) {
  return 1 / (1 + Math.pow(10, (rb - ra) / 400));
}

export function kFactor(kind, gamesPlayed) {
  if (kind === 'kid') return 40;
  return gamesPlayed < 30 ? 40 : 20;
}

export function newRating(ra, rb, score, k) {
  const r = Math.round(ra + k * (score - expected(ra, rb)));
  return Math.max(ELO_FLOOR, r);
}

// Cấp bậc cho trẻ em: hiện tên quân thay cho con số Elo.
export const RANKS = [
  { min: 0, name: 'Tốt', piece: 'wP' },
  { min: 500, name: 'Mã', piece: 'wN' },
  { min: 700, name: 'Tượng', piece: 'wB' },
  { min: 900, name: 'Xe', piece: 'wR' },
  { min: 1100, name: 'Hậu', piece: 'wQ' },
  { min: 1400, name: 'Vua', piece: 'wK' },
];

export function rankFor(elo) {
  let r = RANKS[0];
  for (const x of RANKS) if (elo >= x.min) r = x;
  return r;
}

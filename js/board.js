// Bàn cờ chạm để đi: vẽ 64 ô, quân, chấm nước đi, sao, tô sáng.
// Không dùng kéo thả, để trẻ em dễ thao tác.

export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

export function squareName(fileIdx, rankIdx) {
  return FILES[fileIdx] + (rankIdx + 1);
}

export function parseSquare(sq) {
  return { f: FILES.indexOf(sq[0]), r: parseInt(sq[1], 10) - 1 };
}

export class Board {
  constructor(container, opts = {}) {
    this.container = container;
    this.orientation = opts.orientation || 'white';
    this.showCoords = opts.showCoords !== false;
    this.pieces = {};          // { e4: 'wP' }
    this.marks = {};           // { dots, captures, stars, highlight, lastMove, check, hint, wrong }
    this.onTap = null;
    // Khung gồm cột số hàng bên trái, bàn cờ, hàng chữ cột bên dưới (nhãn nằm ngoài bàn).
    this.frame = document.createElement('div');
    this.frame.className = 'bframe' + (this.showCoords ? '' : ' nocoords');
    this.ranksEl = document.createElement('div');
    this.ranksEl.className = 'branks';
    this.el = document.createElement('div');
    this.el.className = 'board';
    this.filesEl = document.createElement('div');
    this.filesEl.className = 'bfiles';
    const corner = document.createElement('div');
    this.frame.append(this.ranksEl, this.el, corner, this.filesEl);
    this.container.innerHTML = '';
    this.container.appendChild(this.frame);
    this.el.addEventListener('click', (e) => {
      const sqEl = e.target.closest('.sq');
      if (sqEl && this.onTap) this.onTap(sqEl.dataset.sq);
    });
    this.render();
  }

  setOrientation(o) { this.orientation = o; this.render(); }
  setPieces(map) { this.pieces = { ...map }; this.render(); }
  setMarks(marks) { this.marks = marks || {}; this.render(); }
  update(map, marks) { this.pieces = { ...map }; this.marks = marks || {}; this.render(); }

  squaresInOrder() {
    const out = [];
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 8; col++) {
        const rankIdx = this.orientation === 'white' ? 7 - row : row;
        const fileIdx = this.orientation === 'white' ? col : 7 - col;
        out.push({ sq: squareName(fileIdx, rankIdx), fileIdx, rankIdx, row, col });
      }
    }
    return out;
  }

  render() {
    const m = this.marks;
    const has = (key, sq) => Array.isArray(m[key]) && m[key].includes(sq);
    let html = '';
    for (const s of this.squaresInOrder()) {
      const light = (s.fileIdx + s.rankIdx) % 2 === 1;
      const cls = ['sq', light ? 'light' : 'dark'];
      if (has('highlight', s.sq)) cls.push('hl');
      if (has('lastMove', s.sq)) cls.push('last');
      if (m.check === s.sq) cls.push('check');
      if (m.selected === s.sq) cls.push('sel');
      if (has('hint', s.sq)) cls.push('hint');
      if (has('wrong', s.sq)) cls.push('wrong');
      if (has('good', s.sq)) cls.push('good');
      let inner = '';
      const p = this.pieces[s.sq];
      if (p) inner += `<img class="pc" src="pieces/${p}.svg" alt="" draggable="false">`;
      if (has('stars', s.sq)) inner += '<span class="star">⭐</span>';
      if (has('dots', s.sq)) inner += p ? '<span class="cap"></span>' : '<span class="dot"></span>';
      if (m.labels && m.labels[s.sq]) inner += `<span class="label">${m.labels[s.sq]}</span>`;
      html += `<div class="${cls.join(' ')}" data-sq="${s.sq}">${inner}</div>`;
    }
    this.el.innerHTML = html;
    if (this.showCoords) {
      const white = this.orientation === 'white';
      const ranks = white ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
      const files = white ? FILES : [...FILES].reverse();
      this.ranksEl.innerHTML = ranks.map((r) => `<span>${r}</span>`).join('');
      this.filesEl.innerHTML = files.map((f) => `<span>${f}</span>`).join('');
    }
  }

  flash(sq, cls = 'good', ms = 500) {
    const el = this.el.querySelector(`[data-sq="${sq}"]`);
    if (!el) return;
    el.classList.add(cls);
    setTimeout(() => el.classList.remove(cls), ms);
  }
}

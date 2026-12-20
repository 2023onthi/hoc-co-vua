// Tool học cờ vua cho gia đình.
import { Chess } from '../vendor/chess.js';
import { Board } from './board.js';
import { initSpeech, speak, stopSpeech, setSpeechEnabled, sayableSquare, canSpeakVietnamese, voiceHelp } from './speech.js';
import { play as sfx, setSoundEnabled } from './sound.js';
import { load, save, addUsage, minutesLeft, newProfile, todayKey } from './store.js';
import { kFactor, newRating, rankFor } from './elo.js';
import { BOT_LEVELS, chooseMove, adjustKidLevel, simpleBest } from './bots.js';
import { Engine } from './engine.js';
import { STEP1, GUIDE, pieceMoves, optimalMoves, starsFor, findSquareStars, demoDots, promoteType, evaluateMove } from './lessons.js';
import { renderCheck } from './check.js';
import { STEP2 } from './puzzles.js';
import { STEP3 } from './puzzles3.js';
import { STEP4, STEP5, STEP6 } from './puzzles456.js';
import { STICKERS, checkStickers } from './stickers.js';
import { puzzleRating, puzzleElo, recordPuzzle, dueReviews, dailySet, dailyDone, DAILY_COUNT } from './review.js';
import { logEvent, weekSummary, weekStart, weekLabel, badges, eloChartSVG, weeklyReport } from './stats.js';

const STEPS = [
  { id: 1, title: 'Step 1: Làm quen với cờ vua', lessons: STEP1 },
  { id: 2, title: 'Step 2: Câu đố theo chủ đề', lessons: STEP2 },
  { id: 3, title: 'Step 3: Câu đố nâng cao', lessons: STEP3 },
  // Step 4 đến 6: anh duyệt ngày 20/12/2026. Đặt pending: true cho Step nào còn chờ duyệt thì chỉ người lớn thấy.
  { id: 4, title: 'Step 4: Chiến thuật phối hợp', lessons: STEP4 },
  { id: 5, title: 'Step 5: Tính xa hơn', lessons: STEP5 },
  { id: 6, title: 'Step 6: Tổng hợp', lessons: STEP6 },
];
function visibleSteps(p) { return STEPS.filter((st) => !st.pending || p.kind === 'adult'); }
function stepDone(p, step) { return step.lessons.every((L) => p.lessons[L.id] && p.lessons[L.id].done); }
// Học vượt: số câu và số câu phải đúng
const SKIP_TEST = { kid: { count: 8, pass: 6 }, adult: { count: 10, pass: 8 } };
const ALL_LESSONS = STEPS.flatMap((st) => st.lessons);
// Mỗi Step là một vùng đất trên bản đồ phiêu lưu.
const LANDS = {
  1: { name: 'Làng Tốt', icon: '🏡', cls: 'land1' },
  2: { name: 'Rừng Mã', icon: '🌳', cls: 'land2' },
  3: { name: 'Núi Tượng', icon: '⛰️', cls: 'land3' },
  4: { name: 'Sông Xe', icon: '🌊', cls: 'land4' },
  5: { name: 'Lâu đài Hậu', icon: '🏰', cls: 'land5' },
  6: { name: 'Ngai vàng của Vua', icon: '👑', cls: 'land6' },
};
const lessonTitles = () => Object.fromEntries(ALL_LESSONS.map((L) => [L.id, L.title]));
function stepOf(lesson) { return STEPS.find((st) => st.lessons.includes(lesson)); }

// Khóa của một câu đố: 's2-3:1' = bài s2-3, câu thứ 2.
function puzzleByKey(key) {
  const [id, i] = key.split(':');
  const lesson = ALL_LESSONS.find((L) => L.id === id);
  const step = lesson && stepOf(lesson);
  if (!step || step.id < 2) return null;
  const idx = parseInt(i, 10);
  const lv = lesson.levels[idx];
  return lv ? { lesson, step, idx, lv, rating: puzzleRating(step.id, step.lessons.indexOf(lesson), idx) } : null;
}
// Các câu đố người này được làm (bài đã mở), theo thứ tự bài.
function puzzleKeysFor(p) {
  const keys = [];
  for (const step of STEPS) {
    if (step.id < 2 || step.pending) continue;
    step.lessons.forEach((L, i) => {
      if (!lessonUnlocked(p, step, i)) return;
      L.levels.forEach((_, j) => keys.push(`${L.id}:${j}`));
    });
  }
  return keys;
}

const KID_MAX_LEVEL = 6;   // bé tự lên tới cấp 6 (hết bot tập sự)
const app = document.getElementById('app');
let state = load();
let current = null;        // hồ sơ đang dùng
let screen = 'profiles';
let engine = null;
let gameToken = 0;         // để bỏ nước đi của máy khi đã rời ván

export function getEngine() {
  if (!engine) engine = new Engine();
  return engine;
}

function persist() { try { save(state); } catch (e) { /* máy không cho lưu: vẫn chơi được */ } }

// ---------- Sao lưu bằng mã (trang không cho tải file về) ----------
export function backupCode(st) {
  const json = JSON.stringify(st);
  return 'COVUA1:' + btoa(unescape(encodeURIComponent(json)));
}
export function parseBackup(code) {
  const t = String(code || '').trim();
  if (!t.startsWith('COVUA1:')) throw new Error('Mã sao lưu không đúng dạng');
  const st = JSON.parse(decodeURIComponent(escape(atob(t.slice(7)))));
  if (!st || st.version !== 1 || !Array.isArray(st.profiles) || !st.profiles.length) throw new Error('Mã sao lưu không đọc được');
  return st;
}
function hasProgress() {
  return state.profiles.some((p) => p.games > 0 || Object.keys(p.lessons || {}).length > 0);
}
function backupOverdue() {
  if (!hasProgress()) return false;
  if (!state.lastBackup) return true;
  return Date.now() - new Date(state.lastBackup).getTime() > 7 * 24 * 3600 * 1000;
}

// Hộp hỏi xác nhận vẽ trong trang (không dùng confirm() vì một số nơi chặn nó).
function askConfirm(text, yes = 'Đồng ý', no = 'Thôi') {
  return new Promise((resolve) => {
    const div = document.createElement('div');
    div.className = 'overlay';
    div.innerHTML = `<div class="center-card"><p class="ask">${esc(text)}</p><div class="actions"><button class="btn" data-a="no">${esc(no)}</button><button class="btn primary" data-a="yes">${esc(yes)}</button></div></div>`;
    app.appendChild(div);
    div.querySelector('[data-a="yes"]').onclick = () => { div.remove(); resolve(true); };
    div.querySelector('[data-a="no"]').onclick = () => { div.remove(); resolve(false); };
  });
}
function applySettings() {
  setSpeechEnabled(state.settings.voice);
  setSoundEnabled(state.settings.sound);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function setScreen(name, html) {
  screen = name;
  gameToken++;
  stopSpeech();
  app.innerHTML = html;
  window.scrollTo(0, 0);
}

function header(title, backFn) {
  return `<header class="top"><button class="back" data-act="back" aria-label="Quay lại">←</button><h1>${esc(title)}</h1>${current && current.kind === 'kid' && current.dailyMinutes ? `<span class="timer">⏱ ${Math.ceil(minutesLeft(current))} phút</span>` : '<span></span>'}</header>`;
}

function bindBack(fn) {
  const b = app.querySelector('[data-act="back"]');
  if (b) b.onclick = fn;
}

// ---------- Hồ sơ ----------
function renderProfiles() {
  current = null;
  const cards = state.profiles.map((p) => {
    const sub = p.kind === 'kid' ? `Cấp bậc: ${rankFor(p.elo).name}` : `🔒 Elo ${p.elo}`;
    return `<button class="profile" data-id="${p.id}"><span class="avatar">${p.avatar}</span><span class="pname">${esc(p.name)}</span><span class="psub">${sub}</span></button>`;
  }).join('');
  setScreen('profiles', `
    <div class="welcome"><div class="guide">${GUIDE.avatar}</div><h1>Phiêu lưu cờ vua</h1><p>Hôm nay ai vào phiêu lưu?</p></div>
    <div class="profiles">${cards}</div>
    ${backupOverdue() ? '<p class="note">Đã hơn 7 ngày chưa sao lưu. Người lớn vào phần bên dưới để sao chép mã sao lưu.</p>' : ''}
    <p class="note" id="novoice" hidden></p>
    <div class="actions"><button class="btn" data-act="week">🏆 Thành tích tuần của cả nhà</button></div>
    <div class="footer-links"><button class="link" data-act="manage">⚙️ Dành cho người lớn</button></div>`);
  app.querySelectorAll('.profile').forEach((b) => {
    b.onclick = () => openProfile(state.profiles.find((p) => p.id === b.dataset.id));
  });
  app.querySelector('[data-act="manage"]').onclick = () => adultGate(renderManage);
  app.querySelector('[data-act="week"]').onclick = renderWeekBoard;
  // Giọng đọc của Claude được nạp sau vài giây, nên chờ rồi mới báo thiếu giọng.
  setTimeout(() => { const n = app.querySelector('#novoice'); if (n && screen === 'profiles') { n.textContent = `🔇 ${voiceHelp()}`; n.hidden = canSpeakVietnamese(); } }, 2500);
}

function openProfile(p) {
  if (p.kind === 'kid' && minutesLeft(p) <= 0) {
    timeUp(p);
    return;
  }
  if (p.kind === 'adult' && isOwner(p)) { adultGate(() => { current = p; renderHome(); }, `${p.avatar} ${p.name}`); return; }
  current = p;
  renderHome();
}

function timeUp(p) {
  const msg = `Hôm nay ${p.name} đã chơi đủ ${p.dailyMinutes} phút rồi. Nghỉ ngơi thôi, mai ${GUIDE.name} chờ bạn nhé!`;
  setScreen('timeup', `<div class="center-card"><div class="guide big">${GUIDE.avatar}</div><h2>Hẹn gặp lại ngày mai!</h2><p>${esc(msg)}</p><button class="btn primary" data-act="ok">Về trang đầu</button></div>`);
  speak(msg);
  app.querySelector('[data-act="ok"]').onclick = renderProfiles;
}

// Câu hỏi nhỏ để trẻ không tự vào phần người lớn.
// ---------- Khóa phần người lớn: mã 4 số do người lớn tự đặt, lưu dạng băm ----------
async function hashPin(pin, salt) {
  const data = new TextEncoder().encode(`covua:${salt}:${pin}`);
  const buf = await globalThis.crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function setPin(pin) {
  const salt = [...globalThis.crypto.getRandomValues(new Uint8Array(8))].map((b) => b.toString(16).padStart(2, '0')).join('');
  state.settings.pinSalt = salt;
  state.settings.pinHash = await hashPin(pin, salt);
  delete state.settings.pin;
  persist();
}
async function checkPin(pin) {
  if (!state.settings.pinHash) return false;
  return (await hashPin(pin, state.settings.pinSalt)) === state.settings.pinHash;
}

const pinInput = (id) => `<input id="${id}" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" class="input big">`;

// Hồ sơ người lớn cần mã khóa (mặc định hồ sơ người lớn đầu tiên, thường là Bố).
// Các hồ sơ người lớn khác vào thẳng, không có mục Kiểm tra máy.
function ownerProfile() {
  const adults = state.profiles.filter((x) => x.kind === 'adult');
  return adults.find((x) => x.id === state.settings.ownerId) || adults[0] || null;
}
function isOwner(p) { const o = ownerProfile(); return !!o && !!p && o.id === p.id; }

function adultGate(next, title = 'Dành cho người lớn') {
  if (!state.settings.pinHash) { setPinScreen(next, title); return; }
  setScreen('gate', `${header(title)}
    <div class="center-card"><p>Nhập mã khóa 4 số của người lớn:</p>${pinInput('gate')}
    <button class="btn primary" data-act="ok">Vào</button><p class="err" id="err"></p>
    <button class="link" data-act="forgot">Quên mã?</button></div>`);
  bindBack(renderProfiles);
  const go = async () => {
    if (await checkPin(app.querySelector('#gate').value)) next();
    else { app.querySelector('#err').textContent = 'Mã chưa đúng.'; app.querySelector('#gate').value = ''; }
  };
  app.querySelector('[data-act="ok"]').onclick = go;
  app.querySelector('#gate').onkeydown = (e) => { if (e.key === 'Enter') go(); };
  app.querySelector('[data-act="forgot"]').onclick = () => forgotPin(next, title);
}

function setPinScreen(next, title) {
  setScreen('setpin', `${header('Đặt mã khóa')}
    <div class="center-card"><p>Lần đầu vào phần người lớn, anh đặt một mã 4 số. Mã này dùng để mở phần cài đặt và hồ sơ chính của người lớn (mặc định hồ sơ Bố).</p>
    <label>Mã mới${pinInput('p1')}</label><label>Nhập lại mã${pinInput('p2')}</label>
    <button class="btn primary" data-act="ok">Lưu mã</button><p class="err" id="err"></p></div>`);
  bindBack(renderProfiles);
  app.querySelector('[data-act="ok"]').onclick = async () => {
    const a = app.querySelector('#p1').value, b = app.querySelector('#p2').value;
    if (!/^\d{4}$/.test(a)) { app.querySelector('#err').textContent = 'Mã phải gồm đúng 4 chữ số.'; return; }
    if (a !== b) { app.querySelector('#err').textContent = 'Hai lần nhập chưa giống nhau.'; return; }
    await setPin(a);
    next();
  };
}

// Quên mã: trả lời phép nhân 2 chữ số, rồi đặt mã mới.
function forgotPin(next, title) {
  const a = 12 + Math.floor(Math.random() * 28);
  const b = 12 + Math.floor(Math.random() * 8);
  setScreen('forgot', `${header('Quên mã khóa')}
    <div class="center-card"><p>Để đặt lại mã, anh tính giúp (được dùng máy tính):</p><h2>${a} × ${b} = ?</h2>
    <input id="ans" inputmode="numeric" autocomplete="off" class="input big">
    <button class="btn primary" data-act="ok">Tiếp</button><p class="err" id="err"></p></div>`);
  bindBack(renderProfiles);
  app.querySelector('[data-act="ok"]').onclick = () => {
    if (parseInt(app.querySelector('#ans').value, 10) === a * b) setPinScreen(next, title);
    else app.querySelector('#err').textContent = 'Chưa đúng.';
  };
}

// ---------- Trang chính của một hồ sơ ----------
function renderHome() {
  const p = current;
  const kid = p.kind === 'kid';
  const rank = rankFor(p.elo);
  const rating = kid
    ? `<span class="rank"><img src="pieces/${rank.piece}.svg" alt=""> Cấp bậc ${rank.name}</span>`
    : `<span class="rank">Elo ${p.elo} · ${p.games} ván</span>`;
  setScreen('home', `${header(`${p.avatar} ${p.name}`)}
    <div class="home-rating">${rating}</div>
    <div class="tiles">
      <button class="tile" data-act="learn"><span>🗺️</span>Phiêu lưu</button>
      <button class="tile" data-act="play"><span>♟️</span>Đánh với máy</button>
      <button class="tile" data-act="duo"><span>👨‍👧</span>Hai người cùng máy</button>
      ${dailyTile(p)}
      <button class="tile" data-act="progress"><span>📈</span>Hành trình của ${kid ? 'bạn' : 'tôi'}</button>
      <button class="tile" data-act="stickers"><span>📒</span>Sổ sticker <small class="muted">${Object.keys(p.stickers || {}).length}/${STICKERS.length}</small></button>
      ${kid && teachLessons(p).length && state.profiles.length > 1 ? '<button class="tile" data-act="teach"><span>👨‍🏫</span>Đố bố mẹ</button>' : ''}
      ${isOwner(p) ? '<button class="tile" data-act="check"><span>🔧</span>Kiểm tra máy</button>' : ''}
    </div>`);
  bindBack(renderProfiles);
  app.querySelector('[data-act="learn"]').onclick = renderLessonList;
  app.querySelector('[data-act="play"]').onclick = renderPlaySetup;
  app.querySelector('[data-act="duo"]').onclick = renderDuoSetup;
  app.querySelector('[data-act="progress"]').onclick = renderProgress;
  app.querySelector('[data-act="stickers"]').onclick = renderStickers;
  const tch = app.querySelector('[data-act="teach"]');
  if (tch) tch.onclick = renderTeachPick;
  const dt = app.querySelector('[data-act="daily"]');
  if (dt) dt.onclick = startDaily;
  const c = app.querySelector('[data-act="check"]');
  if (c) c.onclick = () => renderCheck(app, { header, bindBack, back: renderHome, getEngine, setScreen });
  if (kid) speak(`Chào ${p.name}! Hôm nay mình chơi gì nào?`);
  // Tải sẵn máy đánh cờ (mất vài giây trên điện thoại) để lúc vào ván không phải chờ.
  if (!kid || (p.botLevel || 1) >= 3) setTimeout(() => getEngine().init().catch(() => {}), 1500);
}

// ---------- Danh sách bài học ----------
// Step sau tự mở khi bạn học xong (hoặc học vượt) Step trước. Bố mẹ vẫn khóa được từng Step.
function lessonUnlocked(p, step, idx) {
  if (p.kind === 'adult') return true;
  if (step.pending) return false;
  if (step.id >= 2) {
    if (state.settings[`step${step.id}Locked`]) return false;
    const prevStep = STEPS.find((st) => st.id === step.id - 1);
    if (!stepDone(p, prevStep)) return false;
  }
  if (idx === 0) return true;
  const prev = p.lessons[step.lessons[idx - 1].id];
  return !!(prev && prev.done);
}

function stepLockNote(p, step) {
  if (p.kind === 'adult') return step.pending ? 'Phần này đang chờ anh duyệt, trẻ em chưa thấy.' : '';
  if (step.id < 2) return '';
  if (state.settings[`step${step.id}Locked`]) return 'Bố mẹ đang khóa vùng đất này.';
  const prevStep = STEPS.find((st) => st.id === step.id - 1);
  if (!stepDone(p, prevStep)) return `Bạn đi hết ${LANDS[step.id - 1].name}, hoặc thử Nhảy cóc bên dưới, là mở được vùng đất này.`;
  return '';
}

function canSkip(p, step) {
  if (step.pending || stepDone(p, step)) return false;
  if (p.kind === 'kid' && state.settings[`step${step.id}Locked`]) return false;
  return true;
}

function renderLessonList() {
  const p = current;
  let guidePlaced = false;
  const sections = visibleSteps(p).map((step) => {
    const land = LANDS[step.id];
    const items = step.lessons.map((L, i) => {
      const prog = p.lessons[L.id];
      const open = lessonUnlocked(p, step, i);
      const isDone = !!(prog && prog.done);
      const here = open && !isDone && !guidePlaced;
      if (here) guidePlaced = true;
      const stars = isDone ? '⭐'.repeat(prog.stars) + '☆'.repeat(3 - prog.stars) : '';
      return `<div class="stop ${i % 2 ? 'right' : 'left'}">${here ? `<span class="here" aria-label="Bạn đang ở đây">${GUIDE.avatar}</span>` : ''}
        <button class="station ${open ? '' : 'locked'} ${isDone ? 'done' : ''}" data-id="${L.id}" ${open ? '' : 'disabled'}>
        <span class="sicon">${open ? L.icon : '🔒'}</span><span class="stitle">Trạm ${i + 1}. ${esc(L.title)}</span><span class="sstars">${stars}</span></button></div>`;
    }).join('');
    const note = stepLockNote(p, step);
    const doneCount = step.lessons.filter((L) => p.lessons[L.id] && p.lessons[L.id].done).length;
    return `<section class="land ${land.cls}"><h2 class="step-title">${land.icon} ${esc(land.name)}<small>${esc(step.title)} · ${doneCount}/${step.lessons.length}</small></h2>
      ${note ? `<p class="note">${esc(note)}</p>` : ''}
      ${canSkip(p, step) ? `<button class="btn skip" data-skip="${step.id}">🐸 Nhảy cóc qua ${esc(land.name)}: ${SKIP_TEST[p.kind].count} thử thách</button>` : ''}
      <div class="map path">${items}</div></section>`;
  }).join('');
  setScreen('lessons', `${header('Bản đồ phiêu lưu')}${sections}`);
  bindBack(renderHome);
  app.querySelectorAll('.station[data-id]').forEach((b) => {
    b.onclick = () => startLesson(ALL_LESSONS.find((L) => L.id === b.dataset.id));
  });
  app.querySelectorAll('[data-skip]').forEach((b) => { b.onclick = () => skipIntro(STEPS.find((st) => st.id === +b.dataset.skip)); });
  const h = app.querySelector('.here');
  if (h && h.scrollIntoView) setTimeout(() => h.scrollIntoView({ block: 'center' }), 50);
}

// ---------- Một bài học ----------
function startLesson(lesson) {
  const ctx = { lesson, step: 0, levelIdx: 0, levelStars: [] };
  showIntro(ctx);
}

function introMarks(slide) {
  const marks = { ...(slide.marks || {}) };
  if (slide.dots) {
    const [type, sq, own = [], enemy = []] = slide.dots;
    marks.dots = demoDots(type, sq, own, enemy);
  }
  return marks;
}

function showIntro(ctx) {
  const slide = ctx.lesson.intro[ctx.step];
  const last = ctx.step === ctx.lesson.intro.length - 1;
  setScreen('intro', `${header(ctx.lesson.title)}
    <div class="speech"><span class="guide">${GUIDE.avatar}</span><p>${esc(slide.text)}</p><button class="icon" data-act="again" aria-label="Đọc lại">🔊</button></div>
    ${slide.show ? `<div class="show">${esc(slide.show)}</div>` : ''}
    <div class="board-wrap" id="bw"></div>
    <div class="actions"><button class="btn primary big" data-act="next">${last ? 'Bắt đầu chơi ▶' : 'Tiếp ▶'}</button></div>`);
  bindBack(ctx.back || renderLessonList);
  const board = new Board(app.querySelector('#bw'));
  board.update(slide.pieces || {}, introMarks(slide));
  speak(slide.text);
  app.querySelector('[data-act="again"]').onclick = () => speak(slide.text);
  app.querySelector('[data-act="next"]').onclick = () => {
    if (last) { ctx.levelIdx = 0; playLevel(ctx); } else { ctx.step++; showIntro(ctx); }
  };
}

function playLevel(ctx) {
  const lv = ctx.lesson.levels[ctx.levelIdx];
  if (lv.type === 'find') playFind(ctx, lv);
  else if (lv.type === 'move') playMove(ctx, lv);
  else if (lv.type === 'quiz') playQuiz(ctx, lv);
  else playCollect(ctx, lv);
}

function levelHeader(ctx) {
  const n = ctx.lesson.levels.length;
  return n > 1 ? `<div class="progress">Màn ${ctx.levelIdx + 1}/${n}</div>` : '';
}

function playFind(ctx, lv) {
  let round = 0;
  let firstTry = 0;
  let missesThisRound = 0;
  setScreen('find', `${header(ctx.lesson.title)}${levelHeader(ctx)}
    <div class="speech"><span class="guide">${GUIDE.avatar}</span><p id="prompt"></p><button class="icon" data-act="again" aria-label="Đọc lại">🔊</button></div>
    <div class="board-wrap" id="bw"></div><div class="score" id="score"></div>`);
  bindBack(ctx.back || renderLessonList);
  const board = new Board(app.querySelector('#bw'));
  const ask = () => {
    const t = lv.targets[round];
    missesThisRound = 0;
    app.querySelector('#prompt').innerHTML = `Chạm vào ô <b class="sqname">${t}</b>`;
    app.querySelector('#score').textContent = `Câu ${round + 1}/${lv.targets.length}`;
    board.update({}, {});
    speak(`Bạn chạm vào ô ${sayableSquare(t)} nhé`);
  };
  app.querySelector('[data-act="again"]').onclick = () => speak(`Ô ${sayableSquare(lv.targets[round])}`);
  board.onTap = (sq) => {
    const t = lv.targets[round];
    if (sq === t) {
      if (missesThisRound === 0) firstTry++;
      sfx('good');
      board.update({}, { good: [sq], labels: { [sq]: sq } });
      round++;
      if (round >= lv.targets.length) {
        setTimeout(() => finishLevel(ctx, findSquareStars(firstTry, lv.targets.length)), 700);
      } else setTimeout(ask, 800);
    } else {
      missesThisRound++;
      sfx('wrong');
      const hint = missesThisRound >= 2
        ? `Ô ${sayableSquare(t)} ở cột ${sayableSquare(t).split(' ')[0]}, hàng ${t[1]}.`
        : 'Chưa đúng rồi, bạn thử lại nhé.';
      const marks = { wrong: [sq], labels: { [sq]: sq } };
      if (missesThisRound >= 2) marks.highlight = ['1', '2', '3', '4', '5', '6', '7', '8'].map((r) => t[0] + r);
      board.update({}, marks);
      speak(hint);
    }
  };
  ask();
}

function playCollect(ctx, lv) {
  const own = new Set(lv.blockers || []);
  const stars = new Set(lv.stars || []);
  const enemies = new Map((lv.enemies || []).map((e) => [e.sq, e.p]));
  let pos = lv.piece.sq;
  let moves = 0;
  let selected = false;
  const optimal = optimalMoves(lv);
  let type = lv.piece.type;

  setScreen('collect', `${header(ctx.lesson.title)}${levelHeader(ctx)}
    <div class="speech"><span class="guide">${GUIDE.avatar}</span><p id="prompt">Chạm vào quân của bạn, rồi chạm vào ô muốn đi.</p></div>
    <div class="board-wrap" id="bw"></div>
    <div class="score"><span id="moves">Số nước: 0</span> · <span>Gợi ý: ${optimal} nước</span></div>
    <div class="actions"><button class="btn" data-act="reset">↺ Chơi lại màn này</button></div>`);
  bindBack(ctx.back || renderLessonList);
  const board = new Board(app.querySelector('#bw'));
  const draw = (extra = {}) => {
    const pieces = { [pos]: 'w' + type };
    for (const b of own) pieces[b] = 'wP';
    for (const [sq, p] of enemies) pieces[sq] = p;
    const marks = { stars: [...stars], ...extra };
    if (selected) {
      marks.selected = pos;
      marks.dots = pieceMoves(type, pos, own, new Set(enemies.keys()));
    }
    board.update(pieces, marks);
  };
  draw();
  if (ctx.levelIdx === 0) speak('Chạm vào quân của bạn, rồi chạm vào ô muốn đi. Ăn hết ngôi sao nhé!');
  app.querySelector('[data-act="reset"]').onclick = () => playCollect(ctx, lv);
  board.onTap = (sq) => {
    if (sq === pos) { selected = !selected; draw(); return; }
    if (!selected) {
      if (own.has(sq)) speak('Đây là quân Tốt đứng chặn đường. Bạn chạm vào quân của bạn nhé.');
      else { selected = true; draw(); }
      return;
    }
    const legal = pieceMoves(type, pos, own, new Set(enemies.keys()));
    if (!legal.includes(sq)) {
      sfx('wrong');
      draw({ wrong: [sq] });
      return;
    }
    const from = pos;
    pos = sq;
    moves++;
    let got = false;
    if (stars.has(sq)) { stars.delete(sq); got = true; }
    if (enemies.has(sq)) { enemies.delete(sq); got = true; }
    sfx(got ? 'star' : 'move');
    const newType = promoteType(type, sq);
    if (newType !== type) { type = newType; sfx('good'); speak('Tốt đã tới hàng cuối và được phong thành Hậu!'); }
    selected = true;
    app.querySelector('#moves').textContent = `Số nước: ${moves}`;
    if (stars.size === 0 && enemies.size === 0) {
      selected = false;
      draw({ lastMove: [from, sq] });
      setTimeout(() => finishLevel(ctx, starsFor(moves, optimal), moves, optimal), 600);
    } else draw({ lastMove: [from, sq] });
  };
}

function piecesFromChess(chess) {
  const out = {};
  for (const row of chess.board()) for (const c of row) if (c) out[c.square] = c.color + c.type.toUpperCase();
  return out;
}

function starsByTries(tries) { return tries <= 1 ? 3 : tries === 2 ? 2 : 1; }

// Màn "đi một nước": chiếu, thoát chiếu, chiếu hết, nước đặc biệt.
function playMove(ctx, lv) {
  const chess = new Chess(lv.fen);
  let selected = null;
  let tries = 0;
  let done = false;
  // Bài chiếu hết nhiều nước: bạn đi các nước trong plan.moves, máy đáp bằng plan.replies, rồi bạn chiếu hết.
  const plan = lv.goal === 'line' ? { moves: lv.moves.slice(0, 1), replies: [lv.reply] }
    : lv.goal === 'seq' ? { moves: lv.moves, replies: lv.replies } : null;
  let stage = 0;
  const backFn = ctx.back || renderLessonList;
  setScreen('move', `${header(ctx.lesson.title)}${levelHeader(ctx)}
    <div class="speech"><span class="guide">${GUIDE.avatar}</span><p id="prompt">${esc(lv.prompt)}</p><button class="icon" data-act="again" aria-label="Đọc lại">🔊</button></div>
    <div class="board-wrap" id="bw"></div><div class="score" id="msg"></div>`);
  bindBack(backFn);
  const board = new Board(app.querySelector('#bw'));
  const kingSq = () => { for (const row of chess.board()) for (const c of row) if (c && c.type === 'k' && c.color === chess.turn()) return c.square; return null; };
  const draw = (extra = {}) => {
    const marks = { ...extra };
    if (chess.inCheck()) marks.check = kingSq();
    if (selected) { marks.selected = selected; marks.dots = chess.moves({ square: selected, verbose: true }).map((m) => m.to); }
    board.update(piecesFromChess(chess), marks);
  };
  draw();
  speak(lv.prompt);
  app.querySelector('[data-act="again"]').onclick = () => speak(lv.prompt);
  board.onTap = (sq) => {
    if (done) return;
    const piece = chess.get(sq);
    if (piece && piece.color === chess.turn()) { selected = selected === sq ? null : sq; draw(); return; }
    if (!selected) return;
    const cands = chess.moves({ square: selected, verbose: true }).filter((m) => m.to === sq);
    if (!cands.length) { sfx('wrong'); selected = null; draw({ wrong: [sq] }); return; }
    const mv = cands.find((m) => m.promotion === 'q') || cands[0];
    tries++;
    if (plan && stage < plan.moves.length && plan.moves[stage].slice(0, 4) === mv.from + mv.to) {
      tries--; // nước đúng ở giữa không tính là một lần thử: sao tính theo số lần đi sai
      chess.move(mv);
      selected = null; done = true;
      sfx('good');
      draw({ good: [mv.to], lastMove: [mv.from, mv.to] });
      setTimeout(() => {
        if (!app.querySelector('#bw')) return; // đã rời màn hình
        const rep = plan.replies[stage];
        let r = null;
        try { r = chess.move({ from: rep.slice(0, 2), to: rep.slice(2, 4), promotion: rep[4] }); } catch (e) { r = null; }
        if (!r) { const ms = chess.moves({ verbose: true }); r = chess.move(ms[0]); }
        sfx('move');
        stage++; done = false;
        const t = stage < plan.moves.length ? 'Bên đen đã đi. Bạn đi tiếp nhé!' : 'Bên đen đã đi. Giờ bạn chiếu hết nhé!';
        app.querySelector('#prompt').textContent = t;
        app.querySelector('#msg').textContent = '';
        draw({ lastMove: [r.from, r.to] });
        speak(t);
      }, 900);
      return;
    }
    const ok = plan ? (stage === plan.moves.length && (mv.san || '').endsWith('#')) : evaluateMove(lv, lv.fen, mv);
    if (ok) {
      chess.move(mv);
      done = true; selected = null;
      sfx('good');
      draw({ good: [mv.to], lastMove: [mv.from, mv.to] });
      setTimeout(() => finishLevel(ctx, starsByTries(tries)), 900);
    } else {
      sfx('wrong');
      selected = null;
      if (ctx.mode !== 'teach') { logEvent(current, 'wrong', { lesson: lv.src ? lv.src.split(':')[0] : ctx.lesson.id }); persist(); }
      let msg = tries >= 2 && lv.hint ? `Gợi ý: ${lv.hint}` : 'Chưa đúng, bạn thử nước khác nhé.';
      if (lv.goal === 'mate' || plan) {
        const t = new Chess(chess.fen()); t.move(mv);
        if (t.isStalemate()) msg = 'Hòa pat rồi! Vua đen không bị chiếu mà hết nước đi. Bạn thử nước khác nhé.';
      }
      app.querySelector('#msg').textContent = msg;
      draw({ wrong: [sq] });
      speak(msg);
    }
  };
}

// Câu hỏi chọn đáp án (chiếu hết hay hòa).
function playQuiz(ctx, lv) {
  const chess = new Chess(lv.fen);
  let tries = 0;
  setScreen('quiz', `${header(ctx.lesson.title)}${levelHeader(ctx)}
    <div class="speech"><span class="guide">${GUIDE.avatar}</span><p>${esc(lv.prompt)}</p><button class="icon" data-act="again" aria-label="Đọc lại">🔊</button></div>
    <div class="board-wrap" id="bw"></div>
    <div class="actions">${lv.options.map((o, i) => `<button class="btn big" data-opt="${i}">${esc(o)}</button>`).join('')}</div>
    <div class="score" id="msg"></div>`);
  bindBack(ctx.back || renderLessonList);
  const board = new Board(app.querySelector('#bw'));
  let ksq = null;
  for (const row of chess.board()) for (const c of row) if (c && c.type === 'k' && c.color === chess.turn()) ksq = c.square;
  board.update(piecesFromChess(chess), chess.inCheck() ? { check: ksq } : { highlight: [ksq] });
  speak(lv.prompt);
  app.querySelector('[data-act="again"]').onclick = () => speak(lv.prompt);
  app.querySelectorAll('[data-opt]').forEach((b) => {
    b.onclick = () => {
      tries++;
      if (parseInt(b.dataset.opt, 10) === lv.answer) {
        sfx('good');
        app.querySelector('#msg').textContent = lv.explain;
        speak(`Đúng rồi! ${lv.explain}`);
        app.querySelectorAll('[data-opt]').forEach((x) => { x.disabled = true; });
        setTimeout(() => finishLevel(ctx, starsByTries(tries)), 2500);
      } else {
        sfx('wrong');
        logEvent(current, 'wrong', { lesson: ctx.lesson.id });
        persist();
        app.querySelector('#msg').textContent = 'Chưa đúng, bạn nhìn kỹ lại nhé.';
        speak('Chưa đúng, bạn nhìn kỹ lại nhé.');
      }
    };
  });
}

function finishLevel(ctx, stars, moves, optimal) {
  ctx.levelStars[ctx.levelIdx] = stars;
  const lvNow = ctx.lesson.levels[ctx.levelIdx];
  const pkey = lvNow.src || `${ctx.lesson.id}:${ctx.levelIdx}`;
  const pz = puzzleByKey(pkey);
  if (ctx.mode !== 'teach') {
    logEvent(current, 'level', { stars, puzzle: !!pz });
    if (pz) recordPuzzle(current, pkey, stars === 3, pz.rating);
    persist();
    awardStickers(current);
  }
  const lastLevel = ctx.levelIdx === ctx.lesson.levels.length - 1;
  const praise = stars === 3 ? 'Tuyệt vời!' : stars === 2 ? 'Giỏi lắm!' : 'Bạn làm được rồi!';
  const extra = moves !== undefined && moves > optimal ? `Bạn đi ${moves} nước. Có cách chỉ cần ${optimal} nước đấy.` : '';
  sfx('win');
  setScreen('levelDone', `${header(ctx.lesson.title)}
    <div class="center-card"><div class="guide big">${GUIDE.avatar}</div><div class="stars">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    <h2>${praise}</h2><p>${esc(extra)}</p>
    <div class="actions">${moves !== undefined && ctx.mode !== 'skip' ? '<button class="btn" data-act="retry">↺ Chơi lại</button>' : ''}
    <button class="btn primary big" data-act="next">${lastLevel ? 'Qua trạm ▶' : 'Màn tiếp ▶'}</button></div></div>`);
  bindBack(ctx.back || renderLessonList);
  speak(`${praise} ${extra}`);
  const r = app.querySelector('[data-act="retry"]');
  if (r) r.onclick = () => playLevel(ctx);
  app.querySelector('[data-act="next"]').onclick = () => {
    if (lastLevel) finishLesson(ctx);
    else { ctx.levelIdx++; playLevel(ctx); }
  };
}

function finishLesson(ctx) {
  if (ctx.daily) { finishDaily(ctx); return; }
  if (ctx.mode === 'challenge') { finishChallenge(ctx); return; }
  if (ctx.mode === 'teach') { finishTeach(ctx); return; }
  if (ctx.mode === 'skip') { finishSkip(ctx); return; }
  const p = current;
  const arr = ctx.levelStars.filter((x) => x);
  const avg = Math.max(1, Math.round(arr.reduce((a, b) => a + b, 0) / arr.length));
  const prev = p.lessons[ctx.lesson.id] || {};
  p.lessons[ctx.lesson.id] = { done: true, stars: Math.max(prev.stars || 0, avg), at: new Date().toISOString() };
  logEvent(p, 'lesson');
  persist();
  awardStickers(p);
  const step = stepOf(ctx.lesson);
  const idx = step.lessons.indexOf(ctx.lesson);
  const next = step.lessons[idx + 1];
  const msg = next ? `Bạn đã qua trạm ${ctx.lesson.title}! Trạm tiếp theo là ${next.title}.`
    : step.id === 1 ? `Bạn đã đi hết ${LANDS[1].name}! Giờ thử đánh một ván với máy nhé.`
      : `Bạn đã đi hết ${LANDS[step.id].name}! Giỏi quá!`;
  setScreen('lessonDone', `${header(ctx.lesson.title)}
    <div class="center-card"><div class="guide big">🏅</div><h2>Qua trạm rồi!</h2><div class="stars">${'⭐'.repeat(avg)}${'☆'.repeat(3 - avg)}</div><p>${esc(msg)}</p>
    <div class="actions"><button class="btn primary big" data-act="list">Về bản đồ</button></div></div>`);
  bindBack(renderLessonList);
  speak(msg);
  app.querySelector('[data-act="list"]').onclick = renderLessonList;
}

// ---------- Đánh với máy ----------
function renderPlaySetup() {
  const p = current;
  if (p.kind === 'kid') {
    p.botLevel = Math.min(Math.max(1, p.botLevel || 1), KID_MAX_LEVEL);
    const bot = BOT_LEVELS[p.botLevel - 1];
    setScreen('setup', `${header('Đánh với máy')}
      <div class="center-card"><div class="guide big">${bot.avatar}</div><h2>Hôm nay bạn đấu với ${bot.name}!</h2>
      <p>Bạn cầm quân ngẫu nhiên: trắng hoặc đen.</p>
      <button class="btn primary big" data-act="go">Bắt đầu ▶</button></div>`);
    bindBack(renderHome);
    speak(`Hôm nay bạn đấu với ${bot.name}. Cố lên nhé!`);
    app.querySelector('[data-act="go"]').onclick = () => startGame({ mode: 'bot', level: p.botLevel, color: Math.random() < 0.5 ? 'w' : 'b', rated: true });
    return;
  }
  const opts = BOT_LEVELS.map((b) => `<option value="${b.level}" ${b.level === (p.botLevel || 4) ? 'selected' : ''}>Cấp ${b.level}: ${b.avatar} ${b.name} (Elo ${b.elo})</option>`).join('');
  setScreen('setup', `${header('Đánh với máy')}
    <div class="form">
      <label>Đối thủ<select id="lvl" class="input">${opts}</select></label>
      <label>Anh cầm quân<select id="col" class="input"><option value="r">Ngẫu nhiên</option><option value="w">Trắng</option><option value="b">Đen</option></select></label>
      <label class="check"><input type="checkbox" id="rated" checked> Ván tính Elo (không đi lại, không gợi ý)</label>
      <button class="btn primary big" data-act="go">Bắt đầu ▶</button>
    </div>`);
  bindBack(renderHome);
  app.querySelector('[data-act="go"]').onclick = () => {
    const level = parseInt(app.querySelector('#lvl').value, 10);
    let color = app.querySelector('#col').value;
    if (color === 'r') color = Math.random() < 0.5 ? 'w' : 'b';
    p.botLevel = level;
    persist();
    startGame({ mode: 'bot', level, color, rated: app.querySelector('#rated').checked });
  };
}

function renderDuoSetup() {
  const others = state.profiles.filter((x) => x.id !== current.id);
  const opts = others.map((x) => `<option value="${x.id}">${x.avatar} ${esc(x.name)}</option>`).join('');
  setScreen('duo', `${header('Hai người cùng máy')}
    <div class="form">
      <label>Đánh với<select id="opp" class="input">${opts}</select></label>
      <label>${esc(current.name)} cầm quân<select id="col" class="input"><option value="w">Trắng</option><option value="b">Đen</option></select></label>
      <label class="check"><input type="checkbox" id="rated"> Tính Elo cho cả hai</label>
      <label class="check"><input type="checkbox" id="flip" checked> Xoay bàn cờ theo lượt</label>
      <button class="btn primary big" data-act="go">Bắt đầu ▶</button>
    </div>`);
  bindBack(renderHome);
  app.querySelector('[data-act="go"]').onclick = () => {
    const opp = state.profiles.find((x) => x.id === app.querySelector('#opp').value);
    startGame({ mode: 'duo', opponent: opp, color: app.querySelector('#col').value, rated: app.querySelector('#rated').checked, flip: app.querySelector('#flip').checked });
  };
}

function kingSquare(chess, color) {
  const b = chess.board();
  for (const row of b) for (const c of row) if (c && c.type === 'k' && c.color === color) return c.square;
  return null;
}

function piecesMap(chess) {
  const out = {};
  for (const row of chess.board()) for (const c of row) if (c) out[c.square] = c.color + c.type.toUpperCase();
  return out;
}

function startGame(cfg) {
  const p = current;
  const chess = new Chess();
  const token = gameToken + 1;
  let selected = null;
  let lastMove = null;
  let hint = null;
  let over = false;
  const kid = p.kind === 'kid';
  const bot = cfg.mode === 'bot' ? BOT_LEVELS[cfg.level - 1] : null;
  const oppName = bot ? `${bot.avatar} ${bot.name}` : `${cfg.opponent.avatar} ${cfg.opponent.name}`;
  const canUndo = !cfg.rated;

  setScreen('game', `${header(cfg.mode === 'bot' ? 'Đánh với máy' : 'Hai người cùng máy')}
    <div class="player opp">${esc(oppName)}</div>
    <div class="board-wrap" id="bw"></div>
    <div class="player me">${p.avatar} ${esc(p.name)}</div>
    <div class="status" id="status"></div>
    <div class="actions">
      ${canUndo ? '<button class="btn" data-act="undo">↶ Đi lại</button>' : ''}
      ${canUndo && cfg.mode === 'bot' ? '<button class="btn" data-act="hint">💡 Gợi ý</button>' : ''}
      <button class="btn" data-act="resign">🏳️ ${cfg.mode === 'bot' ? 'Đầu hàng' : 'Kết thúc ván'}</button>
    </div>`);
  const board = new Board(app.querySelector('#bw'), { orientation: cfg.color === 'w' ? 'white' : 'black' });
  bindBack(async () => {
    if (!over && chess.history().length > 1 && !(await askConfirm('Rời ván này? Ván chưa xong sẽ không được tính.', 'Rời ván', 'Chơi tiếp'))) return;
    renderHome();
  });

  const humanTurn = () => cfg.mode === 'duo' || chess.turn() === cfg.color;
  const setStatus = (t) => { app.querySelector('#status').textContent = t; };

  const draw = () => {
    const marks = {};
    if (lastMove) marks.lastMove = [lastMove.from, lastMove.to];
    if (chess.inCheck()) marks.check = kingSquare(chess, chess.turn());
    if (selected) {
      marks.selected = selected;
      marks.dots = chess.moves({ square: selected, verbose: true }).map((m) => m.to);
    }
    if (hint) marks.hint = [hint.from, hint.to];
    if (cfg.mode === 'duo' && cfg.flip) board.orientation = chess.turn() === 'w' ? 'white' : 'black';
    board.update(piecesMap(chess), marks);
    if (over) return;
    if (cfg.mode === 'duo') {
      const who = chess.turn() === cfg.color ? p : cfg.opponent;
      setStatus(`Lượt của ${who.name} (${chess.turn() === 'w' ? 'Trắng' : 'Đen'})${chess.inCheck() ? ' · Đang bị chiếu!' : ''}`);
    } else {
      const warming = cfg.level >= 3 && engine && !engine.isReady && !engine.failed;
      setStatus(humanTurn() ? (chess.inCheck() ? 'Bạn đang bị chiếu! Hãy cứu Vua.' : (kid ? 'Lượt của bạn' : 'Lượt của anh')) : (warming ? 'Máy đang khởi động, chờ vài giây…' : `${bot.name} đang nghĩ…`));
    }
  };

  const finish = (result) => {
    // result: 'w' | 'b' | 'draw' | 'resign'
    over = true;
    selected = null; hint = null;
    draw();
    let score;
    if (result === 'resign') score = cfg.mode === 'duo' ? null : 0;
    else if (result === 'draw') score = 0.5;
    else score = result === cfg.color ? 1 : 0;
    let lines = [];
    let title;
    if (cfg.mode === 'bot') {
      title = score === 1 ? 'Bạn thắng rồi! 🎉' : score === 0.5 ? 'Hòa cờ!' : `${bot.name} thắng ván này`;
      if (!kid) title = score === 1 ? 'Anh thắng! 🎉' : score === 0.5 ? 'Hòa cờ' : `${bot.name} thắng`;
      const strongMissing = cfg.level >= 7 && engine && engine.failed;
      if (strongMissing) lines.push('Ván này không tính Elo vì máy cấp 7 trở lên chưa chạy được trên trang này.');
      if ((!cfg.rated || strongMissing) && score !== null) { logEvent(p, 'game', { score }); persist(); }
      if (cfg.rated && !strongMissing) {
        const before = p.elo;
        const beforeRank = rankFor(before).name;
        p.elo = newRating(p.elo, bot.elo, score, kFactor(p.kind, p.games));
        p.games += 1;
        p.history.unshift({ at: new Date().toISOString(), vs: bot.name, level: cfg.level, score, before, after: p.elo });
        p.history = p.history.slice(0, 50);
        logEvent(p, 'game', { score });
        if (kid) {
          const changed = adjustKidLevel(p, score, KID_MAX_LEVEL);
          const nowRank = rankFor(p.elo).name;
          if (nowRank !== beforeRank && p.elo > before) lines.push(`Bạn lên cấp bậc ${nowRank}!`);
          if (changed === 1) lines.push(`Ván sau bạn sẽ đấu với ${BOT_LEVELS[p.botLevel - 1].name}, mạnh hơn một chút.`);
          if (changed === -1) lines.push(`Ván sau bạn đấu với ${BOT_LEVELS[p.botLevel - 1].name} nhé.`);
        } else {
          lines.push(`Elo: ${before} → ${p.elo} (${p.elo - before >= 0 ? '+' : ''}${p.elo - before})`);
        }
        persist();
      }
    } else {
      const opp = cfg.opponent;
      if (score !== null) { logEvent(p, 'game', { score }); logEvent(opp, 'game', { score: 1 - score }); persist(); }
      if (result === 'resign') title = 'Ván đấu đã kết thúc';
      else if (result === 'draw') title = 'Hòa cờ!';
      else title = `${(result === cfg.color ? p : opp).name} thắng! 🎉`;
      if (cfg.rated && score !== null) {
        const pb = p.elo, ob = opp.elo;
        p.elo = newRating(pb, ob, score, kFactor(p.kind, p.games));
        opp.elo = newRating(ob, pb, 1 - score, kFactor(opp.kind, opp.games));
        p.games++; opp.games++;
        const at = new Date().toISOString();
        p.history = p.history || []; opp.history = opp.history || [];
        p.history.unshift({ at, vs: opp.name, score, before: pb, after: p.elo });
        opp.history.unshift({ at, vs: p.name, score: 1 - score, before: ob, after: opp.elo });
        p.history = p.history.slice(0, 50); opp.history = opp.history.slice(0, 50);
        persist();
        const show = (x, before) => x.kind === 'kid' ? `${x.name}: cấp bậc ${rankFor(x.elo).name}` : `${x.name}: Elo ${before} → ${x.elo}`;
        lines.push(show(p, pb), show(opp, ob));
      }
    }
    sfx(score === 1 || cfg.mode === 'duo' ? 'win' : score === 0.5 ? 'good' : 'lose');
    setTimeout(() => { awardStickers(p); if (cfg.mode === 'duo') awardStickers(cfg.opponent, true); }, 1500);
    const div = document.createElement('div');
    div.className = 'overlay';
    div.innerHTML = `<div class="center-card"><h2>${esc(title)}</h2>${lines.map((l) => `<p>${esc(l)}</p>`).join('')}
      <div class="actions"><button class="btn" data-act="see">Xem bàn cờ</button><button class="btn primary" data-act="again">Ván mới</button><button class="btn" data-act="home">Về trang chính</button></div></div>`;
    app.appendChild(div);
    speak(`${title.replace(/[🎉]/gu, '')} ${lines.filter((l) => !l.startsWith('Elo')).join(' ')}`);
    div.querySelector('[data-act="see"]').onclick = () => div.remove();
    div.querySelector('[data-act="again"]').onclick = () => (cfg.mode === 'bot' ? renderPlaySetup() : renderDuoSetup());
    div.querySelector('[data-act="home"]').onclick = renderHome;
    setStatus('Ván đấu đã kết thúc');
  };

  const checkEnd = () => {
    if (chess.isCheckmate()) { finish(chess.turn() === 'w' ? 'b' : 'w'); return true; }
    if (chess.isDraw() || chess.isStalemate()) { finish('draw'); return true; }
    return false;
  };

  const doMove = (mv) => {
    let res;
    try { res = chess.move(mv); } catch (e) { return null; }
    lastMove = { from: res.from, to: res.to };
    hint = null;
    sfx(res.captured ? 'capture' : 'move');
    if (chess.inCheck()) { sfx('check'); if (kid) speak('Chiếu!'); }
    return res;
  };

  const botTurn = async () => {
    if (over || cfg.mode !== 'bot' || humanTurn()) return;
    draw();
    const t0 = Date.now();
    let mv;
    try {
      mv = await chooseMove(chess, cfg.level, cfg.level >= 3 ? getEngine() : null);
    } catch (e) {
      mv = null;
      const ms = chess.moves({ verbose: true });
      if (ms.length) mv = ms[Math.floor(Math.random() * ms.length)];
    }
    const wait = Math.max(0, 500 - (Date.now() - t0));
    await new Promise((r) => setTimeout(r, wait));
    if (token !== gameToken || over) return;
    if (mv) doMove(mv);
    if (!checkEnd()) draw();
  };

  const askPromotion = () => new Promise((resolve) => {
    if (kid) { speak('Tốt đi đến cuối bàn cờ, được phong thành Hậu!'); resolve('q'); return; }
    const div = document.createElement('div');
    div.className = 'overlay';
    const col = chess.turn();
    div.innerHTML = `<div class="center-card"><h2>Phong cấp thành</h2><div class="promo">${['q', 'r', 'b', 'n'].map((t) => `<button data-t="${t}"><img src="pieces/${col}${t.toUpperCase()}.svg" alt="${t}"></button>`).join('')}</div></div>`;
    app.appendChild(div);
    div.querySelectorAll('[data-t]').forEach((b) => { b.onclick = () => { div.remove(); resolve(b.dataset.t); }; });
  });

  board.onTap = async (sq) => {
    if (over || !humanTurn()) return;
    const piece = chess.get(sq);
    if (piece && piece.color === chess.turn()) { selected = selected === sq ? null : sq; draw(); return; }
    if (!selected) return;
    const legal = chess.moves({ square: selected, verbose: true }).filter((m) => m.to === sq);
    if (!legal.length) { sfx('wrong'); selected = null; draw(); return; }
    let promotion;
    if (legal.some((m) => m.promotion)) promotion = await askPromotion();
    doMove({ from: selected, to: sq, promotion });
    selected = null;
    if (checkEnd()) return;
    draw();
    botTurn();
  };

  const undoBtn = app.querySelector('[data-act="undo"]');
  if (undoBtn) undoBtn.onclick = () => {
    if (over) return;
    const n = cfg.mode === 'bot' ? (humanTurn() ? 2 : 1) : 1;
    for (let i = 0; i < n; i++) chess.undo();
    const h = chess.history({ verbose: true });
    lastMove = h.length ? { from: h[h.length - 1].from, to: h[h.length - 1].to } : null;
    selected = null; hint = null;
    draw();
  };
  const hintBtn = app.querySelector('[data-act="hint"]');
  if (hintBtn) hintBtn.onclick = async () => {
    if (over || !humanTurn()) return;
    setStatus('Đang tìm gợi ý…');
    try {
      let mv;
      try { mv = await getEngine().bestMove(chess.fen(), { depth: 10 }); } catch (e) { mv = simpleBest(chess, 2); }
      if (token !== gameToken) return;
      hint = mv; draw(); setStatus('Gợi ý: đi quân ở ô sáng màu xanh đến ô xanh còn lại.');
    } catch (e) { setStatus('Chưa lấy được gợi ý, anh thử lại nhé.'); }
  };
  app.querySelector('[data-act="resign"]').onclick = async () => {
    if (over) return;
    if (await askConfirm(cfg.mode === 'bot' ? 'Đầu hàng ván này?' : 'Kết thúc ván này?', cfg.mode === 'bot' ? 'Đầu hàng' : 'Kết thúc', 'Chơi tiếp') && !over) finish('resign');
  };

  gameToken = token;
  draw();
  if (kid) speak(cfg.color === 'w' ? 'Bạn cầm quân trắng, bạn đi trước nhé.' : 'Bạn cầm quân đen. Máy đi trước.');
  if (cfg.mode === 'bot' && cfg.level >= 3) getEngine().init().catch(() => {});
  botTurn();
}

// ---------- Sticker theo kỹ năng ----------
function awardStickers(p, quiet = false) {
  if (!p) return;
  const fresh = checkStickers(p);
  if (!fresh.length) return;
  persist();
  if (quiet) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = `${fresh.map((x) => x.icon).join(' ')} ${p.kind === 'kid' ? 'Bạn' : p.name} nhận sticker mới: ${fresh.map((x) => x.name).join(', ')}!`;
  app.appendChild(t);
  setTimeout(() => t.remove(), 4000);
  if (p.kind === 'kid') setTimeout(() => speak(`Bạn nhận sticker mới: ${fresh.map((x) => x.name).join(', ')}!`), 1200);
}

function renderStickers() {
  const p = current;
  const got = p.stickers || {};
  const cells = STICKERS.map((s) => got[s.id]
    ? `<div class="sticker got"><span class="sbig">${s.icon}</span><b>${esc(s.name)}</b></div>`
    : `<div class="sticker"><span class="sbig">❔</span><span class="small muted">${esc(s.how)}</span></div>`).join('');
  setScreen('stickers', `${header('Sổ sticker')}
    <p class="center">${p.kind === 'kid' ? 'Bạn' : esc(p.name)} đã có <b>${Object.keys(got).length}</b> trên ${STICKERS.length} sticker.</p>
    <div class="sticker-grid">${cells}</div>`);
  bindBack(renderHome);
}

// ---------- Học cùng bố: thử thách cả nhà mỗi tuần ----------
const CHALLENGE_POOL = [...STEP2, ...STEP3].flatMap((L) => L.levels.map((_, j) => `${L.id}:${j}`));
function weekKey() { return todayKey(weekStart()); }
function challengeKey() {
  const n = Math.floor(weekStart().getTime() / (7 * 24 * 3600 * 1000));
  return CHALLENGE_POOL[((n * 11) % CHALLENGE_POOL.length + CHALLENGE_POOL.length) % CHALLENGE_POOL.length];
}
function challengeSolved(p) { return !!(p.challenge && p.challenge.week === weekKey() && p.challenge.solved); }

function startChallenge(p) {
  if (p.kind === 'kid' && minutesLeft(p) <= 0) { timeUp(p); return; }
  const key = challengeKey();
  const z = puzzleByKey(key);
  current = p;
  const ctx = { lesson: { id: 'challenge', title: `Thử thách cả nhà: ${p.name}`, intro: [], levels: [{ ...z.lv, src: key }] }, step: 0, levelIdx: 0, levelStars: [], mode: 'challenge', back: renderWeekBoard };
  playLevel(ctx);
}

function finishChallenge(ctx) {
  const p = current;
  const first = !challengeSolved(p);
  p.challenge = { week: weekKey(), solved: true, stars: ctx.levelStars[0] || 1 };
  if (first) p.challengesSolved = (p.challengesSolved || 0) + 1;
  persist();
  awardStickers(p);
  renderWeekBoard();
}

// ---------- Học cùng bố: bé đố bố mẹ ----------
function teachLessons(p) {
  return ALL_LESSONS.filter((L) => p.lessons[L.id] && p.lessons[L.id].done && L.levels.some((lv) => lv.type === 'move' || lv.type === 'quiz'));
}

function renderTeachPick() {
  const p = current;
  const items = teachLessons(p).map((L) => `<button class="station" data-id="${L.id}"><span class="sicon">${L.icon}</span><span class="stitle">${esc(L.title)}</span></button>`).join('');
  setScreen('teach', `${header('Đố bố mẹ')}
    <div class="speech"><span class="guide">${GUIDE.avatar}</span><p>Bạn chọn một trạm bạn đã qua, rồi đưa máy cho bố mẹ giải nhé!</p></div>
    <div class="map">${items}</div>`);
  bindBack(renderHome);
  speak('Bạn chọn một trạm bạn đã qua, rồi đưa máy cho bố mẹ giải nhé!');
  app.querySelectorAll('.station[data-id]').forEach((b) => {
    b.onclick = () => renderTeachWho(ALL_LESSONS.find((L) => L.id === b.dataset.id));
  });
}

function renderTeachWho(lesson) {
  const p = current;
  const others = state.profiles.filter((x) => x !== p);
  setScreen('teach', `${header('Đố ai?')}
    <div class="profiles">${others.map((q) => `<button class="profile" data-id="${q.id}"><span class="avatar">${q.avatar}</span><span class="pname">${esc(q.name)}</span></button>`).join('')}</div>`);
  bindBack(renderTeachPick);
  app.querySelectorAll('.profile[data-id]').forEach((b) => {
    b.onclick = () => {
      const q = state.profiles.find((x) => x.id === b.dataset.id);
      const pool = lesson.levels.filter((lv) => lv.type === 'move' || lv.type === 'quiz');
      const lv = pool[Math.floor(Math.random() * pool.length)];
      const ctx = { lesson: { id: lesson.id, title: `${p.name} đố ${q.name}`, intro: [], levels: [lv] }, step: 0, levelIdx: 0, levelStars: [], mode: 'teach', learner: q, back: renderHome };
      playLevel(ctx);
    };
  });
}

function finishTeach(ctx) {
  const p = current;
  const q = ctx.learner;
  const stars = ctx.levelStars[0] || 1;
  p.taught = (p.taught || 0) + 1;
  persist();
  const msg = stars === 3 ? `${q.name} giải đúng ngay lần đầu! Bạn ra đề hay lắm.` : `${q.name} phải thử ${stars === 2 ? 'hai' : 'nhiều'} lần mới giải được. Bạn đố khó ghê!`;
  setScreen('lessonDone', `${header('Đố bố mẹ')}
    <div class="center-card"><div class="guide big">👨‍🏫</div><h2>Bạn ra đố hay quá!</h2><p>${esc(msg)}</p>
    <div class="actions"><button class="btn" data-act="again">Đố tiếp</button><button class="btn primary big" data-act="home">Về trang chính</button></div></div>`);
  bindBack(renderHome);
  speak(msg);
  awardStickers(p);
  app.querySelector('[data-act="again"]').onclick = renderTeachPick;
  app.querySelector('[data-act="home"]').onclick = renderHome;
}

// ---------- Thành tích tuần của cả nhà ----------
// Khen cố gắng của từng người trong tuần. Không xếp hạng, không so Elo giữa trẻ em và người lớn.
function renderWeekBoard() {
  current = null;
  const start = weekStart();
  const ckey = challengeKey();
  const cz = puzzleByKey(ckey);
  const challenge = cz ? `<div class="card challenge"><h3>🏅 Thử thách cả nhà tuần này</h3>
    <p class="small">Một câu đố cho cả nhà: ${esc(cz.lesson.title)}. Ai giải được sẽ có dấu ✓.</p>
    <div class="who">${state.profiles.map((p) => `<button class="btn small" data-ch="${p.id}">${p.avatar} ${esc(p.name)}${challengeSolved(p) ? ' ✓' : ''}</button>`).join('')}</div></div>` : '';
  const goal = 4;
  const cards = state.profiles.map((p) => {
    const s = weekSummary(p, start);
    const b = badges(s);
    const pct = Math.min(100, Math.round((s.days / goal) * 100));
    return `<div class="card week">
      <div class="row"><span class="avatar">${p.avatar}</span><b>${esc(p.name)}</b></div>
      <div class="bar" title="Mục tiêu chơi ${goal} ngày"><span style="width:${pct}%"></span></div>
      <p class="small">Đã chơi ${s.days}/${goal} ngày</p>
      <div class="stats"><span>⭐ ${s.stars} sao</span><span>📚 ${s.levels} màn</span><span>♟️ ${s.games} ván</span><span>⏱ ${s.minutes} phút</span></div>
      ${b.length ? `<div class="badges">${b.map((x) => `<span class="badge">${esc(x)}</span>`).join('')}</div>` : '<p class="muted small">Tuần này chưa có huy hiệu. Cố lên nhé!</p>'}
    </div>`;
  }).join('');
  const total = state.profiles.reduce((a, p) => a + weekSummary(p, start).stars, 0);
  setScreen('week', `${header('Thành tích tuần')}
    <p class="center">Tuần ${weekLabel(start)}. Cả nhà đã nhận <b>${total}</b> sao!</p>
    ${challenge}
    ${cards}
    <p class="muted small center">Mỗi người chơi theo nhịp của mình. Cả nhà cùng chơi ít nhất ${goal} ngày một tuần nhé.</p>`);
  bindBack(renderProfiles);
  app.querySelectorAll('[data-ch]').forEach((b) => { b.onclick = () => startChallenge(state.profiles.find((x) => x.id === b.dataset.ch)); });
}

// ---------- Học vượt (giống Duolingo) ----------
// Bài kiểm tra ngắn lấy câu từ mọi bài của Step. Đạt thì đánh dấu các bài đã vượt và mở Step sau.
// Không đạt thì không mất gì, bạn quay lại học tiếp.
function skipLevels(step, count) {
  const pools = step.lessons.map((L) => L.levels.map((lv, j) => ({ ...lv, src: `${L.id}:${j}` })).sort(() => Math.random() - 0.5));
  const out = [];
  for (let round = 0; out.length < count && round < 20; round++) {
    for (const pool of pools) { if (out.length >= count) break; if (pool[round]) out.push(pool[round]); }
  }
  return out.sort(() => Math.random() - 0.5);
}

function skipIntro(step) {
  const p = current;
  const t = SKIP_TEST[p.kind];
  const land = LANDS[step.id];
  const msg = p.kind === 'kid'
    ? `Bạn muốn nhảy cóc qua ${land.name}? Bạn chơi ${t.count} thử thách, đúng ngay lần đầu ${t.pass} thử thách là qua. Không qua cũng không sao, mình đi tiếp từng trạm như bình thường.`
    : `Nhảy cóc qua ${land.name} có ${t.count} thử thách, đúng ngay lần đầu ${t.pass} là qua. Qua thì các trạm của vùng đất này được đánh dấu đã đi qua.`;
  setScreen('skip', `${header('Nhảy cóc')}
    <div class="speech"><span class="guide">${GUIDE.avatar}</span><p>${esc(msg)}</p></div>
    <div class="actions"><button class="btn primary big" data-act="go">Bắt đầu ▶</button><button class="btn" data-act="cancel">Để sau</button></div>`);
  bindBack(renderLessonList);
  speak(msg);
  app.querySelector('[data-act="cancel"]').onclick = renderLessonList;
  app.querySelector('[data-act="go"]').onclick = () => {
    const levels = skipLevels(step, t.count);
    const ctx = { lesson: { id: `skip-${step.id}`, title: `Nhảy cóc qua ${land.name}`, intro: [], levels }, step: 0, levelIdx: 0, levelStars: [], mode: 'skip', skipStep: step };
    playLevel(ctx);
  };
}

function skipCorrect(lv, stars) {
  // Tìm ô và ăn sao: 2 sao trở lên là đạt. Đi nước và câu hỏi: đúng ngay lần đầu.
  return lv.type === 'find' || lv.type === 'collect' || !lv.type ? stars >= 2 : stars === 3;
}

function finishSkip(ctx) {
  const p = current;
  const t = SKIP_TEST[p.kind];
  const step = ctx.skipStep;
  const land = LANDS[step.id];
  const right = ctx.lesson.levels.filter((lv, i) => skipCorrect(lv, ctx.levelStars[i] || 0)).length;
  const passed = right >= Math.min(t.pass, ctx.lesson.levels.length);
  let msg;
  if (passed) {
    const at = new Date().toISOString();
    for (const st of STEPS) {
      if (st.id > step.id || st.pending) continue;
      for (const L of st.lessons) if (!(p.lessons[L.id] && p.lessons[L.id].done)) p.lessons[L.id] = { done: true, stars: 2, at, skipped: true };
    }
    p.skips = { ...(p.skips || {}), [step.id]: at };
    persist();
    const next = STEPS.find((st) => st.id === step.id + 1 && !st.pending);
    msg = `Bạn đúng ${right} trên ${ctx.lesson.levels.length} thử thách. Qua rồi! Bạn đã nhảy qua ${land.name}${next ? `, ${LANDS[next.id].name} đã mở` : ''}.`;
    sfx('win');
  } else {
    msg = `Bạn đúng ${right} trên ${ctx.lesson.levels.length} thử thách, cần ${t.pass} để qua. Không sao cả, mình đi từng trạm rồi thử lại sau nhé.`;
  }
  setScreen('lessonDone', `${header('Nhảy cóc')}
    <div class="center-card"><div class="guide big">${passed ? '🚀' : GUIDE.avatar}</div><h2>${passed ? 'Nhảy cóc thành công!' : 'Chưa qua lần này'}</h2><p>${esc(msg)}</p>
    <div class="actions"><button class="btn primary big" data-act="list">Về bản đồ</button></div></div>`);
  bindBack(renderLessonList);
  speak(msg);
  awardStickers(p);
  app.querySelector('[data-act="list"]').onclick = renderLessonList;
}

// ---------- 5 câu đố mỗi ngày và hộp ôn ----------
function dailyTile(p) {
  if (!puzzleKeysFor(p).length) return '';
  const due = dueReviews(p).length;
  const label = dailyDone(p) ? 'Câu đố hôm nay ✓' : `${DAILY_COUNT} câu đố hôm nay`;
  return `<button class="tile" data-act="daily"><span>🧩</span>${label}${due && !dailyDone(p) ? `<small class="muted">${due} câu chơi lại</small>` : ''}</button>`;
}

function startDaily() {
  const p = current;
  const keys = dailySet(p, puzzleKeysFor(p));
  const levels = keys.map((k) => { const z = puzzleByKey(k); return z ? { ...z.lv, src: k, review: !!(p.review || {})[k] } : null; }).filter(Boolean);
  if (!levels.length) return;
  const ctx = { lesson: { id: 'daily', title: 'Câu đố hôm nay', icon: '🧩', intro: [], levels }, step: 0, levelIdx: 0, levelStars: [], daily: true };
  speak(p.kind === 'kid' ? `Hôm nay bạn giải ${levels.length} câu đố nhé!` : '');
  playLevel(ctx);
}

function finishDaily(ctx) {
  const p = current;
  const arr = ctx.levelStars.filter((x) => x);
  const firstTry = arr.filter((x) => x === 3).length;
  if (!dailyDone(p)) p.dailyCount = (p.dailyCount || 0) + 1;
  p.daily = { date: todayKey(), done: true, solved: firstTry, total: arr.length };
  persist();
  awardStickers(p);
  const left = Object.keys(p.review || {}).length;
  const msg = `Bạn giải đúng ngay ${firstTry} trên ${arr.length} câu.${left ? ` Còn ${left} câu để chơi lại, mai mình thử tiếp nhé.` : ''}`;
  setScreen('lessonDone', `${header('Câu đố hôm nay')}
    <div class="center-card"><div class="guide big">🧩</div><h2>Xong câu đố hôm nay!</h2><p>${esc(msg)}</p>
    <div class="actions"><button class="btn primary big" data-act="home">Về trang chính</button></div></div>`);
  bindBack(renderHome);
  speak(msg);
  app.querySelector('[data-act="home"]').onclick = renderHome;
}

// ---------- Tiến bộ của một người ----------
function renderProgress() {
  const p = current;
  const kid = p.kind === 'kid';
  const s = weekSummary(p);
  const chart = eloChartSVG(p);
  const rank = rankFor(p.elo);
  setScreen('progress', `${header(kid ? 'Hành trình của bạn' : 'Hành trình của tôi')}
    <div class="card"><h3>${kid ? `Cấp bậc: ${rank.name}` : `Elo hiện tại: ${p.elo}`}</h3>
      ${chart || `<p class="muted">Đánh thêm vài ván tính điểm với máy để thấy biểu đồ ${kid ? 'cấp bậc' : 'Elo'}.</p>`}</div>
    ${p.puzzles && Object.keys(p.puzzles).length ? `<div class="card"><h3>Câu đố</h3>
      <p>${kid ? `Bậc giải đố: ${rankFor(puzzleElo(p)).name}` : `Điểm giải đố: ${puzzleElo(p)}`} · đã làm ${Object.keys(p.puzzles).length} câu · ${kid ? 'còn' : 'hộp ôn còn'} ${Object.keys(p.review || {}).length} câu${kid ? ' để chơi lại' : ''}</p></div>` : ''}
    <div class="card"><h3>Tuần này</h3>
      <div class="stats"><span>🔥 ${s.days} ngày</span><span>⭐ ${s.stars} sao</span><span>📚 ${s.levels} màn</span><span>♟️ ${s.games} ván</span></div>
      ${s.games ? `<p class="small">Thắng ${s.wins}, hòa ${s.draws}, thua ${s.losses}.</p>` : ''}
    </div>`);
  bindBack(renderHome);
  if (kid) speak(`Bạn đang ở cấp bậc ${rank.name}. Tuần này bạn được ${s.stars} sao.`);
}

// ---------- Báo cáo tuần cho bố mẹ ----------
function renderReport(weeksAgo = 0) {
  const start = weekStart();
  start.setDate(start.getDate() - 7 * weeksAgo);
  const titles = lessonTitles();
  const texts = state.profiles.map((p) => weeklyReport(p, {
    titles, start,
    botName: p.kind === 'kid' ? BOT_LEVELS[(p.botLevel || 1) - 1].name : '',
  }));
  const blocks = state.profiles.map((p, i) => {
    const chart = eloChartSVG(p, { kid: false });
    return `<div class="card"><pre class="report">${esc(texts[i])}</pre>${chart ? `<p class="small">Biểu đồ Elo ${esc(p.name)}</p>${chart}` : ''}</div>`;
  }).join('');
  setScreen('report', `${header('Báo cáo tuần')}
    <div class="row"><button class="btn small" data-act="prev" ${weeksAgo >= 8 ? 'disabled' : ''}>◀ Tuần trước</button>
      <button class="btn small" data-act="next" ${weeksAgo === 0 ? 'disabled' : ''}>Tuần sau ▶</button></div>
    ${blocks}
    <button class="btn primary" data-act="copy">📋 Sao chép báo cáo</button><p id="cmsg" class="muted small"></p>
    <textarea id="rtext" class="input" rows="6" readonly></textarea>`);
  bindBack(renderManage);
  const all = texts.join('\n\n');
  app.querySelector('#rtext').value = all;
  app.querySelector('[data-act="prev"]').onclick = () => renderReport(weeksAgo + 1);
  app.querySelector('[data-act="next"]').onclick = () => renderReport(Math.max(0, weeksAgo - 1));
  app.querySelector('[data-act="copy"]').onclick = async () => {
    try { await navigator.clipboard.writeText(all); app.querySelector('#cmsg').textContent = 'Đã sao chép. Anh dán vào Zalo hoặc ghi chú nhé.'; }
    catch (e) { app.querySelector('#rtext').select(); app.querySelector('#cmsg').textContent = 'Chưa sao chép tự động được. Anh nhấn giữ vào ô bên dưới để sao chép.'; }
  };
}

// ---------- Phần người lớn ----------
const AVATARS = ['🦁', '🐰', '🐻', '🐼', '🦊', '🐯', '🐨', '🐸', '🦄', '🐵', '🐶', '🐱'];

function renderManage() {
  const rows = state.profiles.map((p) => {
    const minutes = [0, 10, 15, 20, 30, 45, 60].map((m) => `<option value="${m}" ${p.dailyMinutes === m ? 'selected' : ''}>${m ? m + ' phút' : 'Không giới hạn'}</option>`).join('');
    const avs = AVATARS.map((a) => `<option ${a === p.avatar ? 'selected' : ''}>${a}</option>`).join('');
    const done = ALL_LESSONS.filter((L) => p.lessons[L.id] && p.lessons[L.id].done).length;
    const usedToday = Math.round(((p.usage || {})[todayKey()] || 0) / 60);
    const recent = (p.history || []).slice(0, 5).map((g) => `<li>${new Date(g.at).toLocaleDateString('vi-VN')}: ${esc(g.vs)}, ${g.score === 1 ? 'thắng' : g.score === 0.5 ? 'hòa' : 'thua'} (${g.before} → ${g.after})</li>`).join('');
    return `<div class="card" data-id="${p.id}">
      <div class="row"><select class="input av">${avs}</select><input class="input name" value="${esc(p.name)}" maxlength="20"></div>
      <div class="row"><label>Loại hồ sơ<select class="input kind"><option value="kid" ${p.kind === 'kid' ? 'selected' : ''}>Trẻ em</option><option value="adult" ${p.kind === 'adult' ? 'selected' : ''}>Người lớn</option></select></label>
      <label>Giới hạn mỗi ngày<select class="input mins">${minutes}</select></label></div>
      <p class="muted">Elo ${p.elo} · ${p.games} ván · cấp máy ${p.botLevel} · ${done}/${ALL_LESSONS.length} bài · hôm nay đã chơi khoảng ${usedToday} phút</p>
      ${recent ? `<ul class="muted small">${recent}</ul>` : ''}
      <div class="row"><button class="btn small" data-act="plus10">+10 phút hôm nay</button><button class="btn small danger" data-act="reset">Xóa tiến độ</button>${state.profiles.length > 1 ? '<button class="btn small danger" data-act="del">Xóa hồ sơ</button>' : ''}</div>
    </div>`;
  }).join('');
  setScreen('manage', `${header('Dành cho người lớn')}
    <div class="form">
      ${rows}
      ${state.profiles.length < 8 ? '<button class="btn" data-act="add">+ Thêm hồ sơ</button>' : ''}
      ${state.profiles.some((x) => x.kind === 'adult') ? `<label>Hồ sơ cần mã khóa (các hồ sơ người lớn khác vào thẳng)<select class="input" id="owner">${state.profiles.filter((x) => x.kind === 'adult').map((x) => `<option value="${x.id}" ${isOwner(x) ? 'selected' : ''}>${x.avatar} ${esc(x.name)}</option>`).join('')}</select></label>` : ''}
      <label class="check"><input type="checkbox" id="voice" ${state.settings.voice ? 'checked' : ''}> Giọng đọc</label>
      <label class="check"><input type="checkbox" id="sound" ${state.settings.sound ? 'checked' : ''}> Âm thanh</label>
      <p class="small muted">Step sau tự mở khi trẻ đi hết hoặc nhảy cóc qua Step trước. Đánh dấu để khóa một Step với trẻ em.</p>
      ${STEPS.filter((st) => st.id >= 2 && !st.pending).map((st) => `<label class="check"><input type="checkbox" id="lock${st.id}" ${state.settings[`step${st.id}Locked`] ? 'checked' : ''}> Khóa Step ${st.id} với trẻ em</label>`).join('')}
      <button class="btn" data-act="report">📝 Báo cáo tuần và biểu đồ Elo</button>
      <label>Đổi mã khóa (để trống nếu giữ mã cũ)<input id="pin" type="password" class="input" inputmode="numeric" maxlength="4" autocomplete="off"></label>
      <label>Nhập lại mã mới<input id="pin2" type="password" class="input" inputmode="numeric" maxlength="4" autocomplete="off"></label>
      <p class="err" id="pinerr"></p>
      <button class="btn primary big" data-act="save">Lưu</button>
      <div class="card"><h3>Sao lưu và chuyển máy</h3>
        <p class="muted small">Dữ liệu chỉ lưu trên máy này. Sao chép mã sao lưu rồi dán vào Zalo hoặc ghi chú để giữ. Muốn chuyển sang máy khác thì dán mã vào ô Khôi phục ở máy đó.</p>
        <p class="small">${state.lastBackup ? 'Lần sao lưu gần nhất: ' + new Date(state.lastBackup).toLocaleDateString('vi-VN') : 'Chưa sao lưu lần nào.'}</p>
        <button class="btn" data-act="backup">📋 Sao chép mã sao lưu</button>
        <textarea id="bcode" class="input" rows="3" readonly placeholder="Mã sao lưu hiện ở đây"></textarea>
        <p id="bmsg" class="muted small"></p>
        <textarea id="rcode" class="input" rows="3" placeholder="Dán mã sao lưu vào đây để khôi phục"></textarea>
        <button class="btn danger" data-act="restore">Khôi phục từ mã</button>
      </div>
    </div>`);
  bindBack(renderProfiles);
  const collect = () => {
    app.querySelectorAll('.card[data-id]').forEach((c) => {
      const p = state.profiles.find((x) => x.id === c.dataset.id);
      p.name = c.querySelector('.name').value.trim() || p.name;
      p.avatar = c.querySelector('.av').value;
      p.kind = c.querySelector('.kind').value;
      p.dailyMinutes = parseInt(c.querySelector('.mins').value, 10);
    });
    const ow = app.querySelector('#owner');
    if (ow && ow.value) state.settings.ownerId = ow.value;
    state.settings.voice = app.querySelector('#voice').checked;
    state.settings.sound = app.querySelector('#sound').checked;
    for (const st of STEPS) { const el = app.querySelector(`#lock${st.id}`); if (el) state.settings[`step${st.id}Locked`] = el.checked; }
  };
  app.querySelector('[data-act="report"]').onclick = () => { collect(); persist(); renderReport(); };
  app.querySelector('[data-act="backup"]').onclick = async () => {
    collect();
    state.lastBackup = new Date().toISOString();
    persist();
    const code = backupCode(state);
    const ta = app.querySelector('#bcode');
    ta.value = code;
    try { await navigator.clipboard.writeText(code); app.querySelector('#bmsg').textContent = 'Đã sao chép mã. Anh dán vào nơi muốn giữ nhé.'; }
    catch (e) { ta.select(); app.querySelector('#bmsg').textContent = 'Chưa sao chép tự động được. Anh nhấn giữ vào ô trên để sao chép.'; }
  };
  app.querySelector('[data-act="restore"]').onclick = async () => {
    let st;
    try { st = parseBackup(app.querySelector('#rcode').value); }
    catch (e) { app.querySelector('#bmsg').textContent = e.message; return; }
    if (!(await askConfirm(`Thay toàn bộ dữ liệu trên máy này bằng bản sao lưu (${st.profiles.length} hồ sơ)?`, 'Khôi phục'))) return;
    state = st;
    state.settings = { voice: true, sound: true, ...(state.settings || {}) };
    persist(); applySettings(); renderProfiles();
  };
  app.querySelectorAll('.card[data-id]').forEach((c) => {
    const p = state.profiles.find((x) => x.id === c.dataset.id);
    c.querySelector('[data-act="plus10"]').onclick = () => {
      collect();
      addUsage(p, -600);
      persist(); renderManage();
    };
    c.querySelector('[data-act="reset"]').onclick = async () => {
      if (!(await askConfirm(`Xóa toàn bộ tiến độ và Elo của ${p.name}?`, 'Xóa tiến độ'))) return;
      collect();
      const fresh = newProfile(p.id, p.name, p.kind, p.avatar);
      fresh.dailyMinutes = p.dailyMinutes;
      state.profiles[state.profiles.indexOf(p)] = fresh;
      persist(); renderManage();
    };
    const del = c.querySelector('[data-act="del"]');
    if (del) del.onclick = async () => {
      if (!(await askConfirm(`Xóa hồ sơ ${p.name}?`, 'Xóa hồ sơ'))) return;
      collect();
      state.profiles = state.profiles.filter((x) => x !== p);
      persist(); renderManage();
    };
  });
  const add = app.querySelector('[data-act="add"]');
  if (add) add.onclick = () => {
    collect();
    const id = 'p' + Date.now();
    state.profiles.push(newProfile(id, 'Thành viên mới', 'kid', AVATARS[state.profiles.length % AVATARS.length]));
    persist(); renderManage();
  };
  app.querySelector('[data-act="save"]').onclick = async () => {
    const pin = app.querySelector('#pin').value.trim();
    const pin2 = app.querySelector('#pin2').value.trim();
    if (pin || pin2) {
      if (!/^\d{4}$/.test(pin)) { app.querySelector('#pinerr').textContent = 'Mã mới phải gồm đúng 4 chữ số.'; return; }
      if (pin !== pin2) { app.querySelector('#pinerr').textContent = 'Hai lần nhập mã mới chưa giống nhau.'; return; }
      await setPin(pin);
    }
    collect();
    for (const p of state.profiles) if (!p.elo) p.elo = p.kind === 'kid' ? 400 : 800;
    persist(); applySettings(); renderProfiles();
  };
}

// ---------- Đếm thời gian chơi của trẻ ----------
const TICK = 15;
setInterval(() => {
  if (!current || document.hidden) return;
  if (['profiles', 'timeup', 'gate', 'manage'].includes(screen)) return;
  addUsage(current, TICK);
  persist();
  const t = app.querySelector('.timer');
  if (t && current.dailyMinutes) t.textContent = `⏱ ${Math.ceil(minutesLeft(current))} phút`;
  if (current.kind === 'kid' && minutesLeft(current) <= 0) {
    if (screen === 'game') return; // cho bé đánh nốt ván đang dở
    timeUp(current);
    current = null;
  }
}, TICK * 1000);

// ---------- Khởi động ----------
initSpeech();
applySettings();
renderProfiles();
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

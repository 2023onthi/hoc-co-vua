// Giọng đọc tiếng Việt: ưu tiên giọng có sẵn trong trình duyệt (Web Speech API).
// Nếu máy không có giọng tiếng Việt (ví dụ mở trong app Claude), dùng giọng đọc của Claude
// khi trang được phép (claude.use("tts")).
let viVoice = null;
let enabled = true;
let claudeTts = null;      // namespace tts của Claude, hoặc null
let ttsTried = false;

function loadClaudeTts() {
  if (ttsTried) return;
  ttsTried = true;
  try {
    if (window.claude && typeof window.claude.use === 'function') {
      window.claude.use('tts').then((t) => { claudeTts = t || null; }).catch(() => { claudeTts = null; });
    }
  } catch (e) { claudeTts = null; }
}

function pickVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  viVoice = voices.find((v) => /^vi([-_]|$)/i.test(v.lang)) || null;
  return viVoice;
}

export function initSpeech() {
  loadClaudeTts();
  if (!('speechSynthesis' in window)) return;
  pickVoice();
  window.speechSynthesis.onvoiceschanged = pickVoice;
}

export function speechSupported() { return 'speechSynthesis' in window || !!claudeTts; }
export function vietnameseVoice() { pickVoice(); return viVoice; }
export function usingClaudeVoice() { pickVoice(); return !viVoice && !!claudeTts; }
// Có giọng tiếng Việt để đọc bài không (giọng máy hoặc giọng Claude).
export function canSpeakVietnamese() { pickVoice(); return !!viVoice || !!claudeTts; }
export function allVoices() { return speechSupported() ? window.speechSynthesis.getVoices() : []; }
export function setSpeechEnabled(v) { enabled = !!v; if (!enabled) stopSpeech(); }

export function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (claudeTts) { try { claudeTts.stop(); } catch (e) { /* bỏ qua */ } }
}

export function speak(text) {
  if (!enabled || !text) return;
  pickVoice();
  if (!viVoice && claudeTts) {
    claudeTts.speak(text, { language: 'vi', rate: 0.95 }).catch(() => {});
    return;
  }
  if (!('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'vi-VN';
  if (viVoice) u.voice = viVoice;
  u.rate = 0.92;
  u.pitch = 1.05;
  synth.speak(u);
}

// Cách đọc tên ô cho dễ nghe, ví dụ "e4" -> "e bốn".
const LETTER = { a: 'a', b: 'bê', c: 'xê', d: 'đê', e: 'e', f: 'ép', g: 'gờ', h: 'hát' };
const NUM = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám'];
export function sayableSquare(sq) {
  return `${LETTER[sq[0]]} ${NUM[parseInt(sq[1], 10)]}`;
}

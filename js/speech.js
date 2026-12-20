// Giọng đọc tiếng Việt: ưu tiên giọng có sẵn trong trình duyệt (Web Speech API).
// Nếu máy không có giọng tiếng Việt (ví dụ mở trong app Claude), dùng giọng đọc của Claude
// khi trang được phép (claude.use("tts")).
// Không bao giờ đọc bằng giọng tiếng nước ngoài: nếu máy không có giọng tiếng Việt thì
// hiện lời nhắc trên màn hình, chỉ cách cài giọng hoặc đổi trình duyệt.
let viVoice = null;
let enabled = true;
let claudeTts = null;      // namespace tts của Claude, hoặc null
let ttsTried = false;
let voicesLoaded = false;  // trình duyệt đã trả danh sách giọng chưa
let pending = null;        // câu chờ đọc khi danh sách giọng chưa tải xong
let pendingTimer = null;
let noticeShown = false;
let lastError = '';

function loadClaudeTts() {
  if (ttsTried) return;
  ttsTried = true;
  try {
    if (window.claude && typeof window.claude.use === 'function') {
      window.claude.use('tts').then((t) => { claudeTts = t || null; }).catch(() => { claudeTts = null; });
    }
  } catch (e) { claudeTts = null; }
}

function isVi(v) {
  return /^vi([-_]|$)/i.test(v.lang || '') || /vietnam|tiếng việt|tieng viet/i.test(v.name || '');
}
// Giọng tự nhiên (Edge "Online (Natural)", Google) nghe dễ hơn giọng cài sẵn.
function voiceScore(v) {
  let s = 0;
  if (/natural|neural|online/i.test(v.name)) s += 4;
  if (/google/i.test(v.name)) s += 2;
  if (v.localService) s += 1; // giọng trong máy chạy được khi mất mạng
  return s;
}

function pickVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length) voicesLoaded = true;
  const vi = voices.filter(isVi).sort((a, b) => voiceScore(b) - voiceScore(a));
  viVoice = vi[0] || null;
  return viVoice;
}

function onVoicesChanged() {
  pickVoice();
  if (pending) { const t = pending; pending = null; clearTimeout(pendingTimer); speak(t); }
}

export function initSpeech() {
  loadClaudeTts();
  if (!('speechSynthesis' in window)) return;
  pickVoice();
  try { window.speechSynthesis.addEventListener('voiceschanged', onVoicesChanged); } catch (e) {
    window.speechSynthesis.onvoiceschanged = onVoicesChanged;
  }
}

export function speechSupported() { return 'speechSynthesis' in window || !!claudeTts; }
export function vietnameseVoice() { pickVoice(); return viVoice; }
export function usingClaudeVoice() { pickVoice(); return !viVoice && !!claudeTts; }
// Có giọng tiếng Việt để đọc bài không (giọng máy hoặc giọng Claude).
export function canSpeakVietnamese() { pickVoice(); return !!viVoice || !!claudeTts; }
export function allVoices() { return 'speechSynthesis' in window ? window.speechSynthesis.getVoices() : []; }
export function lastSpeechError() { return lastError; }
export function setSpeechEnabled(v) { enabled = !!v; if (!enabled) stopSpeech(); }

// Lời chỉ cách có giọng tiếng Việt, theo loại máy đang dùng.
export function voiceHelp() {
  const ua = navigator.userAgent || '';
  const android = /Android/i.test(ua);
  const ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  const inApp = /; wv\)|FBAN|FBAV|Zalo|Instagram|Line\//i.test(ua);
  const samsung = /SamsungBrowser/i.test(ua);
  const edge = /Edg\//i.test(ua);
  if (!('speechSynthesis' in window) || inApp) {
    return 'Ứng dụng đang mở trang này không có giọng đọc. Anh mở link bằng trình duyệt Chrome' + (ios ? ' hoặc Safari' : '') + ' rồi thử lại.';
  }
  if (android) {
    return 'Máy chưa có giọng đọc tiếng Việt' + (samsung ? ' trong Samsung Internet. Anh mở link bằng Chrome. Nếu vẫn chưa nghe, ' : '. ')
      + 'Vào Cài đặt của máy, tìm "Chuyển văn bản thành giọng nói" (Text-to-speech), chọn công cụ "Dịch vụ lời nói của Google", vào bánh răng > Cài đặt dữ liệu giọng nói, tải Tiếng Việt. Sau đó tắt hẳn Chrome rồi mở lại trang.';
  }
  if (ios) {
    return 'Máy chưa có giọng đọc tiếng Việt. Vào Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > Tiếng Việt, tải giọng Linh. Sau đó mở lại trang.';
  }
  if (!edge) {
    return 'Trình duyệt này trên máy tính chưa có giọng đọc tiếng Việt. Anh mở trang bằng Microsoft Edge (có sẵn giọng tiếng Việt HoaiMy, NamMinh) là nghe được ngay.';
  }
  return 'Máy tính chưa có giọng đọc tiếng Việt. Vào Cài đặt Windows > Thời gian và ngôn ngữ > Giọng nói > Thêm giọng nói > Tiếng Việt, rồi mở lại trình duyệt.';
}

// Lời nhắc hiện một lần trên màn hình khi máy không đọc được tiếng Việt.
function showNotice(reason) {
  if (noticeShown || typeof document === 'undefined' || !document.body) return;
  noticeShown = true;
  const box = document.createElement('div');
  box.className = 'voice-notice';
  box.setAttribute('role', 'alert');
  box.style.cssText = 'position:fixed;left:8px;right:8px;bottom:8px;z-index:9999;background:#fff3cd;color:#3b2f00;'
    + 'border:1px solid #e0c060;border-radius:12px;padding:10px 12px;font-size:.95rem;box-shadow:0 2px 10px rgba(0,0,0,.2)';
  const p = document.createElement('p');
  p.style.margin = '0 0 8px';
  p.textContent = `🔇 ${reason ? reason + ' ' : ''}${voiceHelp()}`;
  const btn = document.createElement('button');
  btn.className = 'btn';
  btn.textContent = 'Đã hiểu';
  btn.onclick = () => box.remove();
  box.append(p, btn);
  document.body.append(box);
}

export function stopSpeech() {
  pending = null;
  clearTimeout(pendingTimer);
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  if (claudeTts) { try { claudeTts.stop(); } catch (e) { /* bỏ qua */ } }
}

// Chia câu dài thành đoạn ngắn: một số trình duyệt tự dừng khi một lần đọc quá dài.
export function chunks(text, max = 160) {
  const parts = String(text).replace(/\s+/g, ' ').trim().split(/(?<=[.!?…:;])\s+/);
  const out = [];
  for (const s of parts) {
    if (!s) continue;
    if (out.length && (out[out.length - 1] + ' ' + s).length <= max) out[out.length - 1] += ' ' + s;
    else if (s.length <= max) out.push(s);
    else {
      let cur = '';
      for (const w of s.split(/(?<=,)\s+|\s+/)) {
        if ((cur + ' ' + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim();
      }
      if (cur) out.push(cur);
    }
  }
  return out;
}

export function speak(text) {
  if (!enabled || !text) return;
  pickVoice();
  if (!viVoice && claudeTts) {
    claudeTts.speak(text, { language: 'vi', rate: 0.95 }).catch(() => {});
    return;
  }
  if (!('speechSynthesis' in window)) { showNotice(); return; }
  // Danh sách giọng có thể chưa tải xong ở lần đọc đầu: chờ tối đa 2 giây.
  if (!viVoice && !voicesLoaded) {
    pending = text;
    clearTimeout(pendingTimer);
    pendingTimer = setTimeout(() => {
      pickVoice();
      voicesLoaded = true;
      if (pending) { const t = pending; pending = null; speak(t); }
    }, 2000);
    return;
  }
  if (!viVoice) { showNotice(); return; }
  const synth = window.speechSynthesis;
  synth.cancel();
  const list = chunks(text);
  // Chờ một chút sau cancel(): Chrome đôi khi bỏ qua câu nói ngay sau khi vừa dừng.
  setTimeout(() => {
    if (synth.paused) synth.resume();
    for (const part of list) {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = 'vi-VN';
      u.voice = viVoice;
      u.rate = 0.92;
      u.pitch = 1.05;
      u.onerror = (e) => {
        const err = e && e.error;
        if (err === 'interrupted' || err === 'canceled') return;
        lastError = err || 'lỗi không rõ';
        if (err === 'not-allowed') return; // chưa chạm vào trang lần nào, lần sau sẽ đọc được
        showNotice(`Giọng đọc gặp lỗi (${lastError}).`);
      };
      synth.speak(u);
    }
  }, 60);
}

// Cách đọc tên ô cho dễ nghe, ví dụ "e4" -> "e bốn".
const LETTER = { a: 'a', b: 'bê', c: 'xê', d: 'đê', e: 'e', f: 'ép', g: 'gờ', h: 'hát' };
const NUM = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám'];
export function sayableSquare(sq) {
  return `${LETTER[sq[0]]} ${NUM[parseInt(sq[1], 10)]}`;
}

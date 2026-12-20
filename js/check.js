// Màn "Kiểm tra máy" (giai đoạn 0): giọng đọc, máy đánh cờ, bàn cờ chạm.
import { Board } from './board.js';
import { speak, speechSupported, vietnameseVoice, allVoices, usingClaudeVoice, voiceHelp, lastSpeechError } from './speech.js';
import { play as sfx } from './sound.js';

export function renderCheck(app, { header, bindBack, back, getEngine, setScreen }) {
  const result = { voice: null, heard: null, engineInit: null, engineMove: null, engineStrong: null, tap: false };
  setScreen('check', `${header('Kiểm tra máy')}
    <div class="form">
      <div class="card"><h3>1. Giọng đọc tiếng Việt</h3><p id="vinfo" class="muted"></p>
        <div class="row"><button class="btn" data-act="speak">🔊 Đọc thử</button><button class="btn" data-act="heard-yes">Nghe rõ</button><button class="btn" data-act="heard-no">Không nghe được</button></div></div>
      <div class="card"><h3>2. Máy đánh cờ</h3><p id="einfo" class="muted">Bấm để chạy thử. Lần đầu có thể mất vài giây để tải.</p>
        <button class="btn" data-act="engine">▶ Chạy thử máy đánh cờ</button></div>
      <div class="card"><h3>3. Bàn cờ chạm</h3><p id="tinfo">Chạm vào quân Tốt trắng, rồi chạm vào ô e4.</p><div class="board-wrap small" id="bw"></div></div>
      <div class="card"><h3>Kết quả</h3><textarea id="out" class="input" rows="9" readonly></textarea>
        <button class="btn primary" data-act="copy">Sao chép kết quả</button><p id="copied" class="muted small"></p></div>
    </div>`);
  bindBack(back);

  const out = () => {
    if (!app.querySelector('#out')) return;
    const v = vietnameseVoice();
    const lines = [
      `Trình duyệt: ${navigator.userAgent}`,
      `Màn hình: ${window.innerWidth}x${window.innerHeight}, tỉ lệ ${window.devicePixelRatio}`,
      `Kết nối an toàn (https): ${window.isSecureContext ? 'có' : 'không'}`,
      `Có giọng đọc: ${speechSupported() ? 'có' : 'không'}; giọng tiếng Việt: ${v ? v.name + ' (' + v.lang + ')' : 'không thấy'}; tổng số giọng: ${allVoices().length}; giọng có chữ vi: ${allVoices().filter((x) => /vi/i.test(x.lang)).map((x) => x.name + ' ' + x.lang).join(', ') || 'không'}; lỗi đọc: ${lastSpeechError() || 'không'}; giọng Claude: ${usingClaudeVoice() ? 'đang dùng' : 'không dùng'}`,
      `Nghe rõ giọng đọc: ${result.heard === null ? 'chưa thử' : result.heard ? 'có' : 'không'}`,
      `Máy đánh cờ tải xong sau: ${result.engineInit === null ? 'chưa thử' : result.engineInit}`,
      `Nước đi cấp thấp (độ sâu 8): ${result.engineMove === null ? 'chưa thử' : result.engineMove}`,
      `Nước đi cấp cao (giới hạn Elo 2000): ${result.engineStrong === null ? 'chưa thử' : result.engineStrong}`,
      `Bàn cờ chạm: ${result.tap ? 'đạt' : 'chưa xong'}`,
    ];
    app.querySelector('#out').value = lines.join('\n');
  };

  const showVoice = () => {
    if (!app.querySelector('#vinfo')) return; // đã rời màn hình
    const v = vietnameseVoice();
    app.querySelector('#vinfo').textContent = usingClaudeVoice()
      ? 'Máy chưa có giọng tiếng Việt, trang đang dùng giọng đọc của Claude. Anh bấm Đọc thử để nghe.'
      : v ? `Có giọng tiếng Việt: ${v.name} (${v.lang}). Anh bấm Đọc thử.` : voiceHelp();
    out();
  };
  showVoice();
  setTimeout(showVoice, 1200);

  app.querySelector('[data-act="speak"]').onclick = () => speak('Xin chào, Bạn Rùa đây. Bạn có nghe rõ không? Ô e bốn, ô hát tám.');
  app.querySelector('[data-act="heard-yes"]').onclick = () => { result.heard = true; out(); };
  app.querySelector('[data-act="heard-no"]').onclick = () => { result.heard = false; out(); };

  app.querySelector('[data-act="engine"]').onclick = async () => {
    const info = app.querySelector('#einfo');
    const eng = getEngine();
    try {
      info.textContent = 'Đang tải máy đánh cờ…';
      let t = performance.now();
      await eng.init();
      result.engineInit = `${Math.round(performance.now() - t)} ms`;
      info.textContent = `Tải xong sau ${result.engineInit}. Đang thử nước đi…`;
      t = performance.now();
      const mv = await eng.bestMove('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', { depth: 8 });
      result.engineMove = `${Math.round(performance.now() - t)} ms (${mv ? mv.from + mv.to : 'không có'})`;
      t = performance.now();
      const mv2 = await eng.bestMove('r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3', { limitElo: 2000, movetime: 600 });
      result.engineStrong = `${Math.round(performance.now() - t)} ms (${mv2 ? mv2.from + mv2.to : 'không có'})`;
      const slow = parseInt(result.engineMove, 10) > 2000;
      info.textContent = `Tải ${result.engineInit}; nước cấp thấp ${result.engineMove}; nước cấp cao ${result.engineStrong}. ${slow ? 'Hơi chậm trên máy này.' : 'Đạt.'}`;
      sfx('good');
    } catch (e) {
      info.textContent = `Stockfish không chạy được ở đây (${e.message}). Máy cấp 1 đến 6 vẫn chơi bằng máy dự phòng; cấp 7 đến 10 chưa dùng được.`;
      result.engineInit = result.engineInit || `lỗi: ${e.message}`;
    }
    out();
  };

  const board = new Board(app.querySelector('#bw'));
  let pos = 'e2';
  let sel = false;
  const draw = (extra = {}) => board.update({ [pos]: 'wP' }, { ...(sel ? { selected: pos, dots: pos === 'e2' ? ['e3', 'e4'] : [] } : {}), ...extra });
  draw();
  board.onTap = (sq) => {
    if (result.tap) return;
    if (sq === pos) { sel = !sel; draw(); return; }
    if (sel && sq === 'e4' && pos === 'e2') {
      pos = 'e4'; sel = false; result.tap = true; sfx('good');
      draw({ good: ['e4'] });
      app.querySelector('#tinfo').textContent = 'Đạt: chạm để đi hoạt động tốt.';
      out();
    } else if (sel) { sfx('wrong'); draw({ wrong: [sq] }); }
  };

  app.querySelector('[data-act="copy"]').onclick = async () => {
    out();
    const ta = app.querySelector('#out');
    try {
      await navigator.clipboard.writeText(ta.value);
    } catch (e) {
      ta.select();
      document.execCommand('copy');
    }
    app.querySelector('#copied').textContent = 'Đã sao chép. Anh dán vào tin nhắn gửi em nhé.';
  };
  out();
}

// Âm thanh ngắn tạo bằng Web Audio, không cần file âm thanh.
let ctx = null;
let enabled = true;
export function setSoundEnabled(v) { enabled = !!v; }

function tone(freq, start, dur, type = 'sine', gain = 0.15) {
  const c = ctx;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, c.currentTime + start);
  g.gain.exponentialRampToValueAtTime(gain, c.currentTime + start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + start + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + start);
  o.stop(c.currentTime + start + dur + 0.02);
}

export function play(kind) {
  if (!enabled) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    switch (kind) {
      case 'move': tone(420, 0, 0.07, 'triangle', 0.12); break;
      case 'capture': tone(300, 0, 0.09, 'square', 0.08); tone(220, 0.06, 0.08, 'square', 0.06); break;
      case 'good': tone(660, 0, 0.12); tone(880, 0.1, 0.16); break;
      case 'star': tone(880, 0, 0.08); tone(1175, 0.07, 0.12); break;
      case 'wrong': tone(240, 0, 0.18, 'sine', 0.08); break;
      case 'check': tone(520, 0, 0.1, 'sawtooth', 0.06); break;
      case 'win': [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.12, 0.22)); break;
      case 'lose': [392, 330, 262].forEach((f, i) => tone(f, i * 0.15, 0.25, 'sine', 0.08)); break;
      default: tone(500, 0, 0.08);
    }
  } catch (e) { /* trình duyệt chặn âm thanh: bỏ qua */ }
}

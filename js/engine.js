// Bọc Stockfish (chạy trong Web Worker) để hỏi nước đi tốt nhất.
export const ENGINE_URL = 'engine/stockfish-17.1-lite-single-03e3232.js';

export class Engine {
  constructor(url = ENGINE_URL, WorkerImpl = globalThis.Worker) {
    this.url = url;
    this.WorkerImpl = WorkerImpl;
    this.worker = null;
    this.ready = null;
    this.listeners = [];
    this.queue = Promise.resolve();
    this.failed = false;   // true khi trình duyệt không cho chạy Stockfish
  }

  _send(cmd) { this.worker.postMessage(cmd); }

  _waitFor(test, timeoutMs = 20000) {
    return new Promise((resolve, reject) => {
      const t = setTimeout(() => {
        this.listeners = this.listeners.filter((l) => l !== fn);
        reject(new Error('Máy đánh cờ không trả lời'));
      }, timeoutMs);
      const fn = (line) => {
        if (line === '__engine_error__') {
          clearTimeout(t);
          this.listeners = this.listeners.filter((l) => l !== fn);
          reject(new Error('Máy đánh cờ không chạy được trên trình duyệt này'));
          return true;
        }
        if (test(line)) {
          clearTimeout(t);
          this.listeners = this.listeners.filter((l) => l !== fn);
          resolve(line);
          return true;
        }
        return false;
      };
      this.listeners.push(fn);
    });
  }

  init() {
    if (this.ready) return this.ready;
    this.ready = (async () => {
      if (!this.WorkerImpl) throw new Error('Trình duyệt không hỗ trợ Worker');
      this.worker = new this.WorkerImpl(this.url);
      this.worker.onerror = () => {
        this.failed = true;
        for (const l of [...this.listeners]) l('__engine_error__');
      };
      this.worker.onmessage = (e) => {
        const line = typeof e === 'string' ? e : (e && e.data !== undefined ? String(e.data) : '');
        for (const l of [...this.listeners]) l(line);
      };
      this._send('uci');
      await this._waitFor((l) => l.startsWith('uciok'), 15000);
      this._send('isready');
      await this._waitFor((l) => l.startsWith('readyok'), 15000);
      this.isReady = true;
      return true;
    })().catch((e) => { this.failed = true; throw e; });
    return this.ready;
  }

  // opts: { depth, movetime, limitElo }
  bestMove(fen, opts = {}) {
    const job = async () => {
      if (this.failed) throw new Error('Máy đánh cờ không chạy được trên trình duyệt này');
      await this.init();
      if (opts.limitElo) {
        this._send('setoption name UCI_LimitStrength value true');
        this._send(`setoption name UCI_Elo value ${opts.limitElo}`);
      } else {
        this._send('setoption name UCI_LimitStrength value false');
      }
      this._send('isready');
      await this._waitFor((l) => l.startsWith('readyok'));
      this._send(`position fen ${fen}`);
      if (opts.depth) this._send(`go depth ${opts.depth}`);
      else this._send(`go movetime ${opts.movetime || 500}`);
      const line = await this._waitFor((l) => l.startsWith('bestmove'), 30000);
      const mv = line.split(/\s+/)[1];
      if (!mv || mv === '(none)') return null;
      return { from: mv.slice(0, 2), to: mv.slice(2, 4), promotion: mv[4] || undefined };
    };
    const p = this.queue.then(job, job);
    this.queue = p.catch(() => {});
    return p;
  }

  terminate() { if (this.worker) this.worker.terminate(); this.worker = null; this.ready = null; }
}

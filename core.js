// core.js: tiện ích, lưu tiến độ, lịch ôn (SRS), âm thanh, micro.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const plain = s => s.toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const norm = s => s.toLowerCase().normalize('NFC').replace(/['’‘]/g, '').replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
const IC = {
  play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="4"/>',
  prev: '<path d="M19 5v14L8 12zM5 5v14"/>', next: '<path d="M5 5v14l11-7zM19 5v14"/>',
  snd: '<path d="M4 9v6h4l5 4V5L8 9zM16 9q2.500 3 0 6M18.500 6.500q5 5.500 0 11"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11q0 7 7 7t7-7M12 18v3"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>', ok: '<path d="M5 13l5 5 9-11"/>', back: '<path d="M15 5l-7 7 7 7"/>',
  day: '<rect x="5" y="4" width="14" height="13" rx="3"/><path d="M5 11h14M12 4v7M8 20l1.500-3M16 20l-1.500-3"/>', book: '<path d="M12 6q-4-3-8-1v13q4-2 8 1 4-3 8-1V5q-4-2-8 1zM12 6v13"/>',
  talk: '<path d="M4 5h12v9H9l-4 3v-3H4zM19 9h1v8h-1v3l-4-3h-3"/>', wave: '<path d="M4 10v4M8 6v12M12 9v6M16 4v16M20 10v4"/>', abc: '<path d="M4 18L8 6l4 12M5.500 14h5M15 9h5l-5 9h5M15.500 4.500l2 2 2-2"/>', ai: '<path d="M12 4v3M5 7h14v11H5zM9 12v1M15 12v1M2 11v3M22 11v3"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const sndBtn = (key, label = 'Nghe') => `<button class="snd" data-snd="${key}" aria-label="${esc(label)}">${ic('snd')}</button>`;
const toastEl = $('#toast');
function toast(t) { const e = toastEl, d = $('#dlg'); (d.open ? d : document.body).append(e); e.textContent = t; e.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => e.hidden = true, 3200); }

// ---------- Ngày ----------
const dayNo = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

// ---------- Tiến độ ----------
// Mỗi khoá có tiến độ riêng. S luôn trỏ tới khoá đang mở.
const KEYS = { cs: 'cau-cs-v1', en: 'cau-en-v1' }, DOCS = { cs: 'progress', en: 'progress-en' };
const blank = () => ({ set: { lv: 'A1', goal: 10, speed: 1, t: 0 }, cards: {}, log: {}, dlg: {}, gram: {}, notes: {}, ear: [0, 0], reset: 0 });
let LANG = 'cs'; try { if (localStorage.getItem('cau-lang') === 'en') LANG = 'en'; } catch { }
const ST = {};
for (const l in KEYS) { let o = blank(); try { o = Object.assign(o, JSON.parse(localStorage.getItem(KEYS[l]) || '{}')); } catch { } ST[l] = { S: o, ref: null, synced: false, last: '', timer: 0, chain: Promise.resolve() }; }
let S = ST[LANG].S, C = COURSES[LANG];
// Gộp tiến độ từ hai thiết bị: thẻ nào mới hơn thì giữ, số liệu ngày lấy giá trị lớn hơn.
function merge(a, b) {
  if ((a.reset || 0) !== (b.reset || 0)) return (a.reset || 0) > (b.reset || 0) ? a : Object.assign(blank(), b);
  const o = Object.assign(blank(), a);
  o.set = (b.set?.t || 0) > (a.set?.t || 0) ? b.set : a.set;
  o.cards = { ...a.cards }; for (const k in b.cards || {}) if (!o.cards[k] || b.cards[k][5] > o.cards[k][5]) o.cards[k] = b.cards[k];
  o.log = { ...a.log }; for (const d in b.log || {}) { const x = { ...(o.log[d] || {}) }; for (const k in b.log[d]) x[k] = Math.max(x[k] || 0, b.log[d][k]); o.log[d] = x; }
  o.dlg = { ...a.dlg }; for (const d in b.dlg || {}) o.dlg[d] = { ...b.dlg[d], ...o.dlg[d] };
  o.gram = { ...b.gram }; for (const g in a.gram) o.gram[g] = Math.max(a.gram[g], o.gram[g] || 0);
  o.notes = { ...b.notes, ...a.notes }; o.ear = (b.ear?.[1] || 0) > a.ear[1] ? b.ear : a.ear;
  return o;
}
const keep = l => { try { localStorage.setItem(KEYS[l], JSON.stringify(ST[l].S)); } catch { } };
const later = l => { clearTimeout(ST[l].timer); ST[l].timer = setTimeout(() => push(l), 1500); };
function save() { ST[LANG].S = S; keep(LANG); later(LANG); }
function push(l) {
  const x = ST[l]; if (!x.ref || !x.synced) return;
  x.chain = x.chain.then(async () => { const j = JSON.stringify(x.S); if (j === x.last) return; try { await x.ref.set({ json: j }); x.last = j; } catch (e) { console.warn('Chưa lưu được lên tài khoản', e); } });
}
async function connect(onChange) {
  if (!window.claude?.use) return;
  const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
  const id = await user?.id?.(); if (!db || !id) return;
  for (const l in ST) {
    const x = ST[l]; x.ref = db.doc(`data/users/${id}/${DOCS[l]}`);
    x.ref.onSnapshot(sn => {
      if (sn.metadata?.fromCache && !sn.exists) return;
      if (sn.exists) {
        const j = sn.data().json;
        if (j !== x.last) try { const before = JSON.stringify(x.S); x.S = merge(x.S, JSON.parse(j)); x.last = j; if (l === LANG) S = x.S; if (JSON.stringify(x.S) !== before) { keep(l); if (l === LANG) onChange(); } } catch { }
      }
      if (!sn.metadata?.fromCache) { x.synced = true; later(l); }
    }, () => { });
  }
}
addEventListener('visibilitychange', () => { if (document.hidden) for (const l in ST) push(l); });
const today = () => S.log[dayKey()] ||= {};
function count(k, n = 1) { const t = today(); t[k] = (t[k] || 0) + n; save(); }
function streak() { let n = 0; const d = new Date(); if (!active(dayKey(d))) d.setDate(d.getDate() - 1); while (active(dayKey(d))) { n++; d.setDate(d.getDate() - 1); } return n; }
const active = k => { const l = S.log[k]; return !!l && ((l.n || 0) + (l.r || 0) + (l.s || 0) + (l.g || 0) + (l.d || 0) > 0); };
// Đếm phút học thật: chỉ tính khi trang đang mở và vừa có thao tác hoặc đang phát tiếng.
let lastAct = Date.now(); for (const e of ['pointerdown', 'keydown', 'scroll']) addEventListener(e, () => lastAct = Date.now(), { passive: true, capture: true });
setInterval(() => { if (!document.hidden && (Date.now() - lastAct < 6e4 || !au.paused)) { const t = today(); t.sec = (t.sec || 0) + 10; if (t.sec % 60 === 0) save(); } }, 1e4);

// ---------- Lịch ôn: biến thể của SM-2 ----------
// Thẻ = [ngày đến hạn, khoảng cách, độ dễ, số lần ôn, số lần quên, thời điểm sửa]
function nextCard(c, g) {
  let [, iv, ease, reps, laps] = c || [0, 0, 2.4, 0, 0];
  if (!iv) iv = [0, 1, 1, 2, 4][g];
  else if (g === 1) { iv = Math.max(1, Math.round(iv * .25)); ease -= .2; laps++; }
  else { const f = g === 2 ? 1.2 : g === 3 ? ease : ease * 1.3; if (g === 2) ease -= .12; if (g === 4) ease += .1; iv = Math.max(iv + (g > 2 ? 1 : 0), Math.round(iv * f)); }
  ease = Math.min(3, Math.max(1.3, ease)); iv = Math.min(iv, 365);
  return [dayNo() + iv, iv, +ease.toFixed(2), reps + 1, laps, Date.now()];
}
const grade = (id, g) => { S.cards[id] = nextCard(S.cards[id], g); save(); };
const known = id => !!S.cards[id];
const strong = id => S.cards[id]?.[1] >= 21;
const ivText = n => n < 30 ? `${n} ngày` : n < 365 ? `${Math.round(n / 30)} tháng` : '1 năm';

// ---------- Âm thanh ----------
// Mỗi gói .mp3 gồm nhiều câu nối nhau; AUD[key] = [gói, vị trí byte, độ dài, mili giây].
let AUD = {}, PACKS = []; const packs = {}, au = new Audio(); au.preservesPitch = true; let auRes = null, auUrl = '';
const loadPack = p => packs[p] ||= fetch(`audio/${p}.mp3`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { delete packs[p]; throw e; });
async function clip(key) { const a = AUD[key]; const b = await loadPack(PACKS[a[0]]); return b.slice(a[1], a[1] + a[2]); }
function stop() { st = 'end'; au.pause(); if (auRes) { const r = auRes; auRes = null; r(false); } }
// Phát một câu. Trả về true nếu phát hết, false nếu bị dừng.
let playId = 0, st = 'end'; // st: load, on, end
async function play(key, rate = S.set.speed) {
  stop(); const me = ++playId;
  if (!AUD[key]) return false;
  st = 'load';
  let buf; try { buf = await clip(key); } catch { if (me === playId) st = 'end', toast('Không tải được âm thanh. Kiểm tra mạng rồi thử lại.'); return false; }
  if (me !== playId) return false;
  if (auUrl) URL.revokeObjectURL(auUrl);
  auUrl = URL.createObjectURL(new Blob([buf], { type: 'audio/mpeg' })); au.src = auUrl; au.playbackRate = au.defaultPlaybackRate = rate;
  return new Promise(res => { const end = v => { if (auRes === res) { auRes = null; st = 'end'; res(v); } }; auRes = res; st = 'on'; au.onended = () => end(true); au.onerror = () => end(false); au.play().catch(() => end(false)); });
}
const frac = key => { const d = AUD[key]?.[3] / 1000; return d ? Math.min(1, au.currentTime / d) : 0; };
document.addEventListener('click', e => { const b = e.target.closest('[data-snd]'); if (b) { e.stopPropagation(); play(b.dataset.snd); } });
// Tô sáng từ đang đọc (ước lượng theo độ dài chữ).
const words = t => t.split(' ').map(w => `<span>${esc(w)}</span>`).join(' ');
function karaoke(el, key) {
  const sp = $$('span', el), L = sp.map(s => s.textContent.length + 1), T = L.reduce((a, b) => a + b, 0), id = playId;
  (function tick() {
    const on = el.isConnected && playId === id && st !== 'end', f = st === 'on' ? frac(key) * T : -1; let c = 0;
    sp.forEach((s, i) => { s.classList.toggle('hit', on && f >= c && f < c + L[i]); c += L[i]; });
    if (on) requestAnimationFrame(tick);
  })();
}

// ---------- Micro và nhận diện giọng nói ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let micOff = !navigator.mediaDevices?.getUserMedia, srOff = !SR;
let rec = null;
async function recStart() {
  const st = await navigator.mediaDevices.getUserMedia({ audio: true }), m = new MediaRecorder(st), ch = [];
  m.ondataavailable = e => ch.push(e.data); rec = m; m.start();
  return () => new Promise(r => { m.onstop = () => { st.getTracks().forEach(t => t.stop()); rec = null; r(new Blob(ch, { type: m.mimeType })); }; m.stop(); });
}
let AC; async function envelope(buf, n = 90) {
  AC ||= new (window.AudioContext || window.webkitAudioContext)(); const d = (await AC.decodeAudioData(buf.slice(0))).getChannelData(0);
  let a = 0, b = d.length - 1; const mx = d.reduce((m, v) => Math.max(m, Math.abs(v)), 0) * .06; while (a < b && Math.abs(d[a]) < mx) a++; while (b > a && Math.abs(d[b]) < mx) b--;
  const st = (b - a) / n, o = []; for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let j = a + i * st | 0; j < a + (i + 1) * st; j += 8) { s += d[j] * d[j]; c++; } o.push(Math.sqrt(s / (c || 1))); } const M = Math.max(...o) || 1; return o.map(v => v / M);
}
const envSvg = (e, c) => `<svg class="env" viewBox="0 0 ${e.length * 4} 58" preserveAspectRatio="none" aria-hidden="true">${e.map((v, i) => `<rect x="${i * 4}" y="${29 - v * 27}" width="2.6" height="${Math.max(2, v * 54)}" rx="1.300" fill="${c}"/>`).join('')}</svg>`;
function listen() {
  return new Promise((res, rej) => { const r = new SR(); r.lang = C.speech; r.interimResults = false; r.maxAlternatives = 3; let got = null; r.onresult = e => got = [...e.results[0]].map(a => a.transcript); r.onerror = e => rej(e.error); r.onend = () => got ? res(got) : rej('no-speech'); listen.stop = () => r.stop(); try { r.start(); } catch (e) { rej(e); } });
}
// So câu nói với câu mẫu theo từng từ (chuỗi con chung dài nhất).
function diff(target, said, loose = false) {
  const T = target.split(' '), f = loose ? s => plain(norm(s)) : norm, a = T.map(f), b = f(said).split(' '), n = a.length, m = b.length;
  const D = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) D[i][j] = a[i] === b[j] ? D[i + 1][j + 1] + 1 : Math.max(D[i + 1][j], D[i][j + 1]);
  const hit = Array(n).fill(false); let i = 0, j = 0; while (i < n && j < m) if (a[i] === b[j]) { hit[i] = true; i++; j++; } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++;
  return { html: T.map((w, k) => `<span class="${hit[k] ? 'y' : 'x'}">${esc(w)}</span>`).join(' '), pct: Math.round(100 * hit.filter(Boolean).length / n) };
}

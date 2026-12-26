// Demo window: move, draw, zoom, OBS mode and rotate, as in the real app.
const $ = (id) => document.getElementById(id);
const stage = $('stage'), win = $('win'), ink = $('ink'), ctx = ink.getContext('2d');
let x = 0, y = 0, from = null, stroke = null, strokes = [];

const locale = document.documentElement.lang === 'de' ? 'de-DE' : 'en-GB';

function clock() {
  const now = new Date();
  $('time').textContent = now.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  $('date').textContent = now.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long' });
}
clock();
setInterval(clock, 10000);

function paint() {
  const w = ink.clientWidth, h = ink.clientHeight, dpr = window.devicePixelRatio || 1;
  if (ink.width !== Math.round(w * dpr) || ink.height !== Math.round(h * dpr)) {
    ink.width = Math.round(w * dpr);
    ink.height = Math.round(h * dpr);
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  ctx.lineWidth = 5;
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.strokeStyle = '#ffd23f';
  for (const s of strokes) {
    ctx.beginPath();
    s.forEach(([px, py], i) => (i ? ctx.lineTo(px * w, py * h) : ctx.moveTo(px * w, py * h)));
    ctx.stroke();
  }
}
new ResizeObserver(() => { place(x, y); paint(); }).observe(win);

function place(nx, ny) {  // the window stays on the stage
  const mx = Math.max(0, (stage.clientWidth - win.offsetWidth) / 2);
  const my = Math.max(0, (stage.clientHeight - win.offsetHeight) / 2);
  x = Math.min(mx, Math.max(-mx, nx));
  y = Math.min(my, Math.max(-my, ny));
  win.style.setProperty('--x', x + 'px');
  win.style.setProperty('--y', y + 'px');
}

const point = (e) => {
  const r = ink.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
};
win.addEventListener('pointerdown', (e) => {
  win.setPointerCapture(e.pointerId);
  if (win.classList.contains('draw')) strokes.push((stroke = [point(e)]));
  else from = [e.clientX - x, e.clientY - y];
});
win.addEventListener('pointermove', (e) => {
  if (stroke) { stroke.push(point(e)); paint(); }
  else if (from) place(e.clientX - from[0], e.clientY - from[1]);
});
for (const ev of ['pointerup', 'pointercancel']) win.addEventListener(ev, () => { from = stroke = null; });

function act(name) {
  if (name === 'clear') { strokes = []; paint(); return; }
  const on = name === 'obs' ? stage.classList.toggle('obs') : win.classList.toggle(name === 'turn' ? 'land' : name);
  if (name === 'turn') { strokes = []; paint(); }  // as in the app: rotating clears the drawing
  document.querySelector(`[data-act="${name}"]`).setAttribute('aria-pressed', on);
}
document.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => act(b.dataset.act)));
win.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const name = { d: 'draw', z: 'zoom', o: 'obs', g: 'turn', c: 'clear' }[e.key.toLowerCase()];
  if (name) { e.preventDefault(); act(name); }
});

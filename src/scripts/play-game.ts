// Play mode: "Bip collects the cards" — a tiny DOM platformer, loaded only when someone presses Play.
import { BIP } from '../components/bip-svgs';

export type PlayCard = { id: string; title: string; cat: string; text: string; img: string; href: string; tone: string };
export type PlayData = {
  lang: 'en' | 'vi';
  cv: string;
  home: string;
  cards: PlayCard[];
  t: Record<string, string>;
};

type Plat = { x: number; y: number; w: number };
type Level = { W: number; H: number; ground: number; plats: Plat[]; cards: { x: number; y: number }[]; start: number };

// Two hand-made layouts: wide for desktop / landscape, tall for phones.
const WIDE: Level = {
  W: 1280, H: 720, ground: 620, start: 640,
  plats: [
    { x: 120, y: 500, w: 210 }, { x: 420, y: 410, w: 190 }, { x: 700, y: 490, w: 210 },
    { x: 960, y: 380, w: 200 }, { x: 560, y: 280, w: 170 }, { x: 230, y: 290, w: 160 },
  ],
  cards: [
    { x: 197, y: 405 }, { x: 487, y: 315 }, { x: 777, y: 395 }, { x: 1032, y: 285 },
    { x: 617, y: 185 }, { x: 282, y: 195 }, { x: 1180, y: 525 },
  ],
};
const TALL: Level = {
  W: 420, H: 860, ground: 760, start: 300,
  plats: [
    { x: 24, y: 640, w: 150 }, { x: 246, y: 550, w: 150 }, { x: 40, y: 460, w: 150 },
    { x: 240, y: 370, w: 150 }, { x: 30, y: 280, w: 150 }, { x: 236, y: 190, w: 150 },
  ],
  cards: [
    { x: 71, y: 545 }, { x: 293, y: 455 }, { x: 87, y: 365 }, { x: 287, y: 275 },
    { x: 77, y: 185 }, { x: 283, y: 95 }, { x: 182, y: 665 },
  ],
};
const CW = 56, CH = 76; // card size (world px)
const BW = 92, BH = 110; // Bip sprite
const HB = { w: 54, h: 96 }; // Bip hitbox
const G = 2600, JUMP = 1060, SPEED = 400;

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, cls = '', html = '') => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
};
const uid = () => 'p' + Math.random().toString(36).slice(2, 8);
const fmt = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export function startGame(data: PlayData, opener?: HTMLElement | null) {
  const t = data.t;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarse = matchMedia('(pointer: coarse)').matches;

  // ---------- DOM ----------
  const root = el('div', 'pm');
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', t.title);
  const view = el('div', 'pm-view');
  const stage = el('div', 'pm-stage');
  view.append(stage);

  const hud = el('div', 'pm-hud');
  const count = el('div', 'pm-pill pm-count');
  const slots = el('span', 'pm-slots');
  data.cards.forEach(() => slots.append(el('i')));
  const countTxt = el('span', 'pm-n');
  count.append(el('span', 'pm-ico', '🃏'), slots, countTxt);
  const timer = el('div', 'pm-pill pm-timer', '⏱ 00:00');
  const left = el('div', 'pm-hud-l');
  left.append(count, timer);
  const soundBtn = el('button', 'pm-ibtn') as HTMLButtonElement;
  soundBtn.type = 'button';
  const closeBtn = el('button', 'pm-ibtn', '✕') as HTMLButtonElement;
  closeBtn.type = 'button';
  closeBtn.setAttribute('aria-label', t.close);
  const right = el('div', 'pm-hud-r');
  right.append(soundBtn, closeBtn);
  hud.append(left, right);

  const hint = el('div', 'pm-hint', t.keys);
  const live = el('div', 'sr-only');
  live.setAttribute('aria-live', 'polite');

  const pads = el('div', 'pm-pads');
  const mkPad = (cls: string, label: string, txt: string) => {
    const b = el('button', `pm-pad ${cls}`, txt) as HTMLButtonElement;
    b.type = 'button';
    b.setAttribute('aria-label', label);
    return b;
  };
  const padL = mkPad('l', t.left, '◀'), padR = mkPad('r', t.right, '▶'), padJ = mkPad('j', t.jump, t.jump);
  const padMove = el('div', 'pm-pad-move');
  padMove.append(padL, padR);
  pads.append(padMove, padJ);
  if (!coarse) pads.hidden = true; else hint.hidden = true;

  const modal = el('div', 'pm-modal');
  modal.hidden = true;

  root.append(view, hud, hint, pads, modal, live);
  document.body.append(root);
  document.documentElement.classList.add('pm-open');

  // ---------- state ----------
  let L: Level = WIDE;
  let got = new Set<number>();
  let x = 0, y = 0, vx = 0, vy = 0, onGround = true, face = 1;
  let paused = false, done = false, elapsed = 0, last = 0, raf = 0, loveUntil = 0;
  let muted = true;
  const keys = { l: false, r: false, j: false };
  let jumpQueued = false;
  let bip: HTMLDivElement, cardEls: HTMLDivElement[] = [];

  const setSound = () => {
    soundBtn.textContent = muted ? '🔇' : '🔊';
    soundBtn.setAttribute('aria-label', muted ? t.soundOn : t.soundOff);
  };
  setSound();

  let ac: AudioContext | null = null;
  const beep = (freqs: number[], dur = 0.09) => {
    if (muted) return;
    try {
      ac = ac || new AudioContext();
      freqs.forEach((f, i) => {
        const o = ac!.createOscillator(), g = ac!.createGain();
        o.type = 'square';
        o.frequency.value = f;
        const t0 = ac!.currentTime + i * dur;
        g.gain.setValueAtTime(0.05, t0);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
        o.connect(g).connect(ac!.destination);
        o.start(t0);
        o.stop(t0 + dur);
      });
    } catch { /* audio is optional */ }
  };

  const updateCount = () => {
    Array.from(slots.children).forEach((s, i) => s.classList.toggle('on', i < got.size));
    countTxt.textContent = `${got.size}/${data.cards.length}`;
  };

  function build() {
    const portrait = innerWidth / innerHeight < 0.85;
    L = portrait ? TALL : WIDE;
    stage.innerHTML = '';
    stage.style.width = L.W + 'px';
    stage.style.height = L.H + 'px';
    [[0.08, 0.14, 120], [0.6, 0.08, 160], [0.38, 0.3, 90]].forEach(([cx, cy, w]) => {
      const c = el('div', 'pm-cloud');
      Object.assign(c.style, { left: cx * L.W + 'px', top: cy * L.H + 'px', width: w + 'px', height: w * 0.32 + 'px' });
      stage.append(c);
    });
    L.plats.forEach((p) => {
      const d = el('div', 'pm-plat');
      Object.assign(d.style, { left: p.x + 'px', top: p.y + 'px', width: p.w + 'px' });
      stage.append(d);
    });
    const g = el('div', 'pm-ground');
    Object.assign(g.style, { top: L.ground + 'px', height: L.H - L.ground + 2000 + 'px' });
    stage.append(g);
    cardEls = L.cards.map((c, i) => {
      const d = el('div', 'pm-card', '<span>?</span>') as HTMLDivElement;
      Object.assign(d.style, { left: c.x + 'px', top: c.y + 'px', '--r': `${[-6, 5, -4, 7, -5, 4, -3][i]}deg`, '--d': `${i * 0.37}s` } as any);
      if (got.has(i)) d.classList.add('got');
      stage.append(d);
      return d;
    });
    bip = el('div', 'pm-bip') as HTMLDivElement;
    ['idle', 'run', 'jump', 'love', 'cheer'].forEach((p) => {
      const s = el('div', `pm-pose pose-${p}`, BIP[p].replaceAll('__U__', uid()));
      bip.append(s);
    });
    stage.append(bip);
    x = L.start; y = L.ground; vx = vy = 0; onGround = true;
    fit();
  }

  function fit() {
    const s = Math.min(innerWidth / L.W, innerHeight / L.H);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  function pose(): string {
    if (done) return 'cheer';
    if (performance.now() < loveUntil) return 'love';
    if (!onGround) return 'jump';
    return Math.abs(vx) > 1 ? 'run' : 'idle';
  }

  function render() {
    bip.style.transform = `translate(${x - BW / 2}px, ${y - BH}px)`;
    bip.dataset.pose = pose();
    bip.dataset.face = face > 0 ? 'r' : 'l';
    timer.textContent = `⏱ ${fmt(elapsed)}`;
  }

  function step(dt: number) {
    const dir = (keys.r ? 1 : 0) - (keys.l ? 1 : 0);
    vx = dir * SPEED;
    if (dir) face = dir;
    if (jumpQueued && onGround) { vy = -JUMP; onGround = false; beep([520, 780], 0.06); }
    jumpQueued = false;
    if (!keys.j && vy < -350) vy = -350; // short hop when jump is released early
    const prevY = y;
    vy += G * dt;
    x = Math.max(HB.w / 2, Math.min(L.W - HB.w / 2, x + vx * dt));
    y += vy * dt;
    onGround = false;
    if (vy >= 0) {
      const surfaces = [...L.plats, { x: -10, y: L.ground, w: L.W + 20 }];
      for (const p of surfaces) {
        if (prevY <= p.y + 0.5 && y >= p.y && x + HB.w / 2 > p.x + 6 && x - HB.w / 2 < p.x + p.w - 6) {
          y = p.y; vy = 0; onGround = true;
          break;
        }
      }
    }
    // card pickup
    const bx = x - HB.w / 2, by = y - HB.h;
    L.cards.forEach((c, i) => {
      if (got.has(i)) return;
      if (bx < c.x + CW && bx + HB.w > c.x && by < c.y + CH && by + HB.h > c.y) collect(i);
    });
  }

  function loop(now: number) {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    if (!paused && !done) {
      elapsed += dt;
      step(dt);
    }
    render();
    raf = requestAnimationFrame(loop);
  }

  // ---------- cards & popups ----------
  function cardFace(c: PlayCard, extra = '') {
    return `<div class="pm-face ${extra}"><div class="ph" style="background-image:url('${c.img}')"></div><div class="cap"><strong>${c.title}</strong><span class="tag t-${c.tone}">${c.cat}</span></div></div>`;
  }

  function collect(i: number) {
    got.add(i);
    loveUntil = performance.now() + 900;
    cardEls[i].classList.add('pop');
    setTimeout(() => cardEls[i]?.classList.add('got'), 380);
    updateCount();
    beep([660, 880, 1320]);
    const c = data.cards[got.size - 1];
    live.textContent = `${t.newCard} ${got.size}/${data.cards.length}: ${c.title}`;
    paused = true;
    setTimeout(() => showCard(c), reduce ? 0 : 420);
  }

  function openModal(html: string, cls: string) {
    modal.className = `pm-modal ${cls}`;
    modal.innerHTML = `<div class="pm-box" role="document">${html}</div>`;
    modal.hidden = false;
    const first = modal.querySelector<HTMLElement>('[data-focus]') || modal.querySelector<HTMLElement>('button, a');
    first?.focus();
  }
  function closeModal() {
    modal.hidden = true;
    modal.innerHTML = '';
    keys.l = keys.r = keys.j = false;
    view.focus();
  }

  function showCard(c: PlayCard) {
    const last = got.size === data.cards.length;
    openModal(`
      <div class="pm-flip">${cardFace(c)}<div class="pm-mini">${BIP.love.replaceAll('__U__', uid())}</div></div>
      <div class="pm-info">
        <p class="pm-label">${t.newCard} · ${got.size}/${data.cards.length}</p>
        <h2>${c.title}</h2>
        <p class="pm-text">${c.text}</p>
        <div class="pm-btns">
          <a class="btn btn-primary" href="${c.href}" target="_blank" rel="noopener">${t.details} ↗</a>
          <button type="button" class="btn pm-soft" data-focus data-next>${last ? t.finish : '▶ ' + t.cont}</button>
        </div>
      </div>`, 'card');
    modal.querySelector('[data-next]')!.addEventListener('click', () => {
      closeModal();
      if (last) win(); else paused = false;
    });
  }

  function win() {
    done = true;
    paused = true;
    beep([523, 659, 784, 1047], 0.12);
    const minis = data.cards.map((c, i) => `<a class="pm-m" href="${c.href}" target="_blank" rel="noopener" style="--r:${[-4, 3, -2, 4, -3, 2, -4][i]}deg" title="${c.title}"><img src="${c.img}" alt="${c.title}" loading="lazy"></a>`).join('');
    const confetti = reduce ? '' : Array.from({ length: 26 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 7) * 0.12}s;--c:${['#FF9A3C', '#2457F5', '#7B6BFF', '#FFD45C'][i % 4]}"></i>`).join('');
    openModal(`
      <div class="pm-confetti" aria-hidden="true">${confetti}</div>
      <div class="pm-cheer">${BIP.cheer.replaceAll('__U__', uid())}</div>
      <p class="pm-label">Achievement unlocked</p>
      <h2>${t.winTitle}</h2>
      <p class="pm-text">${t.winText.replaceAll('{n}', String(data.cards.length)).replace('{t}', fmt(elapsed))}</p>
      <div class="pm-minis">${minis}</div>
      <div class="pm-btns center">
        <a class="btn btn-primary" href="${data.cv}" download data-focus>⬇ ${t.cv}</a>
        <button type="button" class="btn pm-soft" data-close>${t.back}</button>
        <button type="button" class="btn pm-soft" data-again>↻ ${t.again}</button>
      </div>`, 'win');
    live.textContent = t.winTitle;
    modal.querySelector('[data-close]')!.addEventListener('click', close);
    modal.querySelector('[data-again]')!.addEventListener('click', () => {
      closeModal();
      got = new Set();
      done = false; paused = false; elapsed = 0;
      updateCount();
      build();
    });
  }

  // ---------- input ----------
  const K: Record<string, keyof typeof keys> = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', Space: 'j', ArrowUp: 'j', KeyW: 'j' };
  const onKey = (down: boolean) => (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      if (!modal.hidden && !done) { (modal.querySelector('[data-next]') as HTMLButtonElement)?.click(); return; }
      close();
      return;
    }
    if (!modal.hidden) return;
    const k = K[e.code];
    if (!k) return;
    if (document.activeElement && (document.activeElement as HTMLElement).closest('.pm-hud')) {
      if (k === 'j') return; // let Space/Enter press HUD buttons
    }
    e.preventDefault();
    if (k === 'j' && down && !keys.j) jumpQueued = true;
    keys[k] = down;
  };
  const kd = onKey(true), ku = onKey(false);
  addEventListener('keydown', kd);
  addEventListener('keyup', ku);

  const hold = (b: HTMLElement, k: keyof typeof keys) => {
    const on = (e: PointerEvent) => { e.preventDefault(); if (k === 'j' && !keys.j) jumpQueued = true; keys[k] = true; b.classList.add('down'); b.setPointerCapture?.(e.pointerId); };
    const off = () => { keys[k] = false; b.classList.remove('down'); };
    b.addEventListener('pointerdown', on);
    b.addEventListener('pointerup', off);
    b.addEventListener('pointercancel', off);
    b.addEventListener('lostpointercapture', off);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  };
  hold(padL, 'l'); hold(padR, 'r'); hold(padJ, 'j');

  soundBtn.addEventListener('click', () => { muted = !muted; setSound(); if (!muted) beep([660]); });
  closeBtn.addEventListener('click', close);

  // keep focus inside the dialog
  const trap = (e: FocusEvent) => { if (!root.contains(e.target as Node)) (modal.hidden ? view : (modal.querySelector('a,button') as HTMLElement))?.focus(); };
  document.addEventListener('focusin', trap);

  let lastPortrait = innerWidth / innerHeight < 0.85;
  const onResize = () => {
    const p = innerWidth / innerHeight < 0.85;
    if (p !== lastPortrait) { lastPortrait = p; build(); } else fit();
  };
  addEventListener('resize', onResize);
  const onVis = () => { if (document.hidden) { keys.l = keys.r = keys.j = false; } };
  document.addEventListener('visibilitychange', onVis);

  function close() {
    cancelAnimationFrame(raf);
    removeEventListener('keydown', kd);
    removeEventListener('keyup', ku);
    removeEventListener('resize', onResize);
    document.removeEventListener('focusin', trap);
    document.removeEventListener('visibilitychange', onVis);
    ac?.close().catch(() => {});
    root.remove();
    document.documentElement.classList.remove('pm-open');
    opener?.focus();
  }

  if (location.hash === '#pm-test') (window as any).__pm = { collect: (i: number) => collect(i) };

  // ---------- go ----------
  view.tabIndex = -1;
  build();
  updateCount();
  render();
  view.focus();
  last = performance.now();
  raf = requestAnimationFrame(loop);
}

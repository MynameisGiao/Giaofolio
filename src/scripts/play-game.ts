// Play mode: "Bip collects the cards" — a tiny DOM platformer, loaded only when someone presses Play.
import { BIP } from '../components/bip-svgs';

export type PlayCard = { id: string; title: string; cat: string; text: string; img: string; href: string; tone: string; overview: string; bullets: string[]; meta: [string, string][]; links: { label: string; href: string }[] };
export type PlayData = {
  lang: 'en' | 'vi';
  cv: string;
  home: string;
  cards: PlayCard[];
  t: Record<string, string>;
};

type Plat = { x: number; y: number; w: number; move?: { from: number; to: number; speed: number } };
type BugDef = { x: number; y: number; min: number; max: number; speed: number };
type Level = { W: number; H: number; ground: number; plats: Plat[]; cards: { x: number; y: number }[]; bugs: BugDef[]; start: number };

// Two hand-made layouts: wide for desktop / landscape, tall for phones.
// Platforms are solid: you can stand on them, bump your head on them and walk into their sides.
const WIDE: Level = {
  W: 1280, H: 720, ground: 620, start: 345,
  plats: [
    { x: 100, y: 510, w: 190 }, { x: 380, y: 420, w: 170 }, { x: 640, y: 500, w: 180 },
    { x: 880, y: 410, w: 170 }, { x: 1100, y: 320, w: 150 }, { x: 560, y: 290, w: 150 },
    { x: 230, y: 250, w: 140 },
    { x: 780, y: 230, w: 120, move: { from: 760, to: 960, speed: 90 } },
  ],
  cards: [
    { x: 167, y: 415 }, { x: 437, y: 325 }, { x: 607, y: 195 }, { x: 272, y: 155 },
    { x: 1147, y: 225 }, { x: 932, y: 105 }, { x: 937, y: 315 }, { x: 760, y: 525 },
  ],
  bugs: [
    { x: 900, y: 620, min: 40, max: 1240, speed: 120 },
    { x: 900, y: 410, min: 885, max: 1045, speed: 60 },
  ],
};
const TALL: Level = {
  W: 420, H: 900, ground: 760, start: 210,
  plats: [
    { x: 20, y: 650, w: 150 }, { x: 250, y: 560, w: 150 }, { x: 30, y: 470, w: 140 },
    { x: 250, y: 380, w: 150 }, { x: 20, y: 290, w: 140 }, { x: 240, y: 200, w: 160 },
  ],
  cards: [
    { x: 67, y: 555 }, { x: 297, y: 465 }, { x: 72, y: 375 }, { x: 297, y: 285 },
    { x: 62, y: 195 }, { x: 292, y: 105 }, { x: 270, y: 665 }, { x: 352, y: 665 },
  ],
  bugs: [{ x: 70, y: 760, min: 20, max: 400, speed: 85 }],
};
const CW = 56, CH = 76; // card size (world px)
const BW = 92, BH = 110; // Bip sprite
const HB = { w: 54, h: 96 }; // Bip hitbox
const G = 2600, JUMP = 1060, SPEED = 400, PT = 22; // PT = platform thickness
const BUGW = 44, BUGH = 32;
const BUG_SVG = `<svg viewBox="0 0 44 32" aria-hidden="true"><ellipse cx="22" cy="30" rx="16" ry="2.5" fill="#3A4FB0" opacity=".2"/><path d="M10 25 L5 29 M16 27 L14 31 M28 27 L30 31 M34 25 L39 29 M14 6 L9 1 M30 6 L35 1" stroke="#10204F" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="22" cy="17" rx="16" ry="11" fill="#EE6C63" stroke="#10204F" stroke-width="3"/><path d="M22 7 V28" stroke="#10204F" stroke-width="2"/><circle cx="14" cy="18" r="2.6" fill="#10204F"/><circle cx="30" cy="20" r="2.6" fill="#10204F"/><circle cx="16" cy="10" r="3.4" fill="#fff" stroke="#10204F" stroke-width="1.5"/><circle cx="28" cy="10" r="3.4" fill="#fff" stroke="#10204F" stroke-width="1.5"/><circle cx="17" cy="10.5" r="1.5" fill="#10204F"/><circle cx="29" cy="10.5" r="1.5" fill="#10204F"/></svg>`;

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
  let jumpAt = -1, groundAt = -1, sadUntil = 0, stunUntil = 0, safeUntil = 0, clock = 0;
  let standOn: Plat | null = null;
  let plats: Plat[] = [], platEls: HTMLDivElement[] = [], platDir: number[] = [];
  type Bug = BugDef & { el: HTMLDivElement; dir: number; deadUntil: number };
  let bugs: Bug[] = [];
  let bip: HTMLDivElement, cardEls: HTMLDivElement[] = [];
  const pressJump = () => { jumpAt = clock; };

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
    if (coarse && !portrait) L = { ...L, H: L.H + 120 }; // room for the touch pads under the ground
    stage.innerHTML = '';
    stage.style.width = L.W + 'px';
    stage.style.height = L.H + 'px';
    [[0.08, 0.14, 120], [0.6, 0.08, 160], [0.38, 0.3, 90]].forEach(([cx, cy, w]) => {
      const c = el('div', 'pm-cloud');
      Object.assign(c.style, { left: cx * L.W + 'px', top: cy * L.H + 'px', width: w + 'px', height: w * 0.32 + 'px' });
      stage.append(c);
    });
    plats = L.plats.map((p) => ({ ...p }));
    platDir = plats.map(() => 1);
    platEls = plats.map((p) => {
      const d = el('div', p.move ? 'pm-plat moving' : 'pm-plat') as HTMLDivElement;
      Object.assign(d.style, { left: p.x + 'px', top: p.y + 'px', width: p.w + 'px' });
      stage.append(d);
      return d;
    });
    const g = el('div', 'pm-ground');
    Object.assign(g.style, { top: L.ground + 'px', height: L.H - L.ground + 2000 + 'px' });
    stage.append(g);
    cardEls = L.cards.map((c, i) => {
      const d = el('div', 'pm-card', '<span>?</span>') as HTMLDivElement;
      Object.assign(d.style, { left: c.x + 'px', top: c.y + 'px', '--r': `${[-6, 5, -4, 7, -5, 4, -3, 6][i]}deg`, '--d': `${i * 0.37}s` } as any);
      if (got.has(i)) d.classList.add('got');
      stage.append(d);
      return d;
    });
    bugs = L.bugs.map((b) => {
      const d = el('div', 'pm-bug', BUG_SVG) as HTMLDivElement;
      stage.append(d);
      return { ...b, el: d, dir: b.x < L.start ? -1 : 1, deadUntil: 0 };
    });
    bip = el('div', 'pm-bip') as HTMLDivElement;
    ['idle', 'run', 'jump', 'love', 'cheer', 'sad'].forEach((p) => {
      const s = el('div', `pm-pose pose-${p}`, BIP[p].replaceAll('__U__', uid()));
      bip.append(s);
    });
    stage.append(bip);
    x = L.start; y = L.ground; vx = vy = 0; onGround = true; standOn = null; jumpAt = -1;
    fit();
  }

  function fit() {
    const s = Math.min(innerWidth / L.W, innerHeight / L.H);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }

  function pose(): string {
    if (done) return 'cheer';
    if (clock < sadUntil) return 'sad';
    if (performance.now() < loveUntil) return 'love';
    if (!onGround) return 'jump';
    return Math.abs(vx) > 1 ? 'run' : 'idle';
  }

  function render() {
    bip.style.transform = `translate(${x - BW / 2}px, ${y - BH}px)`;
    bip.dataset.pose = pose();
    bip.dataset.face = face > 0 ? 'r' : 'l';
    bip.classList.toggle('hurt', clock < safeUntil);
    plats.forEach((p, i) => { if (p.move) platEls[i].style.left = p.x + 'px'; });
    bugs.forEach((b) => {
      b.el.style.transform = `translate(${b.x - BUGW / 2}px, ${b.y - BUGH}px) scaleX(${b.dir})`;
      b.el.classList.toggle('dead', clock < b.deadUntil);
    });
    timer.textContent = `⏱ ${fmt(elapsed)}`;
  }

  const overlap = (ax: number, ay: number, aw: number, ah: number, bx: number, by: number, bw: number, bh: number) =>
    ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;

  function step(dt: number) {
    clock += dt;
    // moving platforms (carry Bip along)
    plats.forEach((p, i) => {
      if (!p.move) return;
      const nx = p.x + platDir[i] * p.move.speed * dt;
      const clamped = Math.max(p.move.from, Math.min(p.move.to, nx));
      if (clamped !== nx) platDir[i] *= -1;
      const dx = clamped - p.x;
      p.x = clamped;
      if (standOn === p) x += dx;
    });

    const stunned = clock < stunUntil;
    const dir = stunned ? 0 : (keys.r ? 1 : 0) - (keys.l ? 1 : 0);
    if (!stunned) vx = dir * SPEED;
    if (dir) face = dir;

    // jump with a small input buffer + coyote time, so taps never get lost
    if (onGround) groundAt = clock;
    if (!stunned && jumpAt >= 0 && clock - jumpAt < 0.14 && clock - groundAt < 0.1) {
      vy = -JUMP; onGround = false; groundAt = -1; jumpAt = -1; standOn = null;
      beep([520, 780], 0.06);
    }

    const solids = [...plats.map((p) => ({ x: p.x, y: p.y, w: p.w, h: PT, p })), { x: -500, y: L.ground, w: L.W + 1000, h: 2000, p: null as Plat | null }];
    // horizontal pass
    x += vx * dt;
    x = Math.max(HB.w / 2, Math.min(L.W - HB.w / 2, x));
    for (const s of solids) {
      if (overlap(x - HB.w / 2, y - HB.h, HB.w, HB.h, s.x, s.y, s.w, s.h)) {
        x = x < s.x + s.w / 2 ? s.x - HB.w / 2 : s.x + s.w + HB.w / 2;
      }
    }
    // vertical pass
    vy = Math.min(vy + G * dt, 1600);
    const prevY = y;
    y += vy * dt;
    onGround = false;
    standOn = null;
    for (const s of solids) {
      if (!overlap(x - HB.w / 2, y - HB.h, HB.w, HB.h, s.x, s.y, s.w, s.h)) continue;
      if (prevY - HB.h >= s.y + s.h - 0.5 && vy < 0) { y = s.y + s.h + HB.h; vy = 60; beep([180], 0.05); } // bonk from below
      else { y = s.y; vy = 0; onGround = true; standOn = s.p; } // land (or get lifted out)
    }
    // feet resting exactly on a surface
    if (!onGround) {
      for (const s of solids) {
        if (Math.abs(y - s.y) < 0.5 && x + HB.w / 2 > s.x && x - HB.w / 2 < s.x + s.w && vy >= 0) { onGround = true; standOn = s.p; break; }
      }
    }

    // QA bugs patrol; stomp them, or get bumped back
    bugs.forEach((b) => {
      if (clock < b.deadUntil) return;
      b.x += b.dir * b.speed * dt;
      if (b.x < b.min + BUGW / 2) { b.x = b.min + BUGW / 2; b.dir = 1; }
      if (b.x > b.max - BUGW / 2) { b.x = b.max - BUGW / 2; b.dir = -1; }
      if (!overlap(x - HB.w / 2, y - HB.h, HB.w, HB.h, b.x - BUGW / 2 + 4, b.y - BUGH, BUGW - 8, BUGH)) return;
      if (vy > 0 && y - b.y < -BUGH + 18) {
        b.deadUntil = clock + 4;
        vy = -720; onGround = false;
        beep([880, 440], 0.06);
      } else if (clock > safeUntil) {
        const away = x < b.x ? -1 : 1;
        vx = away * 420; vy = -520; onGround = false;
        stunUntil = clock + 0.45; sadUntil = clock + 0.9; safeUntil = clock + 1.4;
        beep([300, 200], 0.08);
      }
    });

    // card pickup
    const bx = x - HB.w / 2, by = y - HB.h;
    L.cards.forEach((c, i) => {
      if (got.has(i)) return;
      if (overlap(bx, by, HB.w, HB.h, c.x, c.y, CW, CH)) collect(i);
    });
  }

  function loop(now: number) {
    const dt = Math.max(0, Math.min((now - last) / 1000, 1 / 30));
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

  const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

  function showCard(c: PlayCard) {
    const last = got.size === data.cards.length;
    openModal(`
      <div class="pm-flip">${cardFace(c)}<div class="pm-mini">${BIP.love.replaceAll('__U__', uid())}</div></div>
      <div class="pm-info">
        <p class="pm-label">${t.newCard} · ${got.size}/${data.cards.length}</p>
        <h2>${c.title}</h2>
        <p class="pm-text">${c.text}</p>
        <div class="pm-btns">
          <button type="button" class="btn btn-primary" data-detail>${t.details}</button>
          <button type="button" class="btn pm-soft" data-focus data-next>${last ? t.finish : '▶ ' + t.cont}</button>
        </div>
      </div>`, 'card');
    modal.querySelector('[data-detail]')!.addEventListener('click', () => showDetail(c, () => showCard(c), last ? t.finish : '▶ ' + t.cont, () => { closeModal(); if (last) win(); else paused = false; }));
    modal.querySelector('[data-next]')!.addEventListener('click', () => {
      closeModal();
      if (last) win(); else paused = false;
    });
  }

  // Project details shown inside the game, so players never leave the level.
  function showDetail(c: PlayCard, back: () => void, nextLabel: string, next: () => void) {
    const meta = c.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('');
    const bullets = c.bullets.map((b) => `<li>${esc(b)}</li>`).join('');
    const links = c.links.map((l) => `<a class="pm-chip-link" href="${l.href}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('');
    openModal(`
      <div class="pm-d-cover" style="background-image:url('${c.img}')"><span class="tag t-${c.tone}">${c.cat}</span></div>
      <div class="pm-d-body">
        <h2>${c.title}</h2>
        ${meta ? `<dl class="pm-d-meta">${meta}</dl>` : ''}
        <p class="pm-text">${esc(c.overview)}</p>
        ${bullets ? `<ul class="pm-d-list">${bullets}</ul>` : ''}
        ${links ? `<div class="pm-d-links">${links}</div>` : ''}
        <a class="pm-d-full" href="${c.href}" target="_blank" rel="noopener">${t.fullPage} ↗</a>
      </div>
      <div class="pm-d-foot">
        <button type="button" class="btn pm-soft" data-back>← ${t.backTo}</button>
        <button type="button" class="btn btn-primary" data-focus data-next>${nextLabel}</button>
      </div>`, 'detail');
    modal.querySelector('[data-back]')!.addEventListener('click', back);
    modal.querySelector('[data-next]')!.addEventListener('click', next);
  }

  function win() {
    done = true;
    paused = true;
    beep([523, 659, 784, 1047], 0.12);
    renderWin(true);
  }

  function renderWin(first: boolean) {
    const minis = data.cards.map((c, i) => `<button type="button" class="pm-m" data-i="${i}" style="--r:${[-4, 3, -2, 4, -3, 2, -4, 3][i]}deg" title="${esc(c.title)}"><img src="${c.img}" alt="${esc(c.title)}" loading="lazy"></button>`).join('');
    const confetti = reduce || !first ? '' : Array.from({ length: 26 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 7) * 0.12}s;--c:${['#FF9A3C', '#2457F5', '#7B6BFF', '#FFD45C'][i % 4]}"></i>`).join('');
    openModal(`
      <div class="pm-confetti" aria-hidden="true">${confetti}</div>
      <div class="pm-cheer">${BIP.cheer.replaceAll('__U__', uid())}</div>
      <p class="pm-label">Achievement unlocked</p>
      <h2>${t.winTitle}</h2>
      <p class="pm-text">${t.winText.replaceAll('{n}', String(data.cards.length)).replace('{t}', fmt(elapsed))}</p>
      <p class="pm-hint-small">${t.tapCard}</p>
      <div class="pm-minis">${minis}</div>
      <div class="pm-btns center">
        <a class="btn btn-primary" href="${data.cv}" download data-focus>⬇ ${t.cv}</a>
        <button type="button" class="btn pm-soft" data-close>${t.back}</button>
        <button type="button" class="btn pm-soft" data-again>↻ ${t.again}</button>
      </div>`, 'win');
    live.textContent = t.winTitle;
    modal.querySelectorAll<HTMLElement>('.pm-m').forEach((m) => m.addEventListener('click', () => {
      const c = data.cards[Number(m.dataset.i)];
      showDetail(c, () => renderWin(false), '✦ ' + t.collection, () => renderWin(false));
    }));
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
    e.preventDefault();
    if (k === 'j' && down && !e.repeat) pressJump();
    keys[k] = down;
  };
  const kd = onKey(true), ku = onKey(false);
  addEventListener('keydown', kd);
  addEventListener('keyup', ku);

  const hold = (b: HTMLElement, k: keyof typeof keys) => {
    const on = (e: PointerEvent) => { e.preventDefault(); if (k === 'j') pressJump(); keys[k] = true; b.classList.add('down'); b.setPointerCapture?.(e.pointerId); };
    const off = () => { keys[k] = false; b.classList.remove('down'); };
    b.addEventListener('pointerdown', on);
    b.addEventListener('pointerup', off);
    b.addEventListener('pointercancel', off);
    b.addEventListener('lostpointercapture', off);
    b.addEventListener('contextmenu', (e) => e.preventDefault());
  };
  hold(padL, 'l'); hold(padR, 'r'); hold(padJ, 'j');

  soundBtn.addEventListener('click', () => { muted = !muted; setSound(); if (!muted) beep([660]); view.focus(); });
  soundBtn.addEventListener('pointerdown', (e) => e.preventDefault()); // keep keyboard focus on the game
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

  if (location.hash === '#pm-test') (window as any).__pm = { collect: (i: number) => collect(i), state: () => ({ x, y, vx, vy, onGround }), noBugs: () => bugs.forEach((b) => (b.deadUntil = 1e9)), tp: (nx: number, ny: number) => { x = nx; y = ny; vy = 0; }, plat: () => plats.map((p) => p.x) };

  // ---------- go ----------
  view.tabIndex = -1;
  build();
  updateCount();
  render();
  view.focus();
  last = performance.now();
  raf = requestAnimationFrame(loop);
}

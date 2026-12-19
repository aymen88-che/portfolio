// Small, dependency-free interaction layer. Everything degrades to static content.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveal on scroll
const reveals = document.querySelectorAll<HTMLElement>('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -10% 0px' },
  );
  reveals.forEach((el) => io.observe(el));
} else reveals.forEach((el) => el.classList.add('in'));

// Cursor spotlight + gentle tilt on cards
document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${y}px`);
    if (!reduce && card.dataset.tilt !== undefined && e.pointerType === 'mouse') {
      const rx = (y / r.height - 0.5) * -5, ry = (x / r.width - 0.5) * 5;
      card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    }
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
});

// Count-up numbers
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
const cio = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const el = e.target as HTMLElement; cio.unobserve(el);
    const end = Number(el.dataset.count); const suffix = el.dataset.suffix ?? '';
    if (reduce) { el.textContent = end + suffix; continue; }
    const t0 = performance.now(), dur = 1400;
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = v + suffix; if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
}, { threshold: 0.6 });
counters.forEach((c) => cio.observe(c));

// Typewriter that cycles through phrases
const tw = document.querySelector<HTMLElement>('[data-typewriter]');
if (tw) {
  const words: string[] = JSON.parse(tw.dataset.typewriter!);
  if (!reduce) {
    let w = 0, i = words[0].length, del = true;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      tw.textContent = word.slice(0, i);
      let wait = del ? 35 : 70;
      if (!del && i === word.length) { del = true; wait = 1800; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; wait = 300; }
      setTimeout(tick, wait);
    };
    setTimeout(tick, 2600);
  }
}

// Terminal demo: types lines once visible
document.querySelectorAll<HTMLElement>('[data-terminal]').forEach((term) => {
  const lines = Array.from(term.querySelectorAll<HTMLElement>('[data-line]'));
  if (reduce) return;
  lines.forEach((l) => (l.style.visibility = 'hidden'));
  const tio = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return; tio.disconnect();
    lines.forEach((l, k) => setTimeout(() => (l.style.visibility = 'visible'), 350 + k * 260));
  }, { threshold: 0.4 });
  tio.observe(term);
});

// Hero node network on canvas: nodes drift and link to each other and to the cursor
const canvas = document.querySelector<HTMLCanvasElement>('#net');
if (canvas && !reduce) {
  const ctx = canvas.getContext('2d')!;
  let w = 0, h = 0, dpr = 1;
  const mouse = { x: -9999, y: -9999 };
  type N = { x: number; y: number; vx: number; vy: number };
  let nodes: N[] = [];
  const resize = () => {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(70, (w * h) / 18000));
    nodes = Array.from({ length: count }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3 }));
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  canvas.parentElement!.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  canvas.parentElement!.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
  let visible = true;
  new IntersectionObserver((e) => (visible = e[0].isIntersecting)).observe(canvas);
  const draw = () => {
    requestAnimationFrame(draw);
    if (!visible || document.hidden) return;
    const dark = document.documentElement.classList.contains('dark');
    const base = dark ? '255,255,255' : '13,13,20';
    ctx.clearRect(0, 0, w, h);
    for (const n of nodes) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;
    }
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) { ctx.strokeStyle = `rgba(${base},${(1 - d / 130) * 0.16})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 180) {
        const g = ctx.createLinearGradient(a.x, a.y, mouse.x, mouse.y);
        g.addColorStop(0, `rgba(255,46,147,${(1 - dm / 180) * 0.7})`); g.addColorStop(1, `rgba(46,197,255,${(1 - dm / 180) * 0.7})`);
        ctx.strokeStyle = g; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
      ctx.fillStyle = dm < 180 ? 'rgba(255,46,147,0.9)' : `rgba(${base},0.35)`;
      ctx.beginPath(); ctx.arc(a.x, a.y, dm < 180 ? 2.2 : 1.5, 0, Math.PI * 2); ctx.fill();
    }
  };
  draw();
}

// Generic "play when visible" hook for CSS animations
const plays = document.querySelectorAll<HTMLElement>('[data-play]');
const pio = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('playing'); pio.unobserve(e.target); }
}, { threshold: 0.35 });
plays.forEach((p) => pio.observe(p));

// Code blocks that scroll sideways must be reachable with the keyboard.
document.querySelectorAll<HTMLElement>('.prose-x pre').forEach((pre) => {
  if (!pre.closest('[aria-hidden="true"]')) pre.tabIndex = 0;
});

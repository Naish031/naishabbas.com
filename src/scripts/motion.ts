// Site motion. Everything here is decoration: the page reads the same without it,
// and people who ask for reduced motion get the finished state straight away.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 1. Reveal on scroll, with a stagger for lists marked [data-stagger].
document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((list) => {
  Array.from(list.children).forEach((child, i) => (child as HTMLElement).style.setProperty('--i', String(i % 6)));
});
const reveal = document.querySelectorAll<HTMLElement>('[data-reveal]');
const onReveal = new Set<(el: HTMLElement) => void>();
if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      el.classList.add('is-in');
      onReveal.forEach((fn) => fn(el));
      io.unobserve(el);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  reveal.forEach((el) => io.observe(el));
} else {
  reveal.forEach((el) => el.classList.add('is-in'));
}

// 2. Headline: words rise out of a mask, one after another.
document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
  if (reduce) return;
  let i = 0;
  const walk = (node: Node) => {
    for (const child of Array.from(node.childNodes)) {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.textContent ?? '').split(/(\s+)/);
        const frag = document.createDocumentFragment();
        for (const part of parts) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { frag.append(part); continue; }
          const outer = document.createElement('span');
          outer.className = 'w';
          const inner = document.createElement('span');
          inner.textContent = part;
          inner.style.setProperty('--i', String(i++));
          outer.append(inner);
          frag.append(outer);
        }
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        walk(child);
      }
    }
  };
  walk(el);
  requestAnimationFrame(() => el.classList.add('is-split'));
});

// 3. Numbers count up when they come into view: <strong data-count="800" data-suffix="+">800+</strong>
const countUp = (el: HTMLElement) => {
  const end = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  if (!end || reduce) return;
  const t0 = performance.now();
  const dur = 1100;
  const tick = (t: number) => {
    const p = Math.min(1, (t - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(end * eased) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
onReveal.add((el) => el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp));

// 4. Live clock in Islamabad: <span data-clock>…</span>
const clocks = document.querySelectorAll<HTMLElement>('[data-clock]');
if (clocks.length) {
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', hour12: false });
  const hourFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: 'numeric', hour12: false });
  const update = () => {
    const now = new Date();
    const h = Number(hourFmt.format(now));
    const part = h < 5 ? 'Late night' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : h < 22 ? 'Good evening' : 'Late night';
    clocks.forEach((c) => (c.textContent = `${part} in Islamabad · ${fmt.format(now)} PKT`));
  };
  update();
  setInterval(update, 30_000);
}

// 5. Rotating phrase with a typing caret: <span data-rotate='["a","b"]'>a</span>
document.querySelectorAll<HTMLElement>('[data-rotate]').forEach((el) => {
  if (reduce) return;
  const words: string[] = JSON.parse(el.dataset.rotate ?? '[]');
  if (words.length < 2) return;
  const text = el.querySelector<HTMLElement>('.rot__text') ?? el;
  let w = 0;
  let paused = false;
  document.addEventListener('visibilitychange', () => (paused = document.hidden));
  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
  (async () => {
    await sleep(2600);
    for (;;) {
      if (paused) { await sleep(500); continue; }
      const current = words[w];
      for (let i = current.length; i >= 0; i--) { text.textContent = current.slice(0, i); await sleep(28); }
      w = (w + 1) % words.length;
      const next = words[w];
      await sleep(180);
      for (let i = 1; i <= next.length; i++) { text.textContent = next.slice(0, i); await sleep(55); }
      await sleep(2400);
    }
  })();
});

// 6. Flip card: a button with [data-flip] turns the closest [data-flip-card] over.
document.querySelectorAll<HTMLButtonElement>('[data-flip]').forEach((btn) => {
  const card = btn.closest<HTMLElement>('[data-flip-card]');
  if (!card) return;
  const front = card.querySelector<HTMLElement>('[data-face="front"]');
  const back = card.querySelector<HTMLElement>('[data-face="back"]');
  const set = (flipped: boolean) => {
    card.classList.toggle('is-flipped', flipped);
    card.querySelectorAll<HTMLButtonElement>('[data-flip]').forEach((b) => b.setAttribute('aria-pressed', String(flipped)));
    if (front) front.inert = flipped;
    if (back) back.inert = !flipped;
  };
  if (back) back.inert = true;
  btn.addEventListener('click', () => {
    const flipped = !card.classList.contains('is-flipped');
    set(flipped);
    (flipped ? back : front)?.querySelector<HTMLButtonElement>('[data-flip]')?.focus({ preventScroll: true });
  });
});

// 7. Header: compacts once you scroll, and shows reading progress on long pages.
const header = document.querySelector<HTMLElement>('.site-header');
const bar = document.querySelector<HTMLElement>('.site-header [data-progress]');
const longPage = document.body.dataset.reading === 'on';
let ticking = false;
const onScroll = () => {
  ticking = false;
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 12);
  if (bar && longPage) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  }
};
window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* POINT · FACE — Christmas 2026 (Dec 15–26, Bali time). Everything switches itself off after Dec 26. */
(() => {
  const END = Date.UTC(2026, 11, 26, 16, 0, 0); // Dec 27, 00:00 in Bali (UTC+8)
  const root = document.documentElement;
  const now = Date.now();
  if (now >= END) { root.classList.add('xmas-over'); return; }

  /* ---------- Countdown on /christmas/ ---------- */
  const counters = document.querySelectorAll('[data-xmas-count]');
  if (counters.length) {
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      let s = Math.max(0, Math.floor((END - Date.now()) / 1000));
      const d = Math.floor(s / 86400); s -= d * 86400;
      const h = Math.floor(s / 3600); s -= h * 3600;
      const m = Math.floor(s / 60);
      counters.forEach((el) => {
        el.querySelector('[data-d]').textContent = pad(d);
        el.querySelector('[data-h]').textContent = pad(h);
        el.querySelector('[data-m]').textContent = pad(m);
      });
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- Pop-up on every other page (once a day at most) ---------- */
  if (location.pathname.indexOf('/christmas') === 0) return;
  const KEY = 'pf-xmas-pop';
  let last = 0;
  try { last = Number(localStorage.getItem(KEY)) || 0; } catch (e) { /* storage blocked */ }
  if (now - last < 24 * 3600 * 1000) return;

  const html = `
  <div class="xmas-pop" data-xmas-pop hidden role="dialog" aria-modal="true" aria-labelledby="xmas-pop-title">
    <div class="xmas-pop__card">
      <button class="xmas-pop__close" type="button" data-xmas-close aria-label="Close">×</button>
      <div class="xmas-pop__media">
        <img src="/assets/img/christmas/xmas-gold-baubles-sm.webp" srcset="/assets/img/christmas/xmas-gold-baubles-sm.webp 800w, /assets/img/christmas/xmas-gold-baubles.webp 1600w" sizes="(max-width: 760px) 100vw, 430px" width="800" height="450" alt="Glowing skin with gold Christmas baubles — POINT · FACE Christmas offers">
        <span class="xmas-pop__badge">Until Dec 26</span>
      </div>
      <div class="xmas-pop__body">
        <p class="eyebrow">🎁 Christmas at POINT · FACE</p>
        <p class="xmas-pop__title" id="xmas-pop-title">Your Christmas glow, wrapped.</p>
        <ul class="xmas-pop__list">
          <li><span>💧</span><span><strong>30% off</strong> every Hydrafacial, face &amp; body</span></li>
          <li><span>🎅</span><span>4 Christmas packages, <strong>up to 40% off</strong></span></li>
          <li><span>🎁</span><span>Gift cards with <strong>up to 35% bonus</strong></span></li>
        </ul>
        <p class="xmas-pop__end">Ends December 26</p>
        <div class="xmas-pop__ctas">
          <a class="btn btn--solid" href="/christmas/" data-xmas-go>See the offers</a>
          <button class="btn btn--ghost" type="button" data-xmas-close>Maybe later</button>
        </div>
      </div>
    </div>
  </div>`;

  const open = () => {
    if (document.body.classList.contains('menu-open')) { setTimeout(open, 4000); return; }
    const ig = document.querySelector('[data-ig-pop]');
    if (ig) ig.remove();
    document.body.insertAdjacentHTML('beforeend', html);
    const pop = document.querySelector('[data-xmas-pop]');
    const prevFocus = document.activeElement;
    const close = () => {
      try { localStorage.setItem(KEY, String(Date.now())); } catch (e) { /* storage blocked */ }
      pop.classList.remove('is-open');
      document.removeEventListener('keydown', onKey);
      setTimeout(() => pop.remove(), 450);
      if (prevFocus && prevFocus.focus) prevFocus.focus();
    };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    pop.querySelectorAll('[data-xmas-close]').forEach((b) => b.addEventListener('click', close));
    pop.querySelector('[data-xmas-go]').addEventListener('click', () => { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) { /* storage blocked */ } });
    pop.addEventListener('click', (e) => { if (e.target === pop) close(); });
    document.addEventListener('keydown', onKey);
    pop.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => pop.classList.add('is-open')));
    pop.querySelector('.xmas-pop__close').focus({ preventScroll: true });
  };
  setTimeout(open, 2500);
})();

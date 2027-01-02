'use strict';

/*
 * Craft: the two motions that CSS cannot do on its own.
 *
 *   1. the nav indicator travels to the active tab instead of jumping, so the
 *      eye follows the change rather than hunting for it;
 *   2. dashboard numbers count up once when they first appear, and bars grow
 *      from zero, so a screen has a moment of arriving rather than a hard cut.
 *
 * The rules it keeps: nothing here delays a click, nothing animates twice, and
 * both are off under prefers-reduced-motion or the in-app reduced-motion setting.
 */
(() => {
  const reduced = () =>
    document.documentElement.dataset.motion === 'reduced' ||
    (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------------------------------------------------------- nav indicator */
  const nav = document.querySelector('.nav');
  let indicator = null;

  function ensureIndicator() {
    if (!nav || indicator) return indicator;
    indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    nav.prepend(indicator);
    return indicator;
  }

  function moveIndicator(animate = true) {
    const active = nav && nav.querySelector('.nav-item.active');
    const bar = ensureIndicator();
    if (!active || !bar) return;
    const left = active.offsetLeft;
    const width = active.offsetWidth;
    if (!animate || reduced()) bar.style.transition = 'none';
    else bar.style.transition = '';
    bar.style.width = `${width}px`;
    bar.style.transform = `translate(${left}px, -50%)`;
    bar.classList.add('on');
    if (!animate || reduced()) {
      // put the transition back for the next move, after this frame lands
      requestAnimationFrame(() => { bar.style.transition = ''; });
    }
  }

  function watchTabs() {
    if (!nav) return;
    moveIndicator(false);
    const observer = new MutationObserver(() => moveIndicator(true));
    nav.querySelectorAll('.nav-item').forEach((item) => {
      observer.observe(item, { attributes: true, attributeFilter: ['class'] });
    });
    window.addEventListener('resize', () => moveIndicator(false));
    // the bundled faces land after first paint and change every tab's width
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveIndicator(false));
    if (window.ResizeObserver) new ResizeObserver(() => moveIndicator(false)).observe(nav);
  }

  /* ------------------------------------------------------------ count up */
  // What each number last animated to, and which view it belonged to. A number
  // counts when its value changes, and again when you arrive back on its screen.
  const counted = new Map();
  let lastViewKey = null;

  function countUp(el) {
    // Never read the screen while an animation is writing to it: that is how a
    // counting number ends up frozen on a frame of its own animation.
    if (el.dataset.counting === '1') return;
    const shown = (el.textContent || '').trim();
    if (!el.dataset.trueText || (shown !== el.dataset.trueText && shown !== el.dataset.lastFrame)) {
      el.dataset.trueText = shown;
    }
    const raw = el.dataset.trueText || '';
    const target = Number(raw.replace(/[^0-9.-]/g, ''));
    if (!Number.isFinite(target) || target === 0) return;
    if (counted.get(el) === raw) return;
    counted.set(el, raw);
    if (reduced()) return;
    const start = performance.now();
    const duration = 520;
    const prefix = raw.includes('$') ? '$' : '';
    const suffix = raw.replace(/^[^0-9-]*[-0-9.,]*/, '');
    const decimals = /\.\d\d/.test(raw) ? 2 : 0;
    el.dataset.counting = '1';
    el.classList.add('counting');
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.abs(target) * eased;
      const frame = `${target < 0 ? '-' : ''}${prefix}${value.toFixed(decimals)}${suffix}`;
      el.dataset.lastFrame = frame;
      el.textContent = frame;
      if (t < 1) requestAnimationFrame(tick);
      else {
        el.textContent = raw;
        el.dataset.counting = '0';
        el.classList.remove('counting');
      }
    };
    requestAnimationFrame(tick);
  }

  function animateNumbers(scope) {
    const nodes = (scope || document).querySelectorAll(
      '#target-big, #hero-position-value, #rank-positive, #rank-negative, #rank-total, .xp-value'
    );
    nodes.forEach((node) => {
      if (!node.offsetParent) return;
      countUp(node);
    });
  }

  function growBars(scope) {
    if (reduced()) return;
    (scope || document).querySelectorAll('.xp-fill, .target-fill, .window-fill, .break-bar-fill').forEach((bar) => {
      if (bar.dataset.grown === '1') return;
      const target = bar.style.width || getComputedStyle(bar).width;
      bar.dataset.grown = '1';
      bar.classList.add('bar-anim');
      const before = bar.style.width;
      bar.style.width = '0%';
      requestAnimationFrame(() => {
        requestAnimationFrame(() => { bar.style.width = before || target; });
      });
    });
  }

  /* The renderer replaces whole panels on every refresh, so the work is hung off
     the same event the app already fires when a screen has been drawn. */
  function afterRender() {
    moveIndicator(true);
    const view = document.querySelector('.view:not(.hidden)');
    const key = view ? view.id : null;
    if (key !== lastViewKey) {
      // Arriving on a screen: its numbers count up from zero and its bars grow.
      lastViewKey = key;
      counted.clear();
      if (view) view.querySelectorAll('.xp-fill, .target-fill, .window-fill, .break-bar-fill').forEach((bar) => {
        delete bar.dataset.grown;
      });
    }
    animateNumbers(view);
    growBars(view);
  }

  function start() {
    watchTabs();
    afterRender();
    document.addEventListener('ui:rendered', afterRender);
    document.addEventListener('task-support:rendered', afterRender);
    // A tab click repaints the view synchronously; catch the next frame.
    document.addEventListener('click', (event) => {
      if (event.target.closest('.nav-item')) requestAnimationFrame(afterRender);
    }, true);
  }

  window.craftPulse = afterRender;

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

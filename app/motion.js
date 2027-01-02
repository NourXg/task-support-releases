'use strict';

/*
 * One small motion module, no dependencies. CSS holds the tokens and the
 * reduced-motion rules; this holds the timing decisions, so no animation is
 * defined twice.
 *
 * The rules it exists to keep:
 *   - nothing animates on a refresh except what changed;
 *   - one event, one motion, one sound;
 *   - 420ms is the ceiling, except the target-cleared moment and one shimmer;
 *   - restoring is not an event, so a restore never replays anything;
 *   - bad news may take the screen, good news never does.
 */
const motion = (() => {
  const SPEED = 1;
  const lastValues = new WeakMap();
  const cooldowns = new Map();
  let lastCueAt = 0;

  const root = () => getComputedStyle(document.documentElement);

  function token(name, fallback) {
    const value = root().getPropertyValue(`--${name}`).trim();
    return value || fallback;
  }

  function dur(name, fallback = 220) {
    const raw = token(name, '');
    const ms = raw.endsWith('ms') ? parseFloat(raw) : parseFloat(raw) * 1000;
    return Number.isFinite(ms) ? ms * SPEED : fallback;
  }

  function ease(name, fallback = 'cubic-bezier(.22,.61,.36,1)') {
    return token(name, fallback);
  }

  function reduced() {
    if (document.documentElement.dataset.motion === 'reduced') return true;
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function animate(node, frames, options = {}) {
    if (!node || typeof node.animate !== 'function') return null;
    if (reduced() && options.essential !== true) {
      const last = Array.isArray(frames) ? frames[frames.length - 1] : frames;
      if (last && last.opacity !== undefined) node.style.opacity = String(last.opacity);
      return null;
    }
    const animation = node.animate(frames, {
      duration: options.duration == null ? 220 : options.duration,
      easing: options.easing || ease('ease-enter'),
      delay: options.delay || 0,
      fill: options.fill || 'both'
    });
    if (options.clearOnFinish !== false) {
      animation.addEventListener('finish', () => {
        try {
          animation.cancel();
        } catch {
          /* already gone */
        }
      });
    }
    return animation;
  }

  /** Counts text from the last painted value. Instant on the first paint and after a restore. */
  function count(node, value, format = (n) => String(n), { duration } = {}) {
    if (!node) return;
    const to = Number(value);
    const previous = lastValues.get(node);
    lastValues.set(node, to);
    if (!Number.isFinite(to)) {
      node.textContent = '—';
      return;
    }
    if (previous === undefined || previous === to || reduced()) {
      node.textContent = format(to);
      return;
    }
    const delta = Math.abs(to - previous);
    const span = delta >= Math.abs(previous) * 0.25 ? 320 : 220;
    const started = performance.now();
    const total = duration == null ? dur('dur-3', span) : duration;
    const step = (now) => {
      const t = Math.min(1, (now - started) / total);
      const eased = 1 - Math.pow(1 - t, 3);
      node.textContent = format(previous + (to - previous) * eased);
      if (t < 1) requestAnimationFrame(step);
      else node.textContent = format(to);
    };
    requestAnimationFrame(step);
  }

  /** Seed the last-value map after a restore so nothing counts from zero. */
  function prime(map = {}) {
    Object.entries(map).forEach(([key, value]) => {
      const node = document.querySelector(`[data-motion-key="${key}"]`);
      if (node) lastValues.set(node, Number(value));
    });
  }

  /** Measure, mutate, invert, play. Instant when reduced, or above 20 children. */
  function flip(container, mutate) {
    if (!container) {
      mutate();
      return;
    }
    const children = [...container.children];
    if (reduced() || children.length > 20) {
      mutate();
      return;
    }
    const before = new Map(children.map((node) => [node, node.getBoundingClientRect()]));
    mutate();
    [...container.children].forEach((node) => {
      const first = before.get(node);
      if (!first) return;
      const last = node.getBoundingClientRect();
      const dy = first.top - last.top;
      if (!dy) return;
      animate(node, [{ transform: `translateY(${dy}px)` }, { transform: 'none' }], {
        duration: dur('dur-4', 320),
        easing: ease('ease-move')
      });
    });
  }

  /** The entrance runs once per view per session; a second visit gets a plain fade. */
  // The entrance belongs to the tab being opened, not to the session: every time a
  // tab is chosen the cards and rows arrive again. A data refresh never comes
  // through here, so a value that changes while he is standing on the tab stays
  // still. Reduced motion shows the finished state with no movement at all.
  function enterOnce(viewEl, key) {
    if (!viewEl) return;
    viewEl.classList.remove('is-entering');
    if (reduced()) return;
    void viewEl.offsetWidth;
    viewEl.classList.add('is-entering');
    // The entrance has one clock, not the first animation that happens to end:
    // a card finishing at 220ms must not cut the ring's 760ms draw short.
    setTimeout(() => viewEl.classList.remove('is-entering'), 1300);
  }

  /**
   * The one flash a changed value gets: a single CSS animation whose colour comes
   * from --flash-wash and --flash-edge, so the four themes differ in values only.
   * `tone` is kept for call sites; the theme decides the paint.
   */
  function flash(node) {
    if (!node || reduced()) return;
    node.classList.remove('flash-on');
    void node.offsetWidth;
    node.classList.add('flash-on');
    node.addEventListener('animationend', () => node.classList.remove('flash-on'), { once: true });
  }

  /** At most one cue every two seconds; extra events are shown but silent. */
  function cue(play) {
    const now = performance.now();
    if (now - lastCueAt < 2000) return false;
    lastCueAt = now;
    if (typeof play === 'function') play();
    return true;
  }

  function cooldown(key, ms) {
    const now = performance.now();
    const until = cooldowns.get(key) || 0;
    if (now < until) return false;
    cooldowns.set(key, now + ms);
    return true;
  }

  return { dur, ease, reduced, animate, count, prime, flip, enterOnce, flash, cue, cooldown };
})();

window.motion = motion;

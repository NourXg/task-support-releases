'use strict';

const api = window.taskSupport;
const el = (id) => document.getElementById(id);

const ui = {
  brandLogo: el('brand-logo'),
  brandWordmark: el('brand-wordmark'),
  tabs: {
    dashboard: el('tab-dashboard'),
    offers: el('tab-offers'),
    log: el('tab-log'),
    breaks: el('tab-breaks'),
    floor: el('tab-floor'),
    ledger: el('tab-ledger'),
    achievements: el('tab-achievements'),
    settings: el('tab-settings')
  },
  views: {
    dashboard: el('view-dashboard'),
    offers: el('view-offers'),
    log: el('view-log'),
    breaks: el('view-breaks'),
    floor: el('view-floor'),
    ledger: el('view-ledger'),
    achievements: el('view-achievements'),
    settings: el('view-settings')
  },
  refreshBtn: el('refresh-btn'),
  soundToggle: el('sound-toggle'),
  updateBadge: el('update-badge'),

  greetName: el('greet-name'),
  greetNumber: el('greet-number'),
  identityConfirm: el('identity-confirm'),
  identityConfirmText: el('identity-confirm-text'),
  identityYes: el('identity-yes'),
  identityNo: el('identity-no'),
  identityWarning: el('identity-warning'),
  identityWarningDetail: el('identity-warning-detail'),
  identityGate: el('identity-gate'),
  gateNumber: el('gate-number'),
  gateLookup: el('gate-lookup'),
  gateResult: el('gate-result'),
  gateName: el('gate-name'),
  gateYes: el('gate-yes'),
  gateNo: el('gate-no'),
  gateError: el('gate-error'),
  floatToggle: el('float-toggle'),
  gateCampaign: el('gate-campaign'),
  gateCampaignOptions: el('gate-campaign-options'),
  achievementsGrid: el('achievements-grid'),
  achievementsMeta: el('achievements-meta'),
  achievementsDot: el('achievements-dot'),
  leadersPanel: el('leaders-panel'),
  leadersList: el('leaders-list'),
  leadersOwn: el('leaders-own'),
  leadersToggle: el('leaders-toggle'),
  ledgerBody: el('ledger-body'),
  ledgerCycle: el('ledger-cycle'),
  switchUser: el('set-switch-user'),
  shiftPhase: el('shift-phase'),
  shiftElapsed: el('shift-elapsed'),
  windowFill: el('window-fill'),
  windowLeft: el('window-left'),
  windowLogin: el('window-login'),
  badgeChip: el('badge-chip'),
  streakChip: el('streak-chip'),
  percentileChip: el('percentile-chip'),
  nextBreak: el('next-break'),

  priorityCard: el('priority-card'),
  priorityList: el('priority-list'),
  priorityMeta: el('priority-meta'),
  riskChip: el('risk-chip'),

  ownId: el('own-id'),
  ownCopy: el('own-copy'),
  ownName: el('own-name'),
  ownMeta: el('own-meta'),
  ownTargetFill: el('own-target-fill'),
  ownTargetText: el('own-target-text'),
  ownGap: el('own-gap'),
  ownGapLabel: el('own-gap-label'),
  ownTargetState: el('own-target-state'),

  supporterId: el('supporter-id'),
  supporterCopy: el('supporter-copy'),
  supporterName: el('supporter-name'),
  supporterMeta: el('supporter-meta'),
  unlockBtn: el('unlock-btn'),
  lockState: el('lock-state'),
  supporterMessage: el('supporter-message'),

  clientName: el('client-name'),
  offersSubmit: el('offers-submit'),
  offersSupporter: el('offers-supporter'),
  offersLock: el('offers-lock'),
  offersLockBtn: el('offers-lock-btn'),
  offersLockedBanner: el('offers-locked-banner'),
  offersLockTitle: el('offers-lock-title'),
  offersLockMessage: el('offers-lock-message'),
  offersGrid: el('offers-grid'),
  offersMeta: el('offers-meta'),
  xpTitle: el('xp-title'),
  xpValue: el('xp-value'),
  xpFill: el('xp-fill'),
  xpCount: el('xp-count'),
  xpNote: el('xp-note'),
  finishExport: el('finish-export'),

  logName: el('log-name'),
  logPhone: el('log-phone'),
  logCustom: el('log-custom'),
  logNotes: el('log-notes'),
  logOffers: el('log-offers'),
  logAdd: el('log-add'),
  logRows: el('log-rows'),
  exportWorkbook: el('export-workbook'),
  exportReport: el('export-report'),
  unlockLog: el('unlock-log'),
  rankChip: el('rank-chip'),
  gateContinue: el('gate-continue'),
  logMeta: el('log-meta'),
  entryTotals: el('entry-totals'),
  targetBig: el('target-big'),
  targetSub: el('target-sub'),
  supporterTarget: el('supporter-target'),

  breaksList: el('breaks-list'),
  breaksMeta: el('breaks-meta'),
  runningBig: el('running-big'),
  runningMeta: el('running-meta'),
  runningNote: el('running-note'),
  breakBarFill: el('break-bar-fill'),
  breakLog: el('break-log'),
  overrunMeta: el('overrun-meta'),

  topProfit: el('top-profit'),
  closest: el('closest-list'),
  rows: el('agent-rows'),
  tableMeta: el('table-meta'),
  status: el('status-line'),
  footerUpdate: el('footer-update'),
  demoState: el('demo-state')
};

let state = null;
let renderedOnce = false;
let currentView = 'dashboard';

/* offers session: one client at a time, ticks kept until cleared */
let clientName = '';
let ticks = {}; // offerId -> 'done' | 'already'
let gridSignature = '';

/* ---------------------------------------------------------------- formatting */

function money(value) {
  if (value == null || value === '' || Number.isNaN(Number(value))) return '—';
  const n = Number(value);
  return `${n < 0 ? '-' : ''}$${Math.abs(n).toFixed(2)}`;
}

function moneyShort(value) {
  const n = Number(value);
  if (value == null || value === '' || !Number.isFinite(n)) return '—';
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}

function clockTime(iso) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '—';
  }
}

function duration(minutes) {
  const total = Math.max(0, Math.round(Number(minutes) || 0));
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h === 0 ? `${m}m` : `${h}h ${String(m).padStart(2, '0')}m`;
}

function formatMinutes(minutes) {
  if (minutes == null || !Number.isFinite(Number(minutes))) return '—';
  return duration(minutes);
}

function round2(value) {
  return Math.round((Number(value) || 0) * 100) / 100;
}

function bucketOf(offer) {
  if (!offer) return 'later';
  if (Number(offer.sameDay) > 0) return 'sameDay';
  if (/next/i.test(String(offer.otherTimeLabel || ''))) return 'nextDay';
  return 'later';
}

function offerValue(offer) {
  const bucket = bucketOf(offer);
  return Number(bucket === 'sameDay' ? offer.sameDay : offer.otherTime) || 0;
}

/* ---------------------------------------------------------------- sound */

/*
 * The four sounds are bundled files (assets/sounds), not synthesised tones: they
 * are quieter and softer than anything an oscillator produces. Volume is kept
 * low on purpose. The mute button in the top bar persists in settings.
 */
// Set A (soft wood marimba, VCSL CC0). The files are tuned to each other and are
// deliberately quiet, so nothing here re-pitches or boosts them: the per-cue
// number is the mix balance only, and the Settings volume is the only gain.
const SOUND_FILES = {
  unlock: ['unlock.wav', 1],
  breakSoon: ['break-soon.wav', 1],
  target: ['target.wav', 1],
  error: ['error.wav', 1],
  bell: ['bell.wav', 1],
  rankUp1: ['rank-up-1.wav', 1],
  rankUp2: ['rank-up-2.wav', 1],
  rankUp3: ['rank-up-3.wav', 1],
  rankUp4: ['rank-up-4.wav', 1],
  rankDown: ['rank-down.wav', 1],
  rankEnter: ['rank-enter.wav', 1],
  rescue: ['rescue.wav', 1],
  settle: ['rank-down.wav', 0.7]
};

function soundMuted() {
  return !state || !state.settings || state.settings.soundEnabled === false;
}

/** Plays a cue even when sounds are switched off, so the device can be tested. */
function playSoundForced(name) {
  const entry = SOUND_FILES[name];
  if (!entry) return false;
  try {
    const audio = new Audio(`assets/sounds/${entry[0]}`);
    // The Settings volume is the only gain: the files' own level is left alone.
    audio.volume = Math.min(1, Math.max(0, entry[1] * state_volume()));
    const started = audio.play();
    if (started && started.catch) started.catch(() => {});
    return true;
  } catch {
    return false;
  }
}

function playSound(name) {
  if (soundMuted()) return;
  const entry = SOUND_FILES[name];
  if (!entry) return;
  try {
    const audio = new Audio(`assets/sounds/${entry[0]}`);
    audio.volume = Math.min(1, Math.max(0, entry[1] * state_volume()));
    const started = audio.play();
    if (started && started.catch) started.catch(() => {});
  } catch {
    /* audio is best-effort */
  }
}

const sounds = {
  tap: () => playSound('unlock'),
  done: () => playSound('target'),
  target: () => playSound('target'),
  unlock: () => playSound('unlock'),
  breakDue: () => playSound('breakSoon'),
  breakSoon: () => playSound('breakSoon'),
  near: () => playSound('breakSoon'),
  error: () => playSound('error')
};

/* ---------------------------------------------------------------- updates */

/*
 * Auto-update is quiet: the badge reports what is happening and nothing else.
 * It only becomes a button when an update has downloaded and is waiting for a
 * restart, and even then it waits for the user's click.
 */
function applyTheme(theme) {
  const next = theme || 'black';
  document.body.dataset.theme = next;
  // The logo has a light and a dark variant; use the right one instead of recolouring.
  if (ui.brandLogo) {
    const file = next === 'white' ? 'assets/logo-report.png' : 'assets/logo.png';
    if (!ui.brandLogo.src.endsWith(file)) ui.brandLogo.src = file;
  }
}

/*
 * Staleness is a state of the whole screen, not a footnote: the banner, the
 * greyed values and the suppressed celebration states all come from here.
 */
function renderStale() {
  const fresh = state && state.sheetFreshness;
  const stale = Boolean(fresh && fresh.stale);
  document.body.classList.toggle('stale', stale);
  const banner = document.getElementById('stale-banner');
  if (!banner) return;
  if (!stale) {
    banner.classList.add('hidden');
    document.querySelectorAll('[style*="--muted"]').forEach((node) => {
      node.style.color = '';
      node.style.background = '';
    });
    return;
  }
  banner.classList.remove('hidden');

  const ageNote = document.getElementById('stale-age');
  if (ageNote) {
    const minutes = Number(fresh.minutesSince) || 0;
    ageNote.textContent = `updated ${duration(minutes)} ago`;
    ageNote.classList.toggle('amber', minutes >= 1.5);
  }

  const title = document.getElementById('stale-title');
  const detail = document.getElementById('stale-detail');
  if (title) title.textContent = 'These numbers are not live';
  if (detail) {
    detail.textContent = `The sheet's own stamp is ${duration(fresh.minutesSince)} old (${fresh.label}). Treat every figure below as history, not as this shift.`;
  }
}

/* First run, and any time the identity is cleared: nothing else is usable until a
   number is entered, the sheet returns a name for it, and the person confirms it. */
function renderGate() {
  const gate = ui.identityGate;
  if (!gate) return;
  const open = !identityConfirmed();
  gate.classList.toggle('hidden', !open);
  document.body.classList.toggle('gated', open);
  if (!open) return;

  const id = String(state.settings.ownAgentId || '');
  const own = state.own;
  const typed = document.activeElement === ui.gateNumber;
  if (!typed) ui.gateNumber.value = id;

  const found = Boolean(own && own.id === id);
  ui.gateResult.classList.toggle('hidden', !found);
  if (found) ui.gateName.textContent = `The sheet says ${id} is ${own.name}. Is this you?`;

  // The sheet must never be a gate. While it is loading, say so; if it failed, say
  // that too, but the Continue button is always there and always works.
  const loading = Boolean(state.loading);
  const failed = Boolean(state.error) && !loading;
  const sheetDown = Boolean(id) && !found && !loading && (failed || (!(state.agents || []).length && Boolean(state.error)));

  ui.gateError.classList.toggle('hidden', !sheetDown && !loading);
  if (loading) ui.gateError.textContent = 'Checking the sheet…';
  else if (sheetDown) ui.gateError.textContent = `The sheet is unavailable right now (${state.error}). You can continue and your name will confirm as soon as it answers.`;

  const missing = Boolean(id) && !found && !loading && !sheetDown && !state.error;
  if (missing) {
    ui.gateError.classList.remove('hidden');
    ui.gateError.textContent = `${id} is not on tonight's sheet. Check the number and try again.`;
  }
}

function renderSettings() {
  const s = (state && state.settings) || {};
  const set = (id, value) => {
    const node = document.getElementById(id);
    if (node && value !== undefined && value !== null) node.value = value;
  };
  set('set-theme', s.theme || 'black');
  set('set-sound', s.soundEnabled === false ? 'off' : 'on');
  set('set-volume', Math.round((typeof s.soundVolume === 'number' ? s.soundVolume : 0.5) * 100));
  set('set-notifications', s.notificationsEnabled === false ? 'off' : 'on');
  set('set-own', s.ownAgentId || '');
  set('set-supporter', s.supportedAgentId || '');
  set('set-shift', s.shiftStart || '16:00');
  set('set-export', s.exportDir || '');
  const version = document.getElementById('set-version');
  if (version) version.textContent = `v${(state && state.version) || '—'}`;
  const updateMeta = document.getElementById('set-update-meta');
  if (updateMeta) {
    const u = (state && state.update) || {};
    const when = u.lastCheckAt ? clockTime(u.lastCheckAt) : 'not yet';
    const result = u.status === 'error' ? `error: ${u.message}` : u.status || 'idle';
    updateMeta.textContent = `Feed ${u.feed || 'not configured'} · last check ${when} — ${result}`;
  }
}

function wireSettings() {
  const bind = (id, patch) => {
    const node = document.getElementById(id);
    if (!node) return;
    node.addEventListener('change', async () => {
      const outcome = await saveSettings(patch(node.value));
      if (outcome) render(outcome);
    });
  };
  bind('set-theme', (v) => ({ theme: v }));
  bind('set-motion', (v) => ({ motion: v === 'reduced' ? 'reduced' : 'full' }));
  const overlaySelect = document.getElementById('set-overlay');
  if (overlaySelect) {
    overlaySelect.addEventListener('change', async () => {
      if (overlaySelect.value === 'on' && api.showOverlay) await api.showOverlay();
      if (overlaySelect.value === 'off' && api.hideOverlay) await api.hideOverlay();
    });
  }
  bind('set-sound', (v) => ({ soundEnabled: v === 'on' }));
  bind('set-volume', (v) => ({ soundVolume: Number(v) / 100 }));
  bind('set-notifications', (v) => ({ notificationsEnabled: v === 'on' }));
  bind('set-own', (v) => ({ ownAgentId: String(v).trim() }));
  bind('set-supporter', (v) => ({ supportedAgentId: String(v).trim() }));
  bind('set-shift', (v) => ({ shiftStart: v }));
  bind('set-export', (v) => ({ exportDir: String(v).trim() }));
  const backup = document.getElementById('set-backup');
  if (backup && api.exportBackup) {
    backup.addEventListener('click', async () => {
      backup.disabled = true;
      const outcome = await api.exportBackup();
      const note = document.getElementById('backup-note');
      if (note) {
        note.textContent = outcome && outcome.ok
          ? `Saved to ${outcome.file} · ${outcome.events} events. Data folder: ${outcome.dataDir}`
          : `Could not write the backup: ${(outcome && outcome.error) || 'unknown error'}`;
      }
      backup.disabled = false;
    });
  }

  const check = document.getElementById('set-check');
  if (check && api.checkUpdates) {
    check.addEventListener('click', async () => {
      check.disabled = true;
      const result = await api.checkUpdates();
      if (result) renderUpdateBadge(result);
      toast({
        title: result && result.status === 'current' ? 'Up to date' : 'Update check',
        body: result && result.status === 'error' ? (result.message || 'The update server could not be reached.') : 'Checked just now.',
        tone: result && result.status === 'error' ? 'error' : 'good'
      });
      check.disabled = false;
    });
  }
}

function renderUpdateBadge(payload) {
  const badge = document.getElementById('update-badge');
  if (!badge) return;
  const info = payload || (state && state.updater) || { status: 'idle' };
  const status = info.status || 'idle';
  badge.classList.toggle('chip-btn', status === 'ready');
  badge.classList.toggle('on', status === 'ready');
  if (status === 'ready') {
    badge.textContent = `Restart to update${info.version ? ` to ${info.version}` : ''}`;
    badge.title = 'The update is downloaded. Click to restart Task Support.';
  } else if (status === 'downloading') {
    badge.textContent = `Updating… ${info.percent || 0}%`;
    badge.title = 'Downloading the update in the background.';
  } else if (status === 'checking') {
    badge.textContent = 'Checking for updates…';
  } else if (status === 'current') {
    badge.textContent = 'Up to date';
  } else if (status === 'error') {
    badge.textContent = 'Update check failed';
    badge.title = info.message || '';
  } else if (status === 'off') {
    badge.textContent = 'Auto-update off';
  } else {
    badge.textContent = 'Up to date';
  }
}

/* ---------------------------------------------------------------- toasts */

/*
 * In-app toasts: they slide in from the right, stack, dismiss themselves, and sit
 * in a corner where they cannot cover a primary button. Errors stay longer.
 */
/*
 * The notification lane: one lane, bottom right, 340px, at most three cards, one
 * cue every two seconds. Priority decides the treatment, not the size of the
 * number: bad news may take the screen (its own popup), good news never does.
 */
const LANE_LIMIT = 3;
const laneCards = [];
let rescueOnScreen = null;

const PRIORITY = { critical: 3, high: 2, normal: 1, low: 0 };

function laneCard({
  title = '',
  body = '',
  tone = 'info',
  ttl = 4200,
  priority = null,
  persistent = false,
  node = null,
  subject = '',
  onClose = null
} = {}) {
  const host = el('toasts');
  if (!host) return null;

  const level = priority || (tone === 'error' ? 'high' : tone === 'good' ? 'normal' : 'low');

  // Coalescing: two cards on the same subject never stack.
  if (subject) {
    const existing = laneCards.find((card) => card.subject === subject);
    if (existing) {
      existing.node.remove();
      laneCards.splice(laneCards.indexOf(existing), 1);
    }
  }

  // Over the limit: the oldest low-priority card leaves first, and a new high
  // card never evicts another high card.
  while (laneCards.length >= LANE_LIMIT) {
    const victim = laneCards.find((card) => PRIORITY[card.level] < PRIORITY[level]) || laneCards[0];
    if (!victim) break;
    victim.close();
  }

  const card = document.createElement('div');
  card.className = `toast toast-${tone}`;
  card.setAttribute('role', tone === 'error' ? 'alert' : 'status');

  if (node) {
    card.append(node);
  } else {
    const strong = document.createElement('strong');
    strong.textContent = title;
    const span = document.createElement('span');
    span.textContent = body;
    card.append(strong, span);
  }

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'toast-close';
  closeBtn.setAttribute('aria-label', 'Dismiss');
  closeBtn.textContent = '×';
  card.append(closeBtn);

  host.append(card);
  document.body.classList.add('lane-open');
  // Reserve the lane's real height so it never sits on a number: measured, not guessed.
  requestAnimationFrame(() => {
    const height = Math.ceil(host.getBoundingClientRect().height) + 72;
    document.body.style.setProperty('--lane-space', `${height}px`);
  });
  requestAnimationFrame(() => card.classList.add('in'));

  const entry = {
    node: card,
    level,
    subject,
    close() {
      card.classList.remove('in');
      card.classList.add('out');
      setTimeout(() => card.remove(), 220);
      const index = laneCards.indexOf(entry);
      if (index >= 0) laneCards.splice(index, 1);
      if (!laneCards.length) {
        document.body.classList.remove('lane-open');
        document.body.style.removeProperty('--lane-space');
      }
      if (typeof onClose === 'function') onClose();
      if (rescueOnScreen === entry) rescueOnScreen = null;
    }
  };

  let timer = null;
  const arm = () => {
    if (persistent) return;
    timer = setTimeout(() => entry.close(), ttl);
  };
  card.addEventListener('mouseenter', () => clearTimeout(timer));
  card.addEventListener('mouseleave', arm);
  closeBtn.addEventListener('click', () => entry.close());
  arm();

  laneCards.push(entry);
  return entry;
}

function toast(options = {}) {
  return laneCard(options);
}

// Esc closes the top card.
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || !laneCards.length) return;
  laneCards[laneCards.length - 1].close();
});

/* ------------------------------------------------------- progress lines

   No spinner. A 3px line at the top of the content, only once work is slow enough
   to need it, and it completes 200ms after the data lands. */

let refreshLineTimer = null;

function startRefreshLine() {
  clearTimeout(refreshLineTimer);
  refreshLineTimer = setTimeout(() => {
    const line = el('refresh-line');
    if (!line) return;
    line.classList.remove('hidden', 'done');
    line.style.width = '70%';
    line.style.transition = 'width 6s linear';
  }, 400);
}

function finishRefreshLine() {
  clearTimeout(refreshLineTimer);
  const line = el('refresh-line');
  if (!line || line.classList.contains('hidden')) return;
  line.style.transition = 'width 200ms linear';
  line.style.width = '100%';
  setTimeout(() => {
    line.classList.add('hidden');
    line.style.width = '0%';
  }, 240);
}

/* --------------------------------------------------------------- risk popup */

/*
 * Logout risk is the one moment allowed to take the screen. It arrives without a
 * flash or a shake, it holds until he acknowledges it, and it never eats a
 * keystroke from an offer he is typing.
 */
let riskPopupOpen = false;
let riskSnoozedUntil = 0;
let lastFieldFocusAt = 0;
const riskPopup = () => el('risk-popup');

document.addEventListener('focusin', (event) => {
  if (event.target && /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) lastFieldFocusAt = Date.now();
});

function hideRiskPopup({ immediate = false } = {}) {
  const popup = riskPopup();
  if (!popup || popup.classList.contains('hidden')) return;
  riskPopupOpen = false;
  popup.classList.add('leaving');
  setTimeout(() => {
    popup.classList.add('hidden');
    popup.classList.remove('on', 'leaving');
  }, immediate ? 0 : 320);
}

function showRiskPopup(event) {
  const popup = riskPopup();
  if (!popup || riskPopupOpen) return;
  if (Date.now() < riskSnoozedUntil) return;

  const gap = Number(event.gap);
  const minutes = Number(event.minutesLeft);
  el('risk-name').textContent = event.name || 'Agent';
  el('risk-id').textContent = event.agentId ? `· ${event.agentId}` : '';
  el('risk-minutes').textContent = Number.isFinite(minutes) ? `${Math.max(0, Math.round(minutes))} min` : '—';

  popup.classList.remove('hidden', 'leaving');
  requestAnimationFrame(() => popup.classList.add('on'));
  riskPopupOpen = true;

  // Name the offer he actually has that closes the gap, with its value.
  const offers = (state && state.offers && state.offers.list) || [];
  const priced = offers
    .map((offer) => ({ offer, value: offerValue(offer) }))
    .filter((entry) => Number(entry.value) > 0)
    .sort((a, b) => Number(a.value) - Number(b.value));
  const fit = priced.find((entry) => Number(entry.value) >= gap) || priced[priced.length - 1];
  const offerNote = el('risk-offer');
  const primary = el('risk-primary');
  if (fit && offerNote) {
    offerNote.textContent = `${fit.offer.name} · ${money(Number(fit.value))} closes it.`;
    if (primary) primary.textContent = `Send ${fit.offer.name}`;
  } else if (offerNote) {
    offerNote.textContent = 'Send the offer that closes the gap.';
    if (primary) primary.textContent = 'Send the offer';
  }

  const gapNode = el('risk-gap');
  if (Number.isFinite(gap)) motion.count(gapNode, gap, (value) => money(value));
  else gapNode.textContent = '—';

  // The cue starts with the panel, never before it.
  setTimeout(() => motion.cue(() => playSound('error')), 60);

  // Focus: if he was typing, the popup must not steal it. Otherwise the primary
  // button takes focus once the panel has settled.
  const typing = Date.now() - lastFieldFocusAt < 3000;
  if (!typing) setTimeout(() => el('risk-primary').focus(), 380);
}

el('risk-primary')?.addEventListener('click', () => {
  hideRiskPopup();
  showView('offers');
});
el('risk-snooze')?.addEventListener('click', () => {
  riskSnoozedUntil = Date.now() + 120000;
  hideRiskPopup();
});

/* ------------------------------------------------------------ the moments */

/*
 * Rescue: the biggest moment in the app, and it must not cost him a call. Bad
 * news may take the screen; good news stays in the lane, with everything else
 * quiet for under a second.
 */
function showRescueMoment(event, { achievement = null } = {}) {
  const minutes = Number(event.minutesLeft);
  const node = document.createElement('div');
  node.className = 'rescue';

  const head = document.createElement('div');
  head.className = 'rescue-head';
  const ring = document.createElement('span');
  ring.className = 'rescue-ring';
  ring.textContent = String(event.name || '?').trim().charAt(0).toUpperCase();
  const text = document.createElement('span');
  text.className = 'rescue-text';
  const kicker = document.createElement('span');
  kicker.className = 'rescue-kicker';
  kicker.textContent = 'Rescued';
  const name = document.createElement('span');
  name.className = 'rescue-name';
  name.textContent = event.name || 'Agent';
  text.append(kicker, name);
  const amount = document.createElement('span');
  amount.className = 'rescue-amount';
  amount.textContent = money(Number(event.revenue) || 0);
  head.append(ring, text, amount);

  const note = document.createElement('p');
  note.className = 'rescue-note';
  note.textContent = 'Your offer moved them out of logout risk.';

  node.append(head, note);

  if (achievement) {
    const badge = document.createElement('span');
    badge.className = 'rescue-badge';
    badge.textContent = `Achievement · ${achievement.name}`;
    node.append(badge);
  }

  const spotlight = el('spotlight');
  if (spotlight) {
    spotlight.classList.remove('hidden', 'on');
    void spotlight.offsetWidth;
    spotlight.classList.add('on');
    setTimeout(() => spotlight.classList.add('hidden'), 950);
  }

  const entry = laneCard({
    node,
    tone: 'good',
    priority: 'high',
    ttl: 3200,
    subject: 'rescue',
    extraClass: 'toast-rescue'
  });
  if (entry) {
    entry.node.classList.add('toast-rescue');
    rescueOnScreen = entry;
    // Collapses to one line, then leaves.
    setTimeout(() => {
      entry.node.classList.add('collapsed');
      note.remove();
      const badge = entry.node.querySelector('.rescue-badge');
      if (badge) badge.remove();
    }, 3200);
  }
  motion.cue(() => playSound('rescue'));
}

function showClearedNote(event) {
  const node = document.createElement('div');
  const title = document.createElement('strong');
  title.textContent = `${event.name || 'They'} is no longer at risk`;
  const body = document.createElement('span');
  body.textContent = 'Saved by another agent. Check with the team leader whether to keep supporting them, or move on.';
  node.append(title, body);

  const actions = document.createElement('div');
  actions.className = 'cleared-actions';
  const ask = document.createElement('button');
  ask.type = 'button';
  ask.className = 'btn';
  ask.textContent = 'Ask the team leader';
  ask.addEventListener('click', () => {
    const message = `Quick check: ${event.name || 'an agent I support'} is no longer at logout risk. Should I keep supporting them tonight, or move on?`;
    if (navigator.clipboard) navigator.clipboard.writeText(message).catch(() => {});
    ask.textContent = 'Copied';
    setTimeout(() => (ask.textContent = 'Ask the team leader'), 1200);
  });
  const keep = document.createElement('button');
  keep.type = 'button';
  keep.className = 'btn';
  keep.textContent = 'Keep supporting';
  keep.addEventListener('click', () => entry && entry.close());
  const move = document.createElement('button');
  move.type = 'button';
  move.className = 'btn';
  move.textContent = 'Move on';
  move.addEventListener('click', () => entry && entry.close());
  actions.append(ask, keep, move);
  node.append(actions);

  const entry = laneCard({ node, tone: 'muted', priority: 'low', ttl: 8000, subject: 'cleared' });
  motion.cue(() => playSound('settle'));
}

/* ------------------------------------------------------------- achievements */

/* ------------------------------------------------------------- achievements */

// A static dot on the tab until he opens it. It never pulses.
let newAchievementsSeen = true;

function showAchievementUnlock(items = [], { silent = false } = {}) {
  if (!items.length) return;
  newAchievementsSeen = false;
  if (ui.achievementsDot) ui.achievementsDot.classList.remove('hidden');

  // One event, one moment: if a rescue is on screen, the achievement rides inside it.
  if (rescueOnScreen && !silent) return;

  const first = items[0];
  const node = document.createElement('div');
  node.className = 'achievement-unlock';
  const icon = document.createElement('span');
  icon.className = 'achievement-unlock-icon';
  icon.textContent = '★';
  const text = document.createElement('span');
  const kicker = document.createElement('strong');
  kicker.textContent = items.length === 1 ? 'Achievement unlocked' : `${items.length} achievements unlocked`;
  const body = document.createElement('span');
  body.textContent = items.map((item) => `${item.name} · ${item.rule}`).join(' · ');
  text.append(kicker, body);
  node.append(icon, text);

  laneCard({ node, tone: 'good', priority: 'normal', ttl: 5000, subject: 'achievement' });
  if (!silent) motion.cue(() => playSound(first.cue || 'target'));
}

/* ---------------------------------------------------------------- views */

function applyMotionMode(mode) {
  const reduced = mode === 'reduced';
  document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
}

window.addEventListener('blur', () => document.body.classList.add('window-blurred'));
window.addEventListener('focus', () => document.body.classList.remove('window-blurred'));

function showView(which, { remember = true } = {}) {
  currentView = which;
  if (remember && api && api.saveSettings) api.saveSettings({ lastView: which }).catch(() => {});
  const nav = ui.tabs.dashboard ? ui.tabs.dashboard.parentElement : null;
  const moveActive = () => {
    Object.keys(ui.tabs).forEach((key) => ui.tabs[key].classList.toggle('active', key === which));
  };
  // The active pill slides to its new place rather than blinking off and on.
  if (nav && window.motion) window.motion.flip(nav, moveActive);
  else moveActive();

  Object.keys(ui.views).forEach((key) => {
    const view = ui.views[key];
    view.classList.toggle('hidden', key !== which);
    if (key === which) {
      view.classList.remove('view-in');
      void view.offsetWidth; // restart the entrance transition
      view.classList.add('view-in');
      // The card entrance runs once per view per session; re-entry is a fade.
      if (window.motion) window.motion.enterOnce(view, key);
    }
  });
}

/* ---------------------------------------------------------------- greeting */

// This is a shared floor laptop: whoever is sitting at it confirms on every launch.
// The saved confirmation survives restarts, but it does not open the app by itself.
let sessionConfirmedId = null;
let restoredSession = false;

function currentAgentId() {
  return String(state.settings.ownAgentId || '');
}

function identityConfirmed() {
  const id = currentAgentId();
  return Boolean(id) && sessionConfirmedId === id;
}

function renderFloatToggle() {
  const button = ui.floatToggle;
  if (!button) return;
  const on = Boolean(state && state.settings && state.settings.overlayOpen);
  button.textContent = on ? 'Top four: on the desktop' : 'Top four: hidden';
  button.classList.toggle('on', on);
  button.title = on
    ? 'The top-four window is on the desktop. Click to hide it.'
    : 'Show the top four in a floating window that stays when this one is minimised.';
}

function renderGreeting() {
  const own = state.own;
  // He is only greeted by a name the sheet returned for a number he confirmed.
  // Confirmed but the sheet has not answered yet: greet plainly, never by a name
  // that has not been read back from the sheet.
  ui.greetName.textContent = identityConfirmed() && own ? `Hi, ${own.name}` : 'Hi';
  ui.greetNumber.textContent = own ? `#${own.id}` : state.settings.ownAgentId ? `#${state.settings.ownAgentId}` : 'no agent number';
}

/* ---------------------------------------------------------------- priority */

function renderPriority() {
  const list = state.highPriority || [];
  ui.priorityCard.classList.remove('hidden');
  ui.priorityCard.classList.toggle('is-empty', list.length === 0);
  if (list.length === 0) {
    ui.priorityMeta.textContent = 'nobody at risk right now';
    if (ui.riskChip) {
      ui.riskChip.textContent = 'Nobody at risk';
      ui.riskChip.classList.remove('is-risk');
    }
    ui.priorityList.textContent = '';
    const li = document.createElement('li');
    li.className = 'priority-empty';
    li.textContent = 'No agent is at $0 with between one and three hours left in their four-hour window.';
    ui.priorityList.appendChild(li);
    return;
  }

  ui.priorityCard.classList.remove('is-empty');
  ui.priorityMeta.textContent = `${list.length} agent${list.length === 1 ? '' : 's'} at $0 with 1–3 hours left`;
  if (ui.riskChip) {
    ui.riskChip.textContent = `${list.length} need${list.length === 1 ? 's' : ''} help now`;
    ui.riskChip.classList.add('is-risk');
  }
  ui.priorityList.textContent = '';
  list.forEach((agent, index) => {
    const li = document.createElement('li');
    // The two most urgent carry the red mark. Red means one thing in this app:
    // this person needs attention now.
    const urgent = index < 2;
    li.className = `priority-item${urgent ? ' urgent' : ''}`;
    if (urgent) {
      const mark = document.createElement('span');
      mark.className = 'priority-mark';
      mark.textContent = 'Needs help now';
      li.append(mark);
    }

    const left = document.createElement('span');
    left.className = 'left';
    left.textContent = `${agent.remainingHours}h left`;

    const who = document.createElement('span');
    const name = document.createElement('b');
    name.textContent = agent.name;
    const small = document.createElement('small');
    small.textContent = `${agent.id} · $0 · login ${agent.loginHrs}h`;
    who.append(name, small);

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn';
    button.textContent = 'Support';
    button.addEventListener('click', () => pickSupporter(agent));

    li.append(left, who, button);
    ui.priorityList.appendChild(li);
  });
}

/* ---------------------------------------------------------------- shift */

function renderShift() {
  const shift = state.shift || {};
  const labels = {
    before: 'Before shift',
    normal: 'On track',
    'over-window': 'Past the 4-hour window',
    reached: 'Target cleared',
    after: 'Shift over'
  };
  ui.shiftPhase.textContent = labels[shift.state] || '—';
  ui.shiftPhase.className = `phase-pill ${shift.state === 'reached' ? 'reached' : shift.state === 'over-window' ? 'over' : 'normal'}`;

  // One clock per sentence: the four-hour window is counted from the agent's own
  // login hours, the shift from the clock. Saying both without naming them is how
  // "past the window" ended up next to "14m left".
  if (shift.inShift) {
    const windowPart = shift.windowOver
      ? 'four-hour window closed'
      : `${duration(shift.windowMinutesLeft)} left in the four-hour window`;
    ui.shiftElapsed.textContent = `${duration(shift.minutesIntoShift)} into the shift · ${windowPart} · ${duration(shift.minutesLeft)} until the shift ends`;
  } else {
    ui.shiftElapsed.textContent = shift.before ? 'Starts at 4:00 PM' : 'Ended at 1:00 AM';
  }

  const pct = Math.round((shift.windowProgress || 0) * 100);
  ui.windowFill.style.width = `${pct}%`;
  ui.windowFill.className = `window-fill ${shift.reached ? 'reached' : shift.windowOver ? 'over' : ''}`;
  // The window is the agent's own four hours, counted from their login hours on the
  // sheet. Without those hours it falls back to the shift clock, and says so.
  const anchoredToLogin = shift.windowAnchoredTo === 'login';
  // Outside the shift there is no window to count: saying "4h left" at 1 AM is
  // the same contradiction as "past the window · 14m left" in another costume.
  ui.windowLeft.textContent = !shift.inShift
    ? (shift.before ? 'Window opens with the shift' : 'Window closed with the shift')
    : shift.windowOver
      ? 'Four-hour window closed'
      : `${duration(shift.windowMinutesLeft)} left in your four-hour window`;
  ui.windowLogin.textContent = shift.loginHrs == null
    ? 'login hours: — (window counted from the shift start)'
    : `login ${shift.loginHrs}h on the sheet${anchoredToLogin ? ' · window counted from your login' : ''}`;

  const badge = state.badge;
  if (badge) {
    const hrs = shift.loginHrs == null ? '' : ` · by ${shift.loginHrs}h`;
    ui.badgeChip.classList.remove('hidden');
    ui.badgeChip.textContent = `${badge.toUpperCase()} BADGE${hrs}`;
    ui.badgeChip.className = `badge-chip ${badge}`;
  } else if (shift.reached) {
    ui.badgeChip.textContent = 'Cleared, outside 4h';
    ui.badgeChip.className = 'badge-chip live';
  } else {
    ui.badgeChip.textContent = 'No badge yet';
    ui.badgeChip.classList.add('hidden');
    ui.badgeChip.className = 'badge-chip';
  }

  const streak = Number(state.streak) || 0;
  ui.streakChip.textContent = streak > 0 ? `Streak ${streak}` : 'Streak 0';
  ui.streakChip.className = `badge-chip ${streak >= 2 ? 'gold' : ''}`;
  ui.percentileChip.textContent =
    state.percentile == null ? 'Floor position —' : `Ahead of ${state.percentile}% of the floor`;

  // classList, not className: the stale marker on <body> must survive this.
  document.body.classList.remove('state-reached', 'state-over', 'state-normal');
  document.body.classList.add(
    shift.state === 'reached' ? 'state-reached' : shift.state === 'over-window' ? 'state-over' : 'state-normal'
  );

  const next = (state.breaks && state.breaks.next) || null;
  if (next) {
    ui.nextBreak.innerHTML = '';
    const label = document.createElement('span');
    const b = document.createElement('b');
    const rest = document.createElement('span');
    if (next.minutesUntilDue <= 0) {
      // Past its time and not taken: it is a break he can still take, and the
      // label says when it was due rather than claiming it is due right now.
      label.textContent = 'Next break: ';
      b.textContent = next.label;
      rest.textContent = ` · was due at ${next.time} · ${duration(Math.abs(next.minutesUntilDue))} ago`;
    } else {
      label.textContent = 'Next break: ';
      b.textContent = `${next.label} at ${next.time}`;
      rest.textContent = ` · in ${duration(next.minutesUntilDue)}`;
    }
    ui.nextBreak.append(label, b, rest);
  } else {
    ui.nextBreak.textContent = 'No break left to take this shift';
  }
}

/* ---------------------------------------------------------------- identity */

function renderIdentity() {
  const own = state.own;
  const limit = Number(state.threshold.value) || 50;
  // The gap to the target is the number he acts on: it counts, and nothing else does.
  const ownRevenue = own ? Number(own.revenue) || 0 : 0;
  const gap = Math.max(0, limit - ownRevenue);
  if (ui.ownGap) {
    if (own) {
      motion.count(ui.ownGap, gap, (value) => money(value));
      if (ui.ownGapLabel) ui.ownGapLabel.textContent = gap <= 0 ? 'over target' : 'to go';
    } else {
      ui.ownGap.textContent = money(limit);
      if (ui.ownGapLabel) ui.ownGapLabel.textContent = 'to go';
    }
  }


  const id = String(state.settings.ownAgentId || '');
  const confirmed = Boolean(id) && state.settings.ownAgentConfirmedId === id;

  // First sight of a number: show the name the sheet returned and ask before using it.
  if (own && !confirmed) {
    ui.identityConfirm.classList.remove('hidden');
    ui.identityConfirmText.textContent = `The sheet says ${id} is ${own.name}. Is this you?`;
  } else {
    ui.identityConfirm.classList.add('hidden');
  }

  // A number that is no longer on the sheet is louder than an empty card.
  if (id && !own) {
    ui.identityWarning.classList.remove('hidden');
    const title = document.getElementById('identity-warning-title');
    if (state.error) {
      if (title) title.textContent = 'The sheet is unavailable';
      ui.identityWarningDetail.textContent = `Your number ${id} is saved, but the sheet could not be reached, so your name, target and floor position are not live yet. They fill in as soon as it answers.`;
    } else {
      if (title) title.textContent = 'Your number is not on the sheet';
      ui.identityWarningDetail.textContent = `${id} is not on tonight's sheet. Your name, target and floor position stay hidden until it appears. Check the number in Settings.`;
    }
  } else {
    ui.identityWarning.classList.add('hidden');
  }

  if (own) {
    ui.ownName.textContent = own.name;
    ui.ownName.classList.remove('unknown');
    ui.ownMeta.textContent = `ID ${own.id} · campaign ${own.campaign || '—'} · profit ${money(own.profit)}`;
    const revenue = Number(own.revenue) || 0;
    ui.ownTargetFill.style.width = `${Math.max(0, Math.min(100, (revenue / limit) * 100))}%`;
    ui.ownTargetFill.className = `target-fill ${revenue >= limit ? 'reached' : ''}`;
    ui.ownTargetText.textContent = `${money(revenue)} of ${money(limit)}`;
    ui.ownTargetState.textContent = revenue >= limit ? 'Target reached' : `${money(limit - revenue)} to go`;
    ui.ownTargetState.className = revenue >= limit ? 'reached' : 'hint';
  } else if (String(state.settings.ownAgentId || '') && identityConfirmed()) {
    // He continued without the sheet: the number is his, the name is still pending.
    ui.ownName.textContent = 'Name not confirmed yet';
    ui.ownName.classList.add('unknown');
    ui.ownMeta.textContent = `ID ${state.settings.ownAgentId} · waiting for the sheet to answer`;
    ui.ownTargetFill.style.width = '0%';
    ui.ownTargetText.textContent = `${money(0)} of ${money(limit)}`;
    if (ui.ownGap) ui.ownGap.textContent = money(limit);
    ui.ownTargetState.textContent = '—';
  } else {
    ui.ownName.textContent = state.settings.ownAgentId ? 'No agent with that number' : '—';
    ui.ownName.classList.add('unknown');
    ui.ownMeta.textContent = state.settings.ownAgentId
      ? `Check the number ${state.settings.ownAgentId} against the sheet`
      : 'Type your agent number to load your name';
    ui.ownTargetFill.style.width = '0%';
    ui.ownTargetText.textContent = `${money(0)} of ${money(limit)}`;
    if (ui.ownGap) ui.ownGap.textContent = money(limit);
    ui.ownTargetState.textContent = '—';
  }

  const lock = state.lock || {};
  const supporterAgent = state.supported ? state.supported.agent : null;
  if (supporterAgent) {
    ui.supporterName.textContent = supporterAgent.name;
    ui.supporterName.classList.remove('unknown');
    ui.supporterMeta.textContent = `ID ${supporterAgent.id} · live revenue ${money(supporterAgent.revenue)} · ${supporterAgent.performance || '—'}`;
  } else if (state.settings.supportedAgentId) {
    ui.supporterName.textContent = 'No agent with that number';
    ui.supporterName.classList.add('unknown');
    ui.supporterMeta.textContent = `Check the number ${state.settings.supportedAgentId} against the sheet`;
  } else {
    ui.supporterName.textContent = '—';
    ui.supporterName.classList.add('unknown');
    ui.supporterMeta.textContent = 'Enter the agent supporting you';
  }

  const rankInfo = state.rank || {};
  if (ui.rankChip) {
    ui.rankChip.textContent = rankInfo.position
      ? `Rank ${rankInfo.position}${rankInfo.of ? ` of ${rankInfo.of}` : ''}`
      : 'Rank —';
  }

  const unlocked = Boolean(lock.unlocked);
  ui.lockState.textContent = unlocked ? 'Unlocked' : 'Locked';
  ui.lockState.className = `lock-state ${unlocked ? 'open' : ''}`;
  ui.unlockBtn.textContent = unlocked ? 'Change supporter' : 'Unlock offers';
  ui.unlockBtn.className = unlocked ? 'btn' : 'btn btn-gold';

  const attempt = lock.attempt;
  // Once the offers are open the card states the fact; the receipt lives in the Log.
  if (unlocked && lock.record) {
    // The card carries the state only. When it happened, and at what revenue, lives in the Log.
    ui.supporterMessage.textContent = `Unlocked · ${lock.record.name} · above ${money(Number(state.threshold.value) || 50)}`;
    ui.supporterMessage.className = 'supporter-message good';
  } else if (attempt && attempt.message) {
    ui.supporterMessage.textContent = attempt.message;
    ui.supporterMessage.className = `supporter-message ${attempt.ok ? 'good' : 'bad'}`;
  } else {
    // Clear the text, not just the visibility: a previous supporter's message must not
    // survive in the DOM after the number changes.
    ui.supporterMessage.textContent = '';
    ui.supporterMessage.className = 'supporter-message hidden';
  }
}

/* ---------------------------------------------------------------- offers grid */

function xpTotals() {
  const offers = (state.offers && state.offers.list) || [];
  let xp = 0;
  let done = 0;
  let already = 0;
  offers.forEach((offer) => {
    const tick = ticks[offer.id];
    if (tick === 'done') {
      xp += offerValue(offer);
      done += 1;
    } else if (tick === 'already') {
      already += 1;
    }
  });
  return { xp: round2(xp), done, already };
}

function renderXp() {
  const goal = Number(state.threshold.value) || 50;
  const { xp, done, already } = xpTotals();
  const pct = Math.max(0, Math.min(100, (xp / goal) * 100));
  const supporterName = (state.supported && state.supported.agent && state.supported.agent.name)
    || (state.lock && state.lock.record && state.lock.record.name)
    || '—';

  ui.xpTitle.textContent = `XP for ${supporterName}`;
  ui.xpValue.textContent = `${money(xp)} / ${money(goal)}`;
  ui.xpFill.style.width = `${pct}%`;
  ui.xpFill.className = `xp-fill ${xp >= goal ? 'full' : ''}`;
  ui.xpCount.textContent = clientName
    ? `${done} offer${done === 1 ? '' : 's'} done${already ? ` · ${already} already had` : ''}${done ? '' : ' · tick an offer to fill the bar'}`
    : 'No client yet';

  const finished = xp >= goal && Boolean(clientName);
  ui.finishExport.classList.toggle('hidden', !finished);
  if (finished) {
    ui.finishExport.textContent = `Export ${clientName}'s work report`;
  }
}

function buildGrid() {
  const offers = (state.offers && state.offers.list) || [];
  ui.offersGrid.textContent = '';
  offers.forEach((offer) => {
    const box = document.createElement('article');
    box.className = 'offer-box';
    box.dataset.offerId = offer.id;

    const top = document.createElement('div');
    top.className = 'offer-top';
    const step = document.createElement('span');
    step.className = 'step';
    step.textContent = offer.step ? `S${offer.step}` : '—';
    const amount = document.createElement('span');
    amount.className = 'amount';
    const value = bucketOf(offer) === 'sameDay' ? offer.sameDay : offer.otherTime;
    amount.textContent = moneyShort(value);
    if (offer.otherTimeLabel) {
      const em = document.createElement('em');
      em.textContent = ` ${offer.otherTimeLabel}`;
      amount.appendChild(em);
    }
    top.append(step, amount);

    const name = document.createElement('h3');
    name.textContent = offer.name;
    const notes = document.createElement('p');
    notes.className = 'notes';
    notes.textContent = offer.notes || '';
    notes.title = offer.notes || '';

    const ticksRow = document.createElement('div');
    ticksRow.className = 'ticks';
    const doneBtn = document.createElement('button');
    doneBtn.type = 'button';
    doneBtn.className = 'tick';
    doneBtn.dataset.kind = 'done';
    doneBtn.textContent = 'Done';
    const alreadyBtn = document.createElement('button');
    alreadyBtn.type = 'button';
    alreadyBtn.className = 'tick';
    alreadyBtn.dataset.kind = 'already';
    alreadyBtn.textContent = 'Already has it';
    ticksRow.append(doneBtn, alreadyBtn);

    const flag = document.createElement('span');
    flag.className = 'offer-flag hidden';

    box.append(top, name, notes, ticksRow, flag);
    box.addEventListener('click', (event) => {
      const button = event.target.closest('.tick');
      if (!button) return;
      if (box.classList.contains('locked') || !clientName) return;
      const kind = button.dataset.kind;
      if (ticks[offer.id] === kind) delete ticks[offer.id];
      else ticks[offer.id] = kind;
      sounds.tap();
      updateGridState();
      box.classList.remove('pulse');
      void box.offsetWidth;
      box.classList.add('pulse');
    });

    ui.offersGrid.appendChild(box);
  });
}

function updateGridState() {
  const unlocked = Boolean(state.lock && state.lock.unlocked);
  const armed = Boolean(clientName.trim());
  const offers = (state.offers && state.offers.list) || [];

  ui.offersGrid.classList.toggle('locked', !unlocked);
  ui.offersGrid.classList.toggle('idle', unlocked && !armed);
  ui.offersGrid.classList.toggle('lit', unlocked && armed);

  offers.forEach((offer) => {
    const box = ui.offersGrid.querySelector(`[data-offer-id="${offer.id}"]`);
    if (!box) return;
    const tick = ticks[offer.id];
    box.classList.toggle('is-done', tick === 'done');
    box.classList.toggle('is-already', tick === 'already');
    const flag = box.querySelector('.offer-flag');
    flag.textContent = tick === 'done' ? 'done' : tick === 'already' ? 'already has' : '';
    flag.classList.toggle('hidden', !tick);
    const delayed = bucketOf(offer) !== 'sameDay';
    box.classList.toggle('delayed', delayed);
    box.querySelectorAll('.tick').forEach((button) => {
      button.disabled = !unlocked || !armed || delayed;
      button.classList.toggle('done', button.dataset.kind === 'done' && tick === 'done');
      button.classList.toggle('already', button.dataset.kind === 'already' && tick === 'already');
    });
  });

  renderXp();
}

function renderOffersTab() {
  const lock = state.lock || {};
  const rankInfo = state.rank || {};
  if (ui.rankChip) {
    ui.rankChip.textContent = rankInfo.position
      ? `Rank ${rankInfo.position}${rankInfo.of ? ` of ${rankInfo.of}` : ''}`
      : 'Rank —';
  }

  const unlocked = Boolean(lock.unlocked);
  const counts = (state.offers && state.offers.counts) || { total: 0, sameDay: 0 };

  const supporterName = (state.supported && state.supported.agent && state.supported.agent.name)
    || (lock.record && lock.record.name)
    || '—';
  const supporterRevenue = state.supported && state.supported.agent ? state.supported.agent.revenue : null;
  ui.offersSupporter.textContent = `Supporter: ${supporterName}${supporterRevenue != null ? ` · ${money(supporterRevenue)}` : ''}`;
  ui.offersLock.textContent = unlocked ? 'Unlocked' : 'Locked';
  ui.offersLock.className = `lock-state ${unlocked ? 'open' : ''}`;
  ui.offersLockBtn.classList.toggle('hidden', unlocked);

  ui.offersMeta.textContent = `${counts.total} offers · ${counts.sameDay} pay same day`;

  ui.offersLockedBanner.className = `lock-bar ${unlocked ? 'open' : lock.attempt && !lock.attempt.ok ? 'rejected' : ''}`;
  if (unlocked) {
    ui.offersLockTitle.textContent = 'Offers unlocked';
    const record = lock.record || {};
    ui.offersLockMessage.textContent = `${record.name || 'Supporter'} unlocked the same-day offers at ${clockTime(record.unlockedAt)}. Delayed offers stay locked until they pay.`;
  } else {
    ui.offersLockTitle.textContent = 'Offers are locked';
    ui.offersLockMessage.textContent = (lock.attempt && lock.attempt.message)
      || "Enter your supporter's number on the dashboard to unlock the same-day offers.";
  }

  const signature = `${unlocked}|${(state.offers && state.offers.list ? state.offers.list.length : 0)}`;
  if (signature !== gridSignature) {
    buildGrid();
    gridSignature = signature;
  }
  updateGridState();
}

/* ---------------------------------------------------------------- breaks */

function buildBreakRows() {
  const plan = (state.breaks && state.breaks.plan) || [];
  breaksBuilt = true;
  ui.breaksList.textContent = '';
  plan.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'break-row';
    li.dataset.breakId = item.id;

    const name = document.createElement('div');
    name.className = 'br-name';
    name.innerHTML = '';
    const dot = document.createElement('span');
    dot.className = 'status-dot';
    const text = document.createElement('span');
    text.textContent = item.label;
    const hint = document.createElement('small');
    hint.textContent = item.hint;
    name.append(dot, text, hint);

    const time = document.createElement('input');
    time.type = 'time';
    time.value = item.time;
    time.dataset.breakTime = item.id;
    time.addEventListener('change', async () => {
      const nextTimes = { ...(state.breakTimes || {}) };
      nextTimes[item.id] = time.value;
      render(await api.setBreakTimes(nextTimes));
      ui.status.textContent = `${item.label} set to ${time.value}`;
    });

    const count = document.createElement('div');
    count.className = 'br-count';
    count.dataset.breakCount = item.id;
    count.textContent = '—';

    const allow = document.createElement('div');
    allow.className = 'br-allow';
    allow.dataset.breakAllow = item.id;
    allow.textContent = `${item.allowanceMin} min allowance`;

    const actions = document.createElement('div');
    actions.className = 'br-actions';
    const start = document.createElement('button');
    start.type = 'button';
    start.className = 'btn btn-gold';
    start.dataset.breakStart = item.id;
    start.textContent = 'Start';
    const end = document.createElement('button');
    end.type = 'button';
    end.className = 'btn';
    end.dataset.breakEnd = item.id;
    end.textContent = 'End';
    actions.append(start, end);

    li.append(name, time, count, allow, actions);
    ui.breaksList.appendChild(li);
  });

  ui.breaksList.addEventListener('click', async (event) => {
    const start = event.target.closest('[data-break-start]');
    if (start) {
      const outcome = await api.startBreak(start.dataset.breakStart);
      render(outcome.state);
      return;
    }
    const end = event.target.closest('[data-break-end]');
    if (end) {
      const outcome = await api.endBreak();
      render(outcome.state);
    }
  });
}

function renderBreaks() {
  const data = state.breaks || {};
  const plan = data.plan || [];
  const running = data.running;

  ui.breaksMeta.textContent = `${data.remaining ? data.remaining.short : 0} short · ${data.remaining ? data.remaining.lunch : 0} lunch left · ${data.totalTakenMin || 0} min taken today`;

  plan.forEach((item) => {
    const row = ui.breaksList.querySelector(`[data-break-id="${item.id}"]`);
    if (!row) return;
    row.className = `break-row ${item.status}`;
    const count = row.querySelector(`[data-break-count="${item.id}"]`);
    if (item.status === 'taken') {
      count.textContent = `${item.entry.minutes} min taken${item.overrunMin ? ` · ${item.overrunMin} over` : ''}${
        item.runs > 1 ? ` · ${item.runs} runs` : ''
      }`;
    } else if (item.status === 'running') {
      count.textContent = `${item.minutes} of ${item.allowanceMin} min`;
    } else if (item.minutesUntilDue == null) {
      count.textContent = '—';
    } else if (item.minutesUntilDue <= 0) {
      count.textContent = 'due now';
    } else {
      count.textContent = `in ${duration(item.minutesUntilDue)}`;
    }
    const allow = row.querySelector(`[data-break-allow="${item.id}"]`);
    allow.textContent = item.status === 'taken' && item.overrunText
      ? item.overrunText
      : `${item.allowanceMin} min allowance`;

    const start = row.querySelector(`[data-break-start="${item.id}"]`);
    const end = row.querySelector(`[data-break-end="${item.id}"]`);
    // A closed break can be started again: only a running break blocks a start.
    start.disabled = Boolean(running);
    start.textContent = item.status === 'taken' ? 'Start again' : 'Start';
    end.disabled = !(running && running.id === item.id);
  });

  if (running) {
    ui.runningBig.textContent = `${running.label} · ${running.minutes} min`;
    ui.runningBig.classList.add('reached');
    ui.runningMeta.textContent = `${running.allowanceMin} min allowance`;
    const pct = Math.min(100, (running.minutes / running.allowanceMin) * 100);
    ui.breakBarFill.style.width = `${pct}%`;
    ui.breakBarFill.className = `break-bar-fill ${running.overrunMin > 0 ? 'over' : ''}`;
    // The bar steps once a minute: a second-by-second fill is motion that carries
    // no information.
    ui.breakBarFill.style.transition = 'none';
    ui.runningNote.textContent = running.overrunMin > 0
      ? `${running.overrunMin} min over the allowance — it is recorded.`
      : `${running.remainingMin} min left inside the allowance.`;
  } else {
    ui.runningBig.textContent = 'No break running';
    ui.runningBig.classList.remove('reached');
    ui.runningMeta.textContent = '—';
    ui.breakBarFill.style.width = '0%';
    ui.breakBarFill.className = 'break-bar-fill';
    const next = data.next;
    ui.runningNote.textContent = next
      ? `Next: ${next.label} at ${next.time}${next.minutesUntilDue <= 0 ? ' (due now)' : ` · in ${duration(next.minutesUntilDue)}`}.`
      : 'No break left to take this shift.';
  }

  ui.overrunMeta.textContent = data.overrunMin ? `${data.overrunMin} min over today` : 'none today';
  ui.breakLog.textContent = '';
  const taken = plan.filter((item) => item.entry && item.entry.endedAt);
  if (taken.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No breaks taken yet';
    ui.breakLog.appendChild(li);
  } else {
    taken.forEach((item) => {
      const li = document.createElement('li');
      li.className = item.overrunMin > 0 ? 'over' : '';
      li.textContent = item.overrunMin > 0
        ? `${item.label}: ${item.overrunText}`
        : `${item.label}: ${item.entry.minutes} min`;
      ui.breakLog.appendChild(li);
    });
  }
}

/* ---------------------------------------------------------------- log */

function tickedOffers() {
  return [...ui.logOffers.querySelectorAll('input[type="checkbox"]:checked')].map((box) => box.dataset.offerId);
}

function computeEntryTotals() {
  const offers = (state.offers && state.offers.list) || [];
  const ticked = new Set(tickedOffers());
  let sameDay = 0;
  let nextDay = 0;
  let later = 0;
  let count = 0;
  offers.forEach((offer) => {
    if (!ticked.has(offer.id)) return;
    count += 1;
    const bucket = bucketOf(offer);
    const amount = Number(bucket === 'sameDay' ? offer.sameDay : offer.otherTime) || 0;
    if (bucket === 'sameDay') sameDay += amount;
    else if (bucket === 'nextDay') nextDay += amount;
    else later += amount;
  });
  return { count, sameDay: round2(sameDay), nextDay: round2(nextDay), later: round2(later), total: round2(sameDay + nextDay + later) };
}

function renderEntryTotals() {
  const totals = computeEntryTotals();
  ui.entryTotals.textContent = '';
  [
    `${totals.count} offer${totals.count === 1 ? '' : 's'}`,
    `Same day ${money(totals.sameDay)}`,
    `Next day ${money(totals.nextDay)}`,
    `2+ days ${money(totals.later)}`
  ].forEach((text) => {
    const chip = document.createElement('span');
    chip.textContent = text;
    ui.entryTotals.appendChild(chip);
  });
  const total = document.createElement('span');
  total.className = 'total';
  total.textContent = `Total ${money(totals.total)}`;
  ui.entryTotals.appendChild(total);
}

let offerChecksBuilt = false;
let breaksBuilt = false;

function buildOfferChecks() {
  const offers = (state.offers && state.offers.list) || [];
  ui.logOffers.textContent = '';
  offers.forEach((offer) => {
    const label = document.createElement('label');
    label.className = 'check-chip';
    const box = document.createElement('input');
    box.type = 'checkbox';
    box.dataset.offerId = offer.id;
    const name = document.createElement('span');
    name.textContent = offer.name;
    const amount = document.createElement('em');
    const bucket = bucketOf(offer);
    const value = bucket === 'sameDay' ? offer.sameDay : offer.otherTime;
    amount.textContent = `${moneyShort(value)}${offer.otherTimeLabel ? ` ${offer.otherTimeLabel}` : ''}`;
    label.append(box, name, amount);
    box.addEventListener('change', () => {
      label.classList.toggle('on', box.checked);
      renderEntryTotals();
    });
    ui.logOffers.appendChild(label);
  });
  offerChecksBuilt = true;
  renderEntryTotals();
}

function rowTargetFor(row) {
  const record = state.targetRecord;
  if (row.reachedAt) return { at: row.reachedAt, minutes: row.minutesTo50 };
  if (
    record &&
    row.shiftDate &&
    record.shiftDate === row.shiftDate &&
    (!row.agentId || !record.agentId || String(row.agentId) === String(record.agentId))
  ) {
    return { at: record.at, minutes: record.minutes };
  }
  return { at: null, minutes: null };
}

function renderUnlockLog() {
  const list = ui.unlockLog;
  if (!list) return;
  const entries = state.supporterUnlocks || [];
  list.textContent = '';
  if (!entries.length) {
    const li = document.createElement('li');
    li.className = 'hint';
    li.textContent = 'No unlocks yet this shift.';
    list.appendChild(li);
    return;
  }
  entries
    .slice()
    .reverse()
    .forEach((entry) => {
      const li = document.createElement('li');
      const when = document.createElement('span');
      when.className = 'when';
      when.textContent = clockTime(entry.at);
      const who = document.createElement('span');
      who.className = 'who';
      who.textContent = `${entry.name} · ${entry.agentId}`;
      const amount = document.createElement('span');
      amount.className = 'amount';
      amount.textContent = `${money(entry.revenue)} at unlock`;
      li.append(when, who, amount);
      list.appendChild(li);
    });
}

function renderLog() {
  const log = state.log || { rows: [], totals: {} };
  const record = state.targetRecord;

  if (record && record.minutes != null) {
    ui.targetBig.textContent = `${clockTime(record.at)} · ${formatMinutes(record.minutes)} in`;
    ui.targetBig.classList.add('reached');
    ui.targetSub.textContent = `${record.name || 'Your agent'} reached ${money(record.revenue)} at ${clockTime(record.at)}, ${formatMinutes(record.minutes)} after the 4:00 PM start.`;
  } else {
    ui.targetBig.textContent = 'Not reached yet';
    ui.targetBig.classList.remove('reached');
    ui.targetSub.textContent = 'Recorded once per shift, from the 4:00 PM start. The workbook has no column for it.';
  }

  const supporterRecord = state.supporterTargetRecord;
  ui.supporterTarget.textContent = supporterRecord && supporterRecord.minutes != null
    ? `Supporter ${supporterRecord.name} (${supporterRecord.agentId}) reached $50 at ${clockTime(supporterRecord.at)} · ${formatMinutes(supporterRecord.minutes)} in.`
    : 'Supporter: no crossing recorded this shift.';

  const totals = log.totals || {};
  ui.logMeta.textContent = `${(log.rows || []).length} clients · ${totals.offersCount || 0} offers · total ${money(totals.total)} · custom ${money(totals.custom)}`;

  ui.logRows.textContent = '';
  if (!log.rows || log.rows.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 13;
    td.className = 'log-empty';
    td.textContent = 'No clients logged this shift yet.';
    tr.appendChild(td);
    ui.logRows.appendChild(tr);
    return;
  }

  // New rows are marked by a 3px gold left bar for two seconds, not by a fade:
  // a fade hides the value for the length of the animation.
  const knownIds = renderLog.knownIds || new Set();
  const nextIds = new Set();
  log.rows.forEach((row) => {
    const tr = document.createElement('tr');
    nextIds.add(row.id);
    if (knownIds.size && !knownIds.has(row.id)) {
      tr.classList.add('new-row');
      setTimeout(() => tr.classList.remove('new-row'), 2000);
    }
    const target = rowTargetFor(row);
    const cells = [
      [row.time, ''],
      [row.customerName, 'name'],
      [row.phone, ''],
      [row.offersCompleted || '—', 'offers'],
      [String(row.offersCount), 'num'],
      [money(row.sameDay), 'num'],
      [money(row.nextDay), 'num'],
      [money(row.later), 'num'],
      [money(row.total), 'num'],
      [row.custom ? money(row.custom) : '—', 'num'],
      [target.at ? clockTime(target.at) : '—', ''],
      [target.minutes == null ? '—' : formatMinutes(target.minutes), 'num']
    ];
    cells.forEach(([text, cls]) => {
      const td = document.createElement('td');
      if (cls) td.className = cls;
      td.textContent = text;
      if (cls === 'offers') td.title = row.offersCompleted || '';
      tr.appendChild(td);
    });
    const actions = document.createElement('td');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'row-delete';
    remove.dataset.rowId = row.id;
    remove.textContent = 'Remove';
    actions.appendChild(remove);
    tr.appendChild(actions);
    ui.logRows.appendChild(tr);
  });
  renderLog.knownIds = nextIds;
}

/* ---------------------------------------------------------------- achievements */

/*
 * Locked and unlocked are the whole design. Locked cards are quiet, unlocked cards
 * carry the accent hairline and the date they were earned. The tab never
 * interrupts: the unlock itself is a lane card, and the nav gets a static dot.
 */
function renderAchievements() {
  const list = state.achievements || [];
  ui.achievementsGrid.textContent = '';
  const earned = list.filter((entry) => entry.unlocked).length;
  ui.achievementsMeta.textContent = list.length
    ? `${earned} of ${list.length} earned`
    : 'No data yet';

  list.forEach((entry) => {
    const card = document.createElement('article');
    card.className = `achievement${entry.unlocked ? ' earned' : ' locked'}`;
    card.dataset.achievement = entry.id;

    const icon = document.createElement('span');
    icon.className = 'achievement-icon';
    icon.textContent = entry.unlocked ? '★' : '·';

    const head = document.createElement('div');
    head.className = 'achievement-head';
    const name = document.createElement('b');
    name.textContent = entry.name;
    head.append(name);
    if (entry.unlocked) {
      const stamp = document.createElement('span');
      stamp.className = 'achievement-stamp';
      stamp.textContent = 'Earned';
      head.append(stamp);
    }

    const rule = document.createElement('p');
    rule.className = 'achievement-rule';
    rule.textContent = entry.rule;

    const track = document.createElement('div');
    track.className = 'achievement-track';
    const fill = document.createElement('div');
    fill.className = 'achievement-fill';
    const ratio = entry.target ? Math.min(1, Number(entry.progress) / Number(entry.target)) : 0;
    fill.style.width = `${Math.round(ratio * 100)}%`;
    track.append(fill);

    const progress = document.createElement('p');
    progress.className = 'achievement-progress';
    const when = entry.earnedAt ? new Date(entry.earnedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';
    progress.textContent = `${Math.min(Number(entry.progress) || 0, entry.target)} of ${entry.target}${when ? ` · ${when}` : ''}`;

    card.append(icon, head, rule, track, progress);
    ui.achievementsGrid.append(card);
  });

  const unseen = Boolean(state.achievementsUnseen) && !newAchievementsSeen;
  if (ui.achievementsDot) ui.achievementsDot.classList.toggle('hidden', !unseen);
}

/* ------------------------------------------------------------- top four */

/*
 * Places 1 to 4 with name, number and the profit they achieved. His own row is
 * marked wherever it is: inside the four it is distinguished in place, outside
 * the four it sits below them, so he can always see where he stands.
 */
function renderLeaders() {
  if (!ui.leadersList) return;
  const top = (state.lists && state.lists.topProfit ? state.lists.topProfit : []).slice(0, 4);
  const own = state.own || null;
  const ownId = own ? String(own.id) : '';
  const inside = top.some((agent) => String(agent.id) === ownId);

  ui.leadersList.textContent = '';
  top.forEach((agent, index) => {
    const isOwn = String(agent.id) === ownId;
    const li = document.createElement('li');
    li.className = `leader-row${isOwn ? ' is-own' : ''}`;
    const place = document.createElement('span');
    place.className = 'leader-place';
    place.textContent = String(index + 1);
    const who = document.createElement('span');
    who.className = 'leader-who';
    const name = document.createElement('b');
    name.textContent = agent.name || agent.id;
    if (isOwn) {
      const you = document.createElement('span');
      you.className = 'leader-you';
      you.textContent = 'You';
      name.append(you);
    }
    const meta = document.createElement('small');
    meta.textContent = `#${agent.id}`;
    who.append(name, meta);
    const profit = document.createElement('span');
    profit.className = 'leader-profit';
    profit.textContent = money(agent.profit);
    li.append(place, who, profit);
    ui.leadersList.append(li);
  });

  ui.leadersOwn.textContent = '';
  if (!own) {
    const note = document.createElement('p');
    note.className = 'hint';
    note.textContent = 'Enter your number to see where you stand.';
    ui.leadersOwn.append(note);
    return;
  }
  if (inside) return;
  const position = state.rank && state.rank.position ? `Place ${state.rank.position}` : 'Not in the four';
  const li = document.createElement('div');
  li.className = 'leader-row is-own';
  const place = document.createElement('span');
  place.className = 'leader-place';
  place.textContent = '—';
  const who = document.createElement('span');
  who.className = 'leader-who';
  const name = document.createElement('b');
  name.textContent = own.name || own.id;
  const you = document.createElement('span');
  you.className = 'leader-you';
  you.textContent = 'You';
  name.append(you);
  const meta = document.createElement('small');
  meta.textContent = `#${own.id} · ${position}`;
  who.append(name, meta);
  const profit = document.createElement('span');
  profit.className = 'leader-profit';
  profit.textContent = money(own.profit);
  li.append(place, who, profit);
  ui.leadersOwn.append(li);
}

function toggleLeaders(open) {
  const panel = ui.leadersPanel;
  if (!panel) return;
  const next = open == null ? !panel.classList.contains('open') : open;
  panel.classList.toggle('open', next);
  panel.setAttribute('aria-hidden', next ? 'false' : 'true');
  ui.leadersToggle.classList.toggle('active', next);
}

ui.leadersToggle?.addEventListener('click', () => toggleLeaders());
el('leaders-close')?.addEventListener('click', () => toggleLeaders(false));

/* ---------------------------------------------------------------- ledger */

/*
 * One row per campaign: its top agent by 25-to-25 movement, ordered by person, and
 * his own campaign's top three above that. A cycle that started after the 25th says
 * so, because the ledger only knows what it has seen.
 */
function renderLedger() {
  const board = state.ledger || {};
  const cycle = board.cycle || {};
  ui.ledgerBody.textContent = '';
  if (!cycle.label) {
    ui.ledgerCycle.textContent = 'Nothing recorded yet';
    return;
  }
  ui.ledgerCycle.textContent = board.tracked
    ? `Cycle ${cycle.label}${cycle.since ? ` · in progress since ${cycle.since}` : ''}`
    : `Cycle ${cycle.label} · no movement recorded yet`;

  const section = (title, hint) => {
    const wrap = document.createElement('section');
    wrap.className = 'ledger-section';
    const head = document.createElement('div');
    head.className = 'ledger-head';
    const h = document.createElement('h3');
    h.textContent = title;
    const note = document.createElement('span');
    note.className = 'hint';
    note.textContent = hint || '';
    head.append(h, note);
    wrap.append(head);
    return wrap;
  };

  const row = (item, { medal = 0, own = false, campaign = '' } = {}) => {
    const line = document.createElement('div');
    line.className = `ledger-row${own ? ' own' : ''}`;
    const rank = document.createElement('span');
    rank.className = 'ledger-rank';
    rank.textContent = medal ? ['1st', '2nd', '3rd'][medal - 1] : (campaign ? String(campaign) : '');
    if (!medal && campaign) rank.classList.add('is-campaign');
    const who = document.createElement('span');
    who.className = 'ledger-who';
    // The campaign number is already in the rank column and the meta line, so no chip here.
    const name = document.createElement('b');
    name.textContent = item.name || item.id;
    const meta = document.createElement('small');
    meta.textContent = `#${item.id}${item.campaign && !campaign ? ` · campaign ${item.campaign}` : ''}`;
    who.append(name, meta);
    const amount = document.createElement('span');
    amount.className = 'ledger-amount';
    amount.textContent = `${Number(item.revenue) >= 0 ? '+' : '−'}${money(Math.abs(Number(item.revenue)))}`;
    line.append(rank, who, amount);
    return line;
  };

  if (board.ownCampaign && board.ownCampaign.rows.length) {
    const ownSection = section(
      `Campaign ${board.ownCampaign.campaign} · top three`,
      `${board.ownCampaign.members} tracked${board.ownCampaign.partial ? ` · since ${cycle.since || 'today'}` : ''}`
    );
    board.ownCampaign.rows.forEach((item) => ownSection.append(row(item, { medal: item.rank, own: item.isOwn })));
    ui.ledgerBody.append(ownSection);
  }

  const campaigns = section('Top of every campaign', 'ordered by person');
  if (!(board.campaigns || []).length) {
    const empty = document.createElement('p');
    empty.className = 'hint';
    empty.textContent = 'The ledger starts recording from the first refresh it sees.';
    campaigns.append(empty);
  } else {
    board.campaigns.forEach((entry) => {
      campaigns.append(
        row(entry.leader, {
          campaign: entry.campaign,
          own: String(entry.leader.campaign) === String(board.ownCampaign && board.ownCampaign.campaign)
        })
      );
    });
  }
  ui.ledgerBody.append(campaigns);
}

/* ---------------------------------------------------------------- floor */

function renderTable() {
  const ownId = String(state.settings.ownAgentId || '');
  const supporterId = String(state.settings.supportedAgentId || '');
  const priorityIds = new Set((state.highPriority || []).map((agent) => String(agent.id)));

  ui.rows.textContent = '';
  const frag = document.createDocumentFragment();

  (state.agents || []).forEach((agent) => {
    const tr = document.createElement('tr');
    tr.dataset.agentId = agent.id;
    if (ownId !== '' && String(agent.id) === ownId) tr.classList.add('own');
    if (supporterId !== '' && String(agent.id) === supporterId) tr.classList.add('picked');
    if (priorityIds.has(String(agent.id))) tr.classList.add('priority');
    // Off shift is stated by the sheet in the Performance column, so it is shown
    // as a fact rather than derived from a zero.
    const offShift = agent.onShift === false;
    if (offShift) tr.classList.add('off-shift');
    tr.title = 'Click to put this agent in the supporter field';

    const cells = [
      ['name', agent.name],
      ['id', agent.id],
      ['num', money(agent.revenue)],
      ['num', money(agent.cost)],
      [`num ${Number(agent.profit) < 0 ? 'neg' : Number(agent.profit) > 0 ? 'pos' : ''}`, money(agent.profit)],
      ['num', money(agent.revPerHr)],
      ['num', agent.loginHrs == null ? '—' : Number(agent.loginHrs).toFixed(2)],
      ['num', agent.sales == null ? '—' : String(agent.sales)],
      ['num', agent.offersPerHr == null ? '—' : Number(agent.offersPerHr).toFixed(2)]
    ];
    cells.forEach(([cls, text]) => {
      const td = document.createElement('td');
      td.className = cls;
      td.textContent = text;
      tr.appendChild(td);
    });

    {
      const nameCell = tr.children[0];
      const counts = repeatedNames();
      const key = String(agent.name || '').trim().toLowerCase();
      if ((counts.get(key) || 0) > 1) {
        const marker = document.createElement('span');
        marker.className = 'dupe-chip';
        marker.textContent = String(agent.id || '').slice(-3);
        marker.title = 'Another agent on the floor has the same name';
        nameCell.append(marker);
      }
    }

    if (offShift) {
      const nameCell = tr.children[0];
      if (nameCell) {
        const chip = document.createElement('span');
        chip.className = 'offshift-chip';
        chip.textContent = 'Off shift';
        nameCell.appendChild(chip);
      }
    }

    const perf = document.createElement('td');
    const pill = document.createElement('span');
    const perfText = agent.performance || '—';
    pill.className = 'pill';
    if (/above/i.test(perfText)) pill.classList.add('above');
    if (/below/i.test(perfText)) pill.classList.add('below');
    if (offShift) pill.classList.add('off');
    pill.textContent = perfText;
    perf.appendChild(pill);
    tr.appendChild(perf);

    const campaign = document.createElement('td');
    campaign.className = 'col-campaign';
    campaign.textContent = agent.campaign;
    campaign.title = agent.campaign;
    tr.appendChild(campaign);

    frag.appendChild(tr);
  });

  ui.rows.appendChild(frag);
  // The leaderboard is the sheet and only the sheet, so it says when it last read it.
  const readAt = state.lastFetch ? ` · sheet read ${clockTime(state.lastFetch)}` : '';
  ui.tableMeta.textContent = `${(state.agents || []).length} agents${readAt} · click a row to put that agent in the supporter field`;
}

/* ---------------------------------------------------------------- lists */

/*
 * Numbers count up to their new value instead of snapping. 220ms, transform-free
 * (it only rewrites text), and it is skipped entirely when the user asked for
 * reduced motion or when the value has not changed.
 */
const lastValues = new WeakMap();

// Everything except the hero gap swaps its text and lets the flash carry the change.
function setFigure(node, to, format) {
  if (!node) return;
  const next = format(to);
  if (node.textContent === next) return;
  node.textContent = next;
  motion.flash(node, 'ink');
}

function animateNumber(node, to, format) {
  const previous = lastValues.get(node);
  lastValues.set(node, to);
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (previous === undefined || previous === to || reduced || !Number.isFinite(to)) {
    node.textContent = format(to);
    return;
  }
  const from = Number(previous) || 0;
  const started = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - started) / 220);
    const eased = 1 - Math.pow(1 - t, 3);
    node.textContent = format(from + (to - from) * eased);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// Two agents can share a first name (the sheet has two Emmas, two Lillys, two
// Adams and two Alexes). That is not a duplicate row, but it reads like one, so
// every repeated name gets a marker carrying the last three digits of its number.
function repeatedNames() {
  const counts = new Map();
  for (const agent of state.agents || []) {
    const key = String(agent.name || '').trim().toLowerCase();
    counts.set(key, (counts.get(key) || 0) + 1);
  }
  return counts;
}

function decorateName(nameNode, agent, counts) {
  const number = document.createElement('span');
  number.className = 'agent-no';
  number.textContent = String(agent.id || '');
  nameNode.append(number);

  if (agent.campaign) {
    const campaign = document.createElement('span');
    campaign.className = 'camp-chip';
    campaign.textContent = String(agent.campaign);
    campaign.title = 'Campaign';
    nameNode.append(campaign);
  }

  const key = String(agent.name || '').trim().toLowerCase();
  if ((counts.get(key) || 0) > 1) {
    const marker = document.createElement('span');
    marker.className = 'dupe-chip';
    marker.textContent = String(agent.id || '').slice(-3);
    marker.title = 'Another agent on the floor has the same name';
    nameNode.append(marker);
  }
  return nameNode;
}

function renderRankList(node, agents, { value, number, valueClass, emptyText }) {
  node.textContent = '';
  if (!agents || agents.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = emptyText;
    node.appendChild(li);
    return;
  }
  const counts = repeatedNames();
  agents.forEach((agent, index) => {
    const li = document.createElement('li');
    const rank = document.createElement('span');
    rank.className = 'rank';
    rank.textContent = String(index + 1);
    const who = document.createElement('span');
    who.className = 'who';
    const name = document.createElement('b');
    name.textContent = agent.name;
    decorateName(name, agent, counts);
    if (agent.onShift === false) {
      // On leave but still ranked: an offer credits a day or two later, so the
      // profit is genuinely theirs. Marked, never removed.
      const chip = document.createElement('span');
      chip.className = 'offshift-chip';
      chip.textContent = 'Off shift';
      name.append(chip);
    }
    const small = document.createElement('small');
    small.textContent = `${agent.id} · rev ${money(agent.revenue)}`;
    who.append(name, small);
    const val = document.createElement('span');
    val.className = `value ${valueClass(agent)}`;
    const raw = typeof number === 'function' ? number(agent) : null;
    if (Number.isFinite(raw)) animateNumber(val, raw, money);
    else val.textContent = value(agent);
    li.append(rank, who, val);
    node.appendChild(li);
  });
}

/* ---------------------------------------------------------------- main render */

function renderLive() {
  renderGreeting();
  renderFloatToggle();
  renderPriority();
  renderShift();
  renderIdentity();
  renderBreaks();
}

function render(next) {
  state = next;

  const typing = [ui.ownId, ui.supporterId, ui.clientName].includes(document.activeElement);
  if (!typing) {
    ui.ownId.value = state.settings.ownAgentId || '';
    ui.supporterId.value = state.settings.supportedAgentId || '';
  }

  if (!breaksBuilt) buildBreakRows();
  renderLive();
  renderOffersTab();
  if (!offerChecksBuilt) buildOfferChecks();
  renderLog();
  renderUnlockLog();
  renderAchievements();
  renderLedger();
  renderLeaders();
  renderTable();
  renderRankList(ui.topProfit, state.lists.topProfit, {
    value: (a) => money(a.profit),
    number: (a) => Number(a.profit),
    valueClass: (a) => (Number(a.profit) >= 0 ? 'gold' : ''),
    emptyText: 'No data yet'
  });
  renderRankList(ui.closest, state.lists.closest, {
    value: (a) => money(a.revenue),
    number: (a) => Number(a.revenue),
    valueClass: () => 'gold',
    emptyText: 'No agents below the target'
  });

  // Last, so they paint over the values the lists just rebuilt.
  renderStale();
  renderGate();

  if (!restoredSession) {
    restoredSession = true;
    const lastView = state.settings && state.settings.lastView;
    if (lastView && ui.views && ui.views[lastView]) showView(lastView, { remember: false });
    restoreDraft();
  }

  if (state.error) {
    const asOf = state.asOf || state.lastFetch;
    ui.status.textContent = `Sheet unreachable: ${state.error}${asOf ? ` · showing the last numbers, as of ${clockTime(asOf)}` : ' · no numbers read yet'}`;
    ui.status.classList.add('error');
  } else if (state.loading) {
    ui.status.textContent = 'Loading sheet…';
    ui.status.classList.remove('error');
  } else {
    ui.status.textContent = `Updated ${clockTime(state.lastFetch)} · refreshes every ${state.refreshMinutes} min`;
    ui.status.classList.remove('error');
  }

  const soundOn = state.settings.soundEnabled !== false;
  ui.soundToggle.textContent = soundOn ? 'Sound: on' : 'Muted';
  applyTheme(state && state.settings ? state.settings.theme : 'black');
  applyMotionMode(state && state.settings ? state.settings.motion : 'full');
  const motionSelect = el('set-motion');
  if (motionSelect && state && state.settings) motionSelect.value = state.settings.motion || 'full';
  renderStale();
  renderSettings();
  const versionChip = document.getElementById('version-chip');
  const version = (state && state.version) || '';
  if (versionChip) versionChip.textContent = `v${version || '—'}`;
  const creditsVersion = document.getElementById('credits-version');
  if (creditsVersion) creditsVersion.textContent = `v${version || '—'}`;
  renderUpdateBadge();
  ui.soundToggle.classList.toggle('on', soundOn);

  const updater = state.updater || {};
  ui.updateBadge.textContent = updater.configured ? 'Auto-update: on' : 'Auto-update: not configured';
  ui.updateBadge.className = `chip ${updater.configured ? 'on' : ''}`;
  ui.updateBadge.title = updater.message || '';
  if (state.updateLabel) {
    const fresh = state.sheetFreshness;
    if (fresh) {
      ui.footerUpdate.textContent = fresh.stale
        ? `Sheet: ${state.updateLabel} · not updated for ${duration(fresh.minutesSince)} — numbers may be old`
        : `Sheet: ${state.updateLabel} · ${duration(fresh.minutesSince)} old`;
      ui.footerUpdate.classList.toggle('stale', Boolean(fresh.stale));
    } else {
      ui.footerUpdate.textContent = `Sheet: ${state.updateLabel}`;
    }
  } else {
    ui.footerUpdate.textContent = 'Sheet: no update label found';
  }

  if (!renderedOnce) {
    renderedOnce = true;
    requestAnimationFrame(() => api.rendered());
  }
}

function applyTick(tick) {
  if (!state) return;
  state = {
    ...state,
    now: tick.now,
    shift: tick.shift,
    breaks: tick.breaks,
    badge: tick.badge,
    streak: tick.streak,
    percentile: tick.percentile,
    lock: tick.lock,
    own: tick.own,
    supported: tick.supported,
    threshold: tick.threshold
  };
  renderLive();
  // renderLive repaints state markers; keep the stale gate on top of it.
  renderStale();
}

/* ---------------------------------------------------------------- copy */

const copyTimers = new WeakMap();

function flashCopy(button, text, ok) {
  const existing = copyTimers.get(button);
  if (existing) clearTimeout(existing);
  button.textContent = text;
  button.classList.toggle('copied', Boolean(ok));
  button.classList.toggle('empty', !ok);
  const timer = setTimeout(() => {
    button.textContent = 'Copy';
    button.classList.remove('copied', 'empty');
  }, 1600);
  copyTimers.set(button, timer);
}

async function copyNumber(which) {
  const input = which === 'own' ? ui.ownId : ui.supporterId;
  const button = which === 'own' ? ui.ownCopy : ui.supporterCopy;
  const raw = (input.value || '').trim();
  if (!raw) {
    flashCopy(button, 'No number', false);
    return;
  }
  const result = await api.copyText(raw);
  if (result && result.copied) {
    flashCopy(button, 'Copied ✓', true);
    ui.status.textContent = `Copied agent number ${raw} to the clipboard`;
    ui.status.classList.remove('error');
  } else {
    flashCopy(button, 'Failed', false);
  }
}

/* ---------------------------------------------------------------- actions */

async function saveSettings(patch) {
  render(await api.saveSettings(patch));
}

async function pickSupporter(agent) {
  const outcome = await api.saveSettings({ supportedAgentId: String(agent.id) });
  render(outcome);
  sounds.tap();
  ui.status.textContent = `Supporter set to ${agent.name} (${agent.id}) — press Unlock offers on the dashboard.`;
  ui.status.classList.remove('error');
  showView('dashboard');
  ui.unlockBtn.classList.add('pop');
  setTimeout(() => ui.unlockBtn.classList.remove('pop'), 400);
}

/* ---------------------------------------------------------------- events */

ui.ownCopy.addEventListener('click', () => copyNumber('own'));
// The supporter card no longer carries a Copy button: nothing to attach to.
if (ui.supporterCopy) ui.supporterCopy.addEventListener('click', () => copyNumber('supporter'));

ui.ownId.addEventListener('change', () => saveSettings({ ownAgentId: ui.ownId.value.trim() }));
const lookUp = async () => {
  const value = String(ui.gateNumber.value || '').trim();
  if (!value) {
    ui.gateError.classList.remove('hidden');
    ui.gateError.textContent = 'Type your agent number first.';
    return;
  }
  ui.gateError.classList.add('hidden');

  const lookupLine = el('lookup-line');
  const lookupTimer = setTimeout(() => {
    if (lookupLine) lookupLine.classList.remove('hidden');
  }, 150);
  const clearLookup = () => {
    clearTimeout(lookupTimer);
    if (lookupLine) lookupLine.classList.add('hidden');
  };
  setTimeout(clearLookup, 2500);

  // A number can be on more than one campaign. Identity is the pair, so ask which
  // campaign before confirming, but only when the sheet actually has two.
  const matches = (state && state.agents ? state.agents : []).filter((agent) => String(agent.id) === value);
  const campaigns = [...new Set(matches.map((agent) => String(agent.campaign || '')).filter(Boolean))];
  if (campaigns.length > 1) {
    ui.gateCampaign.classList.remove('hidden');
    ui.gateCampaignOptions.textContent = '';
    campaigns.forEach((campaign) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn gate-campaign-option';
      button.textContent = `Campaign ${campaign}`;
      button.addEventListener('click', async () => {
        const picked = matches.find((agent) => String(agent.campaign) === campaign);
        ui.gateCampaign.classList.add('hidden');
        sessionConfirmedId = value;
        render(await api.confirmIdentity(value, picked ? picked.name : '', campaign));
        if (api.refresh) api.refresh().then((next) => next && render(next)).catch(() => {});
      });
      ui.gateCampaignOptions.append(button);
    });
    return;
  }
  if (ui.gateCampaign) ui.gateCampaign.classList.add('hidden');

  // Already have the name for this number: ask him to confirm it, as before.
  if (state && state.own && state.own.id === value) {
    await saveSettings({ ownAgentId: value });
    return;
  }

  // No name yet (sheet down, slow, or number absent): let him in now. The name is
  // confirmed whenever the sheet answers, and the card says it is not confirmed yet.
  sessionConfirmedId = value;
  render(await api.confirmIdentity(value, ''));
  if (api.refresh) {
    api
      .refresh()
      .then((next) => {
        if (next) render(next);
      })
      .catch(() => {});
  }
};

ui.gateLookup.addEventListener('click', lookUp);
ui.gateNumber.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') lookUp();
});
ui.gateYes.addEventListener('click', async () => {
  const id = String(state.settings.ownAgentId || '');
  if (!state.own || state.own.id !== id) return;
  sessionConfirmedId = id;
  render(await api.confirmIdentity(id, state.own.name));
});
const continueWithoutSheet = async () => {
  const id = String(ui.gateNumber.value || '').trim();
  if (!id) {
    ui.gateError.classList.remove('hidden');
    ui.gateError.textContent = 'Type your agent number first.';
    return;
  }
  sessionConfirmedId = id;
  const known = state && state.own && state.own.id === id ? state.own.name : '';
  render(await api.confirmIdentity(id, known));
};
ui.gateContinue.addEventListener('click', continueWithoutSheet);
ui.gateNumber.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') continueWithoutSheet();
});
ui.gateNo.addEventListener('click', () => {
  ui.gateNumber.focus();
  if (ui.gateNumber.select) ui.gateNumber.select();
});
ui.switchUser.addEventListener('click', () => {
  sessionConfirmedId = null;
  saveSettings({ ownAgentId: '', ownAgentConfirmedId: '', ownAgentConfirmedName: '' });
  ui.gateNumber.value = '';
  ui.gateNumber.focus();
});

ui.identityYes.addEventListener('click', () => {
  const id = String(state.settings.ownAgentId || '');
  if (!state.own || state.own.id !== id) return;
  saveSettings({ ownAgentConfirmedId: id, ownAgentConfirmedName: state.own.name });
});
ui.identityNo.addEventListener('click', () => {
  ui.ownId.focus();
  if (ui.ownId.select) ui.ownId.select();
});
ui.supporterId.addEventListener('change', () => saveSettings({ supportedAgentId: ui.supporterId.value.trim() }));
ui.ownId.addEventListener('keydown', (event) => { if (event.key === 'Enter') ui.ownId.blur(); });
ui.supporterId.addEventListener('keydown', (event) => { if (event.key === 'Enter') ui.supporterId.blur(); });

ui.unlockBtn.addEventListener('click', async () => {
  const number = (ui.supporterId.value || '').trim();
  ui.unlockBtn.disabled = true;
  try {
    const outcome = await api.unlockSupporter(number);
    render(outcome.state);
    if (outcome.result && outcome.result.ok) {
      sounds.unlock();
      toast({ title: 'Offers unlocked', body: 'You can take offers for this agent now.', tone: 'good' });
      ui.offersGrid.classList.add('flash-gold');
      setTimeout(() => ui.offersGrid.classList.remove('flash-gold'), 1200);
    } else {
      sounds.error();
      const why = (outcome.result && outcome.result.message) || 'That number cannot be used to unlock offers.';
      toast({ title: 'Unlock rejected', body: why, tone: 'error' });
    }
  } finally {
    ui.unlockBtn.disabled = false;
  }
});

ui.offersLockBtn.addEventListener('click', () => {
  showView('dashboard');
  ui.supporterId.focus();
  ui.supporterId.select();
});

ui.clientName.addEventListener('input', () => {
  clientName = ui.clientName.value;
  updateGridState();
});

ui.finishExport.addEventListener('click', async () => {
  // The completion export: the clients worked for this supported agent, their offers,
  // and the times (Clients + Offers + Summary sheets).
  const result = await api.exportCompletion();
  if (result && result.saved) {
    ui.status.textContent = `Report exported: ${result.rows} client${result.rows === 1 ? '' : 's'} for ${result.supporter} → ${result.path}`;
    ui.status.classList.remove('error');
  } else if (result && result.error) {
    ui.status.textContent = `Export failed: ${result.error}`;
    ui.status.classList.add('error');
  }
});

/*
 * Submit on the Offers tab: the client name plus the offers ticked as done go
 * straight into the Log. No retyping, and the same row the Log tab would build.
 */
if (ui.offersSubmit) {
  ui.offersSubmit.addEventListener('click', async () => {
    const name = (ui.clientName.value || '').trim();
    const ticked = Object.keys(ticks).filter((id) => ticks[id] === 'done');
    if (!name) {
      sounds.error();
      toast({ title: 'Add the client first', body: 'Type the customer name above the offers.', tone: 'error' });
      ui.clientName.focus();
      return;
    }
    if (ticked.length === 0) {
      sounds.error();
      toast({ title: 'No offers ticked', body: 'Tick at least one offer as done before submitting.', tone: 'error' });
      return;
    }
    const outcome = await api.addLogEntry({
      customerName: name,
      phone: '',
      custom: 0,
      notes: '',
      ticked
    });
    if (outcome && outcome.error) {
      sounds.error();
      toast({ title: 'Not added', body: outcome.error, tone: 'error' });
      return;
    }
    Object.keys(ticks).forEach((id) => delete ticks[id]);
    ui.clientName.value = '';
    clientName = '';
    updateGridState();
    render(outcome.state);
    sounds.unlock();
    toast({
      title: 'Added to the Log',
      body: `${name} with ${ticked.length} offer${ticked.length === 1 ? '' : 's'}.`,
      tone: 'good'
    });
    ui.status.textContent = `${name} added to the log`;
  });
}

ui.logAdd.addEventListener('click', async () => {
  const outcome = await api.addLogEntry({
    customerName: ui.logName.value,
    phone: ui.logPhone.value,
    custom: ui.logCustom.value,
    notes: ui.logNotes.value,
    ticked: tickedOffers()
  });
  if (outcome.error) {
    ui.status.textContent = outcome.error;
    ui.status.classList.add('error');
    return;
  }
  ui.logName.value = '';
  ui.logPhone.value = '';
  ui.logCustom.value = '';
  ui.logNotes.value = '';
  ui.logOffers.querySelectorAll('input[type="checkbox"]').forEach((box) => {
    box.checked = false;
    box.closest('.check-chip').classList.remove('on');
  });
  render(outcome.state);
  renderEntryTotals();
  ui.status.textContent = 'Client added to the log';
  ui.status.classList.remove('error');
});

ui.exportReport.addEventListener('click', async () => {
  const result = await api.exportReport();
  if (result && result.saved) {
    ui.status.textContent = `Report exported (${result.rows} client rows) → ${result.path}`;
    ui.status.classList.remove('error');
  } else if (result && result.error) {
    ui.status.textContent = `Report failed: ${result.error}`;
    ui.status.classList.add('error');
  }
});

document.querySelectorAll('.sound-test-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const cue = button.getAttribute('data-cue');
    const played = playSoundForced(cue);
    const note = document.getElementById('sound-test-note');
    if (note) {
      const state = soundMuted() ? 'sounds are switched off in Settings' : `volume ${Math.round((state_volume() || 0) * 100)}%`;
      note.textContent = played ? `Played ${button.textContent} — ${state}.` : `Could not play ${button.textContent}.`;
    }
  });
});

function state_volume() {
  return state && state.settings && typeof state.settings.soundVolume === 'number' ? state.settings.soundVolume : 0.5;
}

/* ---- the working draft: a restart must not lose a half-typed client ---- */
function draftFromForm() {
  const ticked = [...document.querySelectorAll('.check-chip.on')]
    .map((node) => {
      const box = node.querySelector('input[data-offer-id]');
      return box ? box.dataset.offerId : null;
    })
    .filter(Boolean);
  const draft = {
    name: (ui.logName && ui.logName.value) || '',
    phone: (ui.logPhone && ui.logPhone.value) || '',
    custom: (ui.logCustom && ui.logCustom.value) || '',
    notes: (ui.logNotes && ui.logNotes.value) || '',
    ticked,
    at: new Date().toISOString()
  };
  const empty = !draft.name && !draft.phone && !draft.custom && !draft.notes && !draft.ticked.length;
  return empty ? null : draft;
}

let draftTimer = null;
function saveDraftSoon() {
  if (draftTimer) clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    const draft = draftFromForm();
    api.saveSettings({ draft }).catch(() => {});
  }, 400);
}

function restoreDraft() {
  const draft = state && state.settings && state.settings.draft;
  if (!draft) return;
  if (ui.logName && !ui.logName.value) ui.logName.value = draft.name || '';
  if (ui.logPhone && !ui.logPhone.value) ui.logPhone.value = draft.phone || '';
  if (ui.logCustom && !ui.logCustom.value) ui.logCustom.value = draft.custom || '';
  if (ui.logNotes && !ui.logNotes.value) ui.logNotes.value = draft.notes || '';
  (draft.ticked || []).forEach((id) => {
    const box = document.querySelector(`input[data-offer-id="${id}"]`);
    if (box && !box.checked) {
      box.checked = true;
      const chip = box.closest('.check-chip');
      if (chip) chip.classList.add('on');
    }
  });
  if (ui.logOffers && (draft.ticked || []).length) renderEntryTotals();
  if (draft.name || draft.ticked.length) {
    ui.status.textContent = 'Unsaved client restored from your last session';
    ui.status.classList.remove('error');
  }
}

[ui.logName, ui.logPhone, ui.logCustom, ui.logNotes].forEach((node) => {
  if (node) node.addEventListener('input', saveDraftSoon);
});
document.addEventListener('click', (event) => {
  if (event.target.closest('.check-chip')) saveDraftSoon();
});

ui.exportWorkbook.addEventListener('click', async () => {
  const result = await api.exportExcel();
  if (result && result.saved) {
    ui.status.textContent = `Exported ${result.rows} agents and ${result.logRows || 0} log rows → ${result.path}`;
    ui.status.classList.remove('error');
  } else if (result && result.error) {
    ui.status.textContent = `Export failed: ${result.error}`;
    ui.status.classList.add('error');
  }
});

ui.logRows.addEventListener('click', async (event) => {
  const button = event.target.closest('.row-delete');
  if (!button) return;
  render((await api.deleteLogEntry(button.dataset.rowId)).state);
});

ui.rows.addEventListener('click', (event) => {
  const row = event.target.closest('tr[data-agent-id]');
  if (!row) return;
  const agent = (state.agents || []).find((a) => String(a.id) === row.dataset.agentId);
  if (agent) pickSupporter(agent);
});

Object.keys(ui.tabs).forEach((key) => {
  ui.tabs[key].addEventListener('click', () => {
    showView(key);
    if (key === 'achievements') {
      newAchievementsSeen = true;
      if (ui.achievementsDot) ui.achievementsDot.classList.add('hidden');
    }
  });
});

const updateLogLink = document.getElementById('update-log-link');
if (updateLogLink && api.openUpdateLog) {
  updateLogLink.addEventListener('click', (event) => {
    event.preventDefault();
    api.openUpdateLog();
  });
}

const updateCheck = document.getElementById('update-check');
if (updateCheck) {
  updateCheck.addEventListener('click', async () => {
    updateCheck.disabled = true;
    const badge = document.getElementById('update-badge');
    if (badge) badge.textContent = 'Checking for updates…';
    try {
      const result = await api.checkUpdates();
      if (result) renderUpdateBadge(result);
      const status = result && result.status;
      if (status === 'ready') {
        toast({ title: 'Update ready', body: `Version ${result.version} is downloaded. Click the chip to restart.`, tone: 'good', ttl: 8000 });
      } else if (status === 'current') {
        toast({ title: 'Up to date', body: 'You are on the newest version.', tone: 'good' });
      } else if (status === 'error') {
        toast({ title: 'Check failed', body: (result && result.message) || 'The update server could not be reached.', tone: 'error' });
      }
    } finally {
      updateCheck.disabled = false;
    }
  });
}

const updateBadge = document.getElementById('update-badge');
if (updateBadge) {
  updateBadge.addEventListener('click', async () => {
    const info = (state && state.updater) || {};
    if (info.status !== 'ready') return;
    await api.installUpdate();
  });
}
if (api.onUpdateStatus) api.onUpdateStatus((payload) => renderUpdateBadge(payload));

ui.soundToggle.addEventListener('click', () => {
  if (!state) return;
  saveSettings({ soundEnabled: state.settings.soundEnabled === false });
});

ui.floatToggle?.addEventListener('click', async () => {
  const on = Boolean(state && state.settings && state.settings.overlayOpen);
  if (on && api.hideOverlay) await api.hideOverlay();
  if (!on && api.showOverlay) await api.showOverlay();
  render(await api.getState());
});

ui.refreshBtn.addEventListener('click', async () => {
  ui.refreshBtn.disabled = true;
  ui.status.textContent = 'Refreshing…';
  startRefreshLine();
  try {
    render(await api.refresh());
  } finally {
    finishRefreshLine();
    ui.refreshBtn.disabled = false;
  }
});

api.onState((next) => render(next));
wireSettings();
api.onTick((tick) => applyTick(tick));

api.onAlarm((payload) => {
  sounds.target();
  ui.status.textContent = `${payload.agentName} just crossed $${payload.threshold} (${money(payload.revenue)})`;
});

api.onTargetCrossed((payload) => {
  sounds.target();
  ui.shiftPhase.classList.add('flash-gold');
  setTimeout(() => ui.shiftPhase.classList.remove('flash-gold'), 2800);
  ui.status.textContent = `You crossed $${payload.threshold} at ${money(payload.revenue)} — badge time depends on login hours.`;
});

api.onLockUnlocked(() => sounds.target());

api.onUpdateStatus((info) => {
  renderUpdateBadge(info);
  if (info && info.status === 'ready') {
    toast({
      title: `Update ready${info.version ? ` (v${info.version})` : ''}`,
      body: 'Restart to apply it. If you do not, it installs the next time you quit.',
      tone: 'good',
      ttl: 12000
    });
  }
});

api.onAchievementUnlocked((payload) => showAchievementUnlock((payload && payload.items) || []));

// Demo hook: fire one unlock without waiting for a real rescue.
window.__taskSupportDemoUnlock = () =>
  showAchievementUnlock([
    { id: 'rescuer', name: 'Rescuer', rule: '5 rescues', cue: 'rankUp2' },
    { id: 'saved-one', name: 'Saved one', rule: '1 rescue', cue: 'target' }
  ]);

api.onRiskEvent((events) => {
  (events || []).forEach((event) => {
    if (event.type === 'entered') {
      showRiskPopup(event);
    } else if (event.type === 'rescued') {
      // The popup, if open, resolves in place instead of a second object appearing.
      hideRiskPopup();
      showRescueMoment(event);
    } else if (event.type === 'cleared') {
      showClearedNote(event);
    }
  });
});

api.onRankChanged((move) => {
  if (!move || !move.cue) return;
  playSound(move.cue);
  const chip = ui.rankChip;
  if (chip && move.to != null) {
    const of = (state.rank && state.rank.of) || '—';
    const from = move.from == null ? move.to : move.from;
    const started = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - started) / 320);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(from + (move.to - from) * eased);
      chip.textContent = `Rank ${value} of ${of}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    chip.classList.remove('rank-up', 'rank-down');
    chip.classList.add(move.direction === 'down' ? 'rank-down' : 'rank-up');
    setTimeout(() => chip.classList.remove('rank-up', 'rank-down'), 1600);
  }
  // The number moves with the sound, not before or after it.
  if (ui.ownProfitNumber) animateNumber(ui.ownProfitNumber, Number(state.own && state.own.profit) || 0);
});

if (api.onBreakSoon) {
  api.onBreakSoon((payload) => {
    sounds.breakSoon();
    toast({
      title: `${payload.label} in ${payload.minutesUntilDue} min`,
      body: `${payload.label} at ${payload.time} - ${payload.length}.`,
      tone: 'warn',
      ttl: 8000
    });
    ui.status.textContent = `${payload.label} in ${payload.minutesUntilDue} min`;
  });
}

if (api.onSheetStale) {
  api.onSheetStale((payload) => {
    sounds.error();
    toast({
      title: 'Sheet has not updated',
      body: `The sheet's own stamp is ${payload.minutesSince} minutes old. The floor numbers may be stale.`,
      tone: 'warn',
      ttl: 9000
    });
  });
}

api.onBreakDue((payload) => {
  sounds.breakDue();
  ui.status.textContent = payload.minutesUntilDue <= 0
    ? `${payload.label} is due now`
    : `${payload.label} due in ${payload.minutesUntilDue} min`;
});

if (api.onSupporterNear) {
  api.onSupporterNear((payload) => {
    sounds.near();
    ui.status.textContent = `${payload.agentName} is ${money(payload.remaining)} from the target`;
  });
}
if (api.onSupporterCrossed) {
  api.onSupporterCrossed((payload) => {
    sounds.target();
    ui.status.textContent = `${payload.agentName} crossed $50 — ${money(payload.revenue)}`;
  });
}

/* Logo drop-in: the logo replaces the wordmark when src/renderer/assets/logo.png exists.
   Checked on load, on error, and once immediately: a local image can finish loading
   before these listeners are attached, and the header must not show both. */
function applyBrandLogo() {
  const loaded = ui.brandLogo.complete && ui.brandLogo.naturalWidth > 0;
  ui.brandLogo.hidden = !loaded;
  ui.brandWordmark.hidden = loaded;
}
ui.brandLogo.addEventListener('load', applyBrandLogo);
ui.brandLogo.addEventListener('error', applyBrandLogo);
applyBrandLogo();

(async function init() {
  render(await api.getState());
})();

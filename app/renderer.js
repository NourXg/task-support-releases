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
    daily: el('tab-daily'),
    breaks: el('tab-breaks'),
    floor: el('tab-floor'),
    ledger: el('tab-ledger'),
    achievements: el('tab-achievements'),
    rank: el('tab-rank'),
    rebuttals: el('tab-rebuttals'),
    support: el('tab-support'),
    settings: el('tab-settings')
  },
  views: {
    dashboard: el('view-dashboard'),
    offers: el('view-offers'),
    log: el('view-log'),
    daily: el('view-daily'),
    breaks: el('view-breaks'),
    floor: el('view-floor'),
    ledger: el('view-ledger'),
    achievements: el('view-achievements'),
    rank: el('view-rank'),
    rebuttals: el('view-rebuttals'),
    support: el('view-support'),
    settings: el('view-settings'),
    profile: el('view-profile')
  },
  openProfile: el('open-profile'),
  profileBack: el('profile-back'),
  profileName: el('profile-name'),
  profileMeta: el('profile-meta'),
  profileHours: el('profile-hours'),
  profileIncome: el('profile-income'),
  profileDays: el('profile-days'),
  profileBands: el('profile-bands'),
  profileRows: el('profile-rows'),
  profileEmpty: el('profile-empty'),
  profileBoardRows: el('profile-board-rows'),
  profileBoardEmpty: el('profile-board-empty'),
  profileBoardTitle: el('profile-board-title'),
  profileBoardCycle: el('profile-board-cycle'),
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
  dataRecovery: el('data-recovery'),
  dataRecoveryDetail: el('data-recovery-detail'),
  identityGate: el('identity-gate'),
  gateNumber: el('gate-number'),
  gateAccount: el('gate-account'),
  gateLookup: el('gate-lookup'),
  gateResult: el('gate-result'),
  gateName: el('gate-name'),
  gateYes: el('gate-yes'),
  historyStore: el('set-history-store'),
  historyPass: el('history-pass'),
  historyExport: el('history-export'),
  historyRestore: el('history-restore'),
  historyNote: el('history-note'),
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
  ledgerBody: el('ledger-body'),
  ledgerCycle: el('ledger-cycle'),
  ledgerSelect: el('ledger-campaign'),
  chatCard: el('chat-card'),
  chatLog: el('chat-log'),
  chatEmpty: el('chat-empty'),
  chatText: el('chat-text'),
  chatSend: el('chat-send'),
  chatClear: el('chat-clear'),
  chatMeta: el('chat-meta'),
  chatUnread: el('chat-unread'),
  chatNote: el('chat-note'),
  chatDiag: el('chat-diag'),
  chatDot: el('chat-dot'),
  floorSortRank: el('floor-sort-rank'),
  floorSortSheet: el('floor-sort-sheet'),
  dailyDay: el('daily-day'),
  dailyCreditedMoney: el('daily-credited-money'),
  dailyCreditedNote: el('daily-credited-note'),
  dailyLoggedMoney: el('daily-logged-money'),
  dailyLoggedNote: el('daily-logged-note'),
  dailyMatched: el('daily-matched'),
  dailyMatchedNote: el('daily-matched-note'),
  dailySource: el('daily-source'),
  dailyCreditedBody: el('daily-credited-body'),
  dailyCreditedHead: el('daily-credited-head'),
  dailyCreditedEmpty: el('daily-credited-empty'),
  dailyLoggedBody: el('daily-logged-body'),
  dailyLoggedHead: el('daily-logged-head'),
  dailyLoggedEmpty: el('daily-logged-empty'),
  switchUser: el('set-switch-user'),
  shiftPhase: el('shift-phase'),
  shiftClockHm: el('shift-clock-hm'),
  shiftClockTitle: el('shift-clock-title'),
  shiftClockSec: el('shift-clock-sec'),
  shiftClockNote: el('shift-clock-note'),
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
  ownMonth: el('own-month'),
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
  coachTitle: el('coach-title'),
  coachWindow: el('coach-window'),
  coachSuggestions: el('coach-suggestions'),
  coachNote: el('coach-note'),
  editCancel: el('edit-cancel'),
  offersSupporter: el('offers-supporter'),
  offersGrid: el('offers-grid'),
  offersMeta: el('offers-meta'),
  xpTitle: el('xp-title'),
  xpValue: el('xp-value'),
  xpFill: el('xp-fill'),
  xpCount: el('xp-count'),
  xpNote: el('xp-note'),
  finishExport: el('finish-export'),

  clientPhone: el('client-phone'),
  clientCustom: el('client-custom'),
  clientNotes: el('client-notes'),
  logRows: el('log-rows'),
  bandTodayMoney: el('band-today-money'),
  bandTodayCount: el('band-today-count'),
  bandTomorrowMoney: el('band-tomorrow-money'),
  bandTomorrowCount: el('band-tomorrow-count'),
  bandLaterMoney: el('band-later-money'),
  bandLaterCount: el('band-later-count'),
  bandCustomMoney: el('band-custom-money'),
  bandCustomCount: el('band-custom-count'),
  bandSupport: el('band-support'),
  bandNote: el('band-note'),
  sessionTitle: el('session-title'),
  sessionCopy: el('session-copy'),
  sessionSignOut: el('session-signout'),
  gsClientId: el('gs-client-id'),
  gsClientSecret: el('gs-client-secret'),
  gsSheet: el('gs-sheet'),
  gsSecretShow: el('gs-secret-show'),
  gsState: el('gs-state'),
  gsSignIn: el('gs-signin'),
  setRebLink: el('set-reb-link'),
  exportWorkbook: el('export-workbook'),
  exportReport: el('export-report'),
  unlockLog: el('unlock-log'),
  rankChip: el('rank-chip'),
  gateContinue: el('gate-continue'),
  logMeta: el('log-meta'),
  logDay: el('log-day'),
  bandCaption: el('band-caption'),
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
  radarMeta: el('radar-meta'),
  radarFigures: el('radar-figures'),
  radarNote: el('radar-note'),
  radarList: el('radar-list'),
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
// What he records about an offer while he is on the call: whether the team leader
// asked for money on it, and how many calls it took. Kept per offer, and written
// with the tick into the Log.
let records = {}; // offerId -> { tlAsked, tlAmount, calls }
// Which submitted row is being changed, if any. Empty means the Offers tab is
// filling a new row.
let editingRowId = '';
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
    // 12-hour, from the app's one formatter, so no screen can drift to 24-hour.
    return window.taskSupport.formatClock(iso) || '—';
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

/* A break time is stored on the settings clock as "18:00" and said the way a
   person says it: 6:00 PM. The app never shows 24-hour time to anyone. */
function clockFromText(text) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(text == null ? '' : text).trim());
  if (!m) return String(text == null || text === '' ? '—' : text);
  const minutes = m[2];
  const hour = Number(m[1]) % 12 || 12;
  return `${hour}:${minutes} ${Number(m[1]) >= 12 ? 'PM' : 'AM'}`;
}

/* Minutes from the 4:00 PM start to the moment the target was first read at or
   above it. Worked out from the record's own shift date, not from a stored
   number: an older record written before the shift-day boundary was fixed holds
   a 0 that was never true. */
function minutesToTarget(record) {
  if (!record) return null;
  const at = record.at ? new Date(record.at) : null;
  if (!at || Number.isNaN(at.getTime())) {
    return record.minutes == null ? null : Number(record.minutes);
  }
  const start = record.shiftDate ? new Date(`${record.shiftDate}T16:00:00`) : new Date(at);
  if (!record.shiftDate) {
    start.setHours(16, 0, 0, 0);
    if (at.getHours() < 16) start.setDate(start.getDate() - 1);
  }
  const minutes = Math.round((at - start) / 60000);
  if (Number.isFinite(minutes) && minutes >= 0) return minutes;
  return record.minutes == null ? null : Number(record.minutes);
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
  /* White is not in this build: its inputs and its pale figures were still
     unreadable on a white page when it went to press, so the picker does not
     offer it and a profile that had it stored falls back to Tanis rather than
     opening on a skin with no rules behind it. */
  const next = !theme || theme === 'white' ? 'tanis' : theme;
  document.body.dataset.theme = next;
  // The logo has a light and a dark variant; use the right one instead of recolouring.
  if (ui.brandLogo) {
    const file = next === 'white' ? 'assets/logo-report.png' : 'assets/logo.png';
    if (!ui.brandLogo.src.endsWith(file)) ui.brandLogo.src = file;
  }
}

/*
 * The data file came back from its backup.
 *
 * The save that was interrupted is the only thing that can be missing, and the app
 * says which file it was, so a shift that looks shorter than it was has a reason on
 * screen instead of looking like the app lost it quietly.
 */
const RECOVERY_TEXT = {
  'damaged-file': (file, from) =>
    `${file} could not be read on this launch, so the app put back the copy saved beside it (${from}) and repaired the file. Nothing older than the last save is missing.`,
  'interrupted-save': (file, from) =>
    `A save was cut off before it finished. ${file} was restored from ${from}, so everything up to that save is here.`,
  'no-copy-left': (file) =>
    `${file} and the copy beside it could not be read, so the app started from its defaults. The last backup in Documents\\Task Support backups can be restored from Settings.`
};

function renderDataSafety() {
  if (!ui.dataRecovery) return;
  const report = (state && state.dataSafety) || [];
  const rows = Array.isArray(report) ? report : [report];
  if (!rows.length) {
    ui.dataRecovery.classList.add('hidden');
    return;
  }
  const worst = rows.find((row) => row && row.reason === 'no-copy-left') || rows[0] || {};
  const say = RECOVERY_TEXT[worst.reason] || RECOVERY_TEXT['damaged-file'];
  const title = document.getElementById('data-recovery-title');
  if (title) {
    title.textContent = worst.reason === 'no-copy-left' ? 'Your data file could not be read' : 'Your data file was repaired';
  }
  if (ui.dataRecoveryDetail) ui.dataRecoveryDetail.textContent = say(worst.file || 'settings.json', worst.from || 'settings.json.bak');
  ui.dataRecovery.classList.remove('hidden');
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
    // Whose fault it is matters: a sheet that has not published since before this
    // shift started is not a fault on this machine, and saying so stops a stale read
    // looking like something the agent has to fix.
    const shiftStart = state && state.shift && state.shift.start ? new Date(state.shift.start) : null;
    const stampedAt = fresh && fresh.at ? new Date(fresh.at) : null;
    const sheetBehind =
      Boolean(shiftStart && stampedAt && !Number.isNaN(shiftStart.getTime()) && !Number.isNaN(stampedAt.getTime())) &&
      stampedAt < shiftStart;
    detail.textContent = sheetBehind
      ? `The sheet itself has not published a new update since ${fresh.label}, before this shift started. Nothing on this machine is wrong: everything below is the last update the sheet published.`
      : `The sheet's own stamp is ${duration(fresh.minutesSince)} old (${fresh.label}). Treat every figure below as history, not as this shift.`;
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

  const signedIn = Boolean(state.session && state.session.signedIn);
  const id = String(state.settings.ownAgentId || '');
  const own = state.own;
  const typed = document.activeElement === ui.gateNumber;
  if (!typed) ui.gateNumber.value = id;

  // Which Google account this number will be locked to, so it is never a mystery
  // which Gmail is about to become this agent.
  if (ui.gateAccount) {
    const email = (state.session && state.session.email) || '';
    ui.gateAccount.classList.toggle('hidden', !signedIn || !email);
    ui.gateAccount.textContent = signedIn && email ? `Signing in as ${email}` : '';
  }
  // Signed in, the sheet is the only way through: no Continue, no unconfirmed number.
  if (ui.gateContinue) ui.gateContinue.classList.toggle('hidden', signedIn);

  // A number the sheet does not carry tonight can still be confirmed when this
  // machine has seen it before: the name then comes from history, and the card says
  // so. That is the only way through without a row on tonight's sheet.
  const historyKnown = state.ownHistory && state.ownHistory.seen && String(state.ownHistory.id) === String(id) ? state.ownHistory : null;
  const found = Boolean(own && own.id === id) || Boolean(pendingBind);
  ui.gateResult.classList.toggle('hidden', !found && !historyKnown);
  if (found) {
    const shown = own && own.id === id ? { id, name: own.name } : pendingBind;
    ui.gateName.textContent = `The sheet says ${shown.id} is ${shown.name}.`;
    if (ui.gateNumber && !typed && !String(ui.gateNumber.value || '').trim()) ui.gateNumber.value = shown.id;
    if (signedIn) scheduleAutoSignIn(shown.id, shown.name);
  } else if (historyKnown) {
    ui.gateName.textContent = `The sheet does not carry ${id} tonight. This machine last saw it as ${historyKnown.name || 'an agent'}${historyKnown.lastDay ? ` on ${historyKnown.lastDay}` : ''}.`;
    if (ui.gateNumber && !typed && !String(ui.gateNumber.value || '').trim()) ui.gateNumber.value = id;
  }

  const loading = Boolean(state.loading);
  const failed = Boolean(state.error) && !loading;
  const sheetDown = Boolean(id) && !found && !loading && (failed || (!(state.agents || []).length && Boolean(state.error)));

  ui.gateError.classList.toggle('hidden', !sheetDown && !loading);
  if (loading) ui.gateError.textContent = signedIn ? 'Reading the sheet…' : 'Checking the sheet…';
  else if (sheetDown) {
    ui.gateError.textContent = signedIn
      ? `The sheet could not be read just now (${state.error}). Try again in a moment.`
      : `The sheet is unavailable right now (${state.error}). You can continue and your name will confirm as soon as it answers.`;
  }

  const missing = Boolean(id) && !found && !loading && !sheetDown && !state.error;
  const known = state.ownHistory && state.ownHistory.seen && String(state.ownHistory.id) === String(id) ? state.ownHistory : null;
  if (missing && !known) {
    ui.gateError.classList.remove('hidden');
    ui.gateError.textContent = known
      ? `The sheet does not carry ${id} tonight. This machine has seen that number before${known.name ? ` as ${known.name}` : ''}${known.lastDay ? `, last on ${known.lastDay}` : ''}. You can continue and the card will show what it has, marked as history.`
      : `${id} is not on tonight's sheet. Check the number and try again.`;
  }
}

function renderSettings() {
  const agentModeBox = el('set-agent-mode');
  if (agentModeBox && state && state.settings) {
    const on = Boolean(state.settings.agentMode);
    agentModeBox.checked = on;
    const stateLabel = document.getElementById('set-agent-mode-state');
    if (stateLabel) {
      stateLabel.textContent = on ? 'On' : 'Off';
      stateLabel.classList.toggle('on', on);
    }
  }
  const trialBox = el('set-trial');
  if (trialBox) trialBox.checked = Boolean(state && state.settings && state.settings.trial);
  const s = (state && state.settings) || {};
  const set = (id, value) => {
    const node = document.getElementById(id);
    if (node && value !== undefined && value !== null) node.value = value;
  };
  set('set-theme', s.theme || 'tanis');
  set('set-sound', s.soundEnabled === false ? 'off' : 'on');
  set('set-volume', Math.round((typeof s.soundVolume === 'number' ? s.soundVolume : 0.5) * 100));
  set('set-notifications', s.notificationsEnabled === false ? 'off' : 'on');
  set('set-own', s.ownAgentId || '');
  // The head figure: the number this machine is set to. Not bound, not signed in -
  // just what the app will use, which is the fact the rest of the page is about.
  if (el('set-agent-fig')) {
    const own = String(s.ownAgentId || '').trim();
    el('set-agent-fig').textContent = own || 'not set';
    el('set-agent-fig').classList.toggle('is-word', !own);
  }
  set('set-supporter', s.supportedAgentId || '');
  if (ui.setRebLink) set('set-reb-link', s.rebuttalsSheetUrl || '');
  set('set-shift', s.shiftStart || '16:00');
  set('set-export', s.exportDir || '');
  set('set-clock-window', s.clockWindowOpen ? 'on' : 'off');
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
  const trialBox = el('set-trial');
  if (trialBox) {
    trialBox.addEventListener('change', async () => {
      const on = Boolean(trialBox.checked);
      await saveSettings({ trial: on });
      toast({
        title: on ? 'Trial mode on' : 'Trial mode off',
        body: on
          ? 'The app now runs on dummy numbers. Nothing here is the company sheet.'
          : 'Back on the real sheet. It refreshes on its own.',
        tone: on ? 'error' : 'good'
      });
    });
  }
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
  // Agent mode is one control with two states, not a list: a checkbox the person
  // clicks, saved the moment it changes. The strip above the page is the other way
  // out of it, and it is there on every tab rather than only on the Dashboard.
  const agentStripExit = document.getElementById('agent-strip-exit');
  if (agentStripExit) {
    agentStripExit.addEventListener('click', async () => {
      const outcome = await saveSettings({ agentMode: false });
      if (outcome) render(outcome);
    });
  }
  const agentModeToggle = document.getElementById('set-agent-mode');
  if (agentModeToggle) {
    agentModeToggle.addEventListener('change', async () => {
      const outcome = await saveSettings({ agentMode: agentModeToggle.checked });
      if (outcome) render(outcome);
    });
  }
  const overlaySelect = document.getElementById('set-overlay');
  if (overlaySelect) {
    overlaySelect.addEventListener('change', async () => {
      if (overlaySelect.value === 'on' && api.showOverlay) await api.showOverlay();
      if (overlaySelect.value === 'off' && api.hideOverlay) await api.hideOverlay();
    });
  }
  /* ------------------------------------------------------------- the clocks

     Cairo is where he is; US Eastern is the clock the shift itself runs on - the
     sheet stamps Eastern and a US shift starts and ends on it, so an agent in
     Cairo reading 11 PM needs to see that the floor is still at 4 PM. The two
     dates can differ (Eastern is 7 hours behind), so the Eastern day is shown
     only when it is not Cairo's day. */
  const CLOCK_TZ = { cairo: 'Africa/Cairo', et: 'America/New_York' };
  const clockFormats = {};
  const clockFormat = (tz) => {
    if (!clockFormats[tz]) {
      clockFormats[tz] = new Intl.DateTimeFormat('en-US', {
        timeZone: tz, hour: 'numeric', minute: '2-digit', hour12: true
      });
    }
    return clockFormats[tz];
  };
  const dayKey = (tz, now) =>
    new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
  const paintClocks = () => {
    const cairo = document.getElementById('clock-cairo');
    const et = document.getElementById('clock-et');
    const etDay = document.getElementById('clock-et-day');
    if (!cairo || !et) return;
    const now = new Date();
    cairo.textContent = clockFormat(CLOCK_TZ.cairo).format(now);
    et.textContent = clockFormat(CLOCK_TZ.et).format(now);
    if (etDay) {
      const differ = dayKey(CLOCK_TZ.cairo, now) !== dayKey(CLOCK_TZ.et, now);
      etDay.hidden = !differ;
      etDay.textContent = differ
        ? new Intl.DateTimeFormat('en-US', { timeZone: CLOCK_TZ.et, weekday: 'short' }).format(now)
        : '';
    }
  };
  paintClocks();
  setInterval(paintClocks, 15000);
  const clockWindowSelect = document.getElementById('set-clock-window');
  const syncClockWindowSelect = () => {
    if (!clockWindowSelect || !state || !state.settings) return;
    clockWindowSelect.value = state.settings.clockWindowOpen ? 'on' : 'off';
  };
  syncClockWindowSelect();
  if (clockWindowSelect) {
    clockWindowSelect.addEventListener('change', async () => {
      if (clockWindowSelect.value === 'on' && api.showClock) {
        await api.showClock();
        if (state && state.settings) state.settings.clockWindowOpen = true;
      }
      if (clockWindowSelect.value === 'off' && api.hideClock) {
        await api.hideClock();
        if (state && state.settings) state.settings.clockWindowOpen = false;
      }
      syncClockWindowSelect();
    });
  }
  const clockPopout = document.getElementById('clock-popout');
  if (clockPopout && api.showClock) {
    clockPopout.addEventListener('click', async () => {
      await api.showClock();
      // The window knows the clock is up the moment it opens it; the next state
      // read from the app does not arrive until the next refresh.
      if (state && state.settings) state.settings.clockWindowOpen = true;
      syncClockWindowSelect();
    });
  }

  // The clock is a popover, and it has to come off the screen the way a popover
  // does: its own x, a click anywhere else in the app, or Escape. The clock is a
  // window of its own with no focus, so the key and the outside click are caught
  // here, in the window he is actually typing in.
  // The floating clock is NOT a popover. It used to come off the screen on any click
  // in this window and on Escape, which meant it vanished while he was working and
  // looked like it had closed itself. It stays until its own x, the tray, or the
  // Settings switch takes it away.
  bind('set-sound', (v) => ({ soundEnabled: v === 'on' }));
  bind('set-volume', (v) => ({ soundVolume: Number(v) / 100 }));
  bind('set-notifications', (v) => ({ notificationsEnabled: v === 'on' }));
  bind('set-own', (v) => ({ ownAgentId: String(v).trim() }));
  bind('set-supporter', (v) => ({ supportedAgentId: String(v).trim() }));
  bind('set-reb-link', (v) => ({ rebuttalsSheetUrl: String(v).trim() }));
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
  // The version he is running, said plainly, and said louder when an update is
  // already downloaded and only a restart is missing. A machine left open for days
  // is the one that never takes the fix.
  const chip = document.getElementById('version-chip');
  if (chip) {
    const current = chip.dataset.version || String(chip.textContent || '').split(' · ')[0] || '';
    if (status === 'ready') {
      chip.textContent = `${current} · old version — quit and reopen to update`;
      chip.classList.add('warn');
      chip.title = `This copy is ${current}. ${info.version ? `Version ${info.version} is` : 'A newer version is'} downloaded and waiting for a restart.`;
    } else {
      chip.textContent = current;
      chip.classList.remove('warn');
    }
  }
  badge.classList.toggle('chip-btn', status === 'ready');
  badge.classList.toggle('on', status === 'ready');
  if (status === 'ready') {
    badge.textContent = `Restart to update${info.version ? ` to ${info.version}` : ''}`;
    badge.title = 'The update is downloaded. Click to restart TANIS OS.';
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

// A role decides what exists on screen. Tabs a role cannot use are hidden, not
// locked: an agent never sees a door they are not allowed through.
const AGENT_HIDDEN = ['tab-settings', 'tab-floor', 'tab-ledger', 'tab-rank', 'update-check', 'sound-toggle', 'export-workbook', 'export-report', 'open-profile'];
const AGENT_VIEWS = ['settings', 'floor', 'ledger', 'rank'];
function applyRole() {
  const role = (state && state.role) || 'agent';
  const admin = role === 'admin';
  document.body.classList.toggle('role-agent', !admin);
  AGENT_HIDDEN.forEach((id) => {
    const node = document.getElementById(id);
    if (node) node.hidden = !admin;
  });
  if (ui.leadersPanel && !admin) {
    ui.leadersPanel.classList.add('hidden');
    ui.leadersPanel.setAttribute('aria-hidden', 'true');
  }
  if (!admin && AGENT_VIEWS.includes(currentView)) showView('dashboard');
}

// The floor, gated on the master workbook's own answer. A refusal takes the floor
// tabs and the floor lists away and says why; a failed read leaves everything
// where it is and says the read failed. A failure is never read as a refusal.
function applyFloorAccess() {
  const s = (state && state.settings) || {};
  const master = s.masterAccess || { state: 'unknown', reason: '' };
  const notice = s.floorNotice || '';
  const closed = master.state === 'refused';
  document.body.classList.toggle('floor-closed', closed);
  ['tab-floor', 'tab-ledger', 'float-toggle'].forEach((id) => {
    const node = document.getElementById(id);
    if (node) node.hidden = closed;
  });
  if (ui.leadersPanel) {
    ui.leadersPanel.classList.toggle('hidden', closed);
    ui.leadersPanel.setAttribute('aria-hidden', closed ? 'true' : 'false');
  }
  const line = document.getElementById('floor-gate-line');
  if (line) {
    line.classList.toggle('hidden', !closed && !notice);
    const supportLine = closed
      ? ' The floor\u2019s support queue and the floor position are on the master sheet, so they are not on this screen.'
      : '';
    line.textContent = closed
      ? (notice || 'The floor lists are closed for this account: the master workbook refused the read.') + supportLine
      : notice;
  }
  const agentMode = Boolean(state && state.settings && state.settings.agentMode);
  // The owner's own three controls are the only thing the mode takes away: the
  // backup of the whole machine's data, the update check, and the version line with
  // its update log. Everything an agent uses - every tab, the Floor included - stays.
  ['set-backup-field', 'set-update-field', 'update-check', 'footer-credits'].forEach((id) => {
    const node = document.getElementById(id);
    if (!node) return;
    node.hidden = agentMode;
    node.classList.toggle('hidden', agentMode);
  });
  // The strip is the mode said out loud, on every tab, and it is the way back from
  // wherever the owner happens to be standing. The switch in Settings stays where
  // it is: a mode that hides its own switch is a mode that can trap the person in
  // it, and the whole point is that he can leave whenever he has seen enough.
  const strip = document.getElementById('agent-strip');
  if (strip) strip.classList.toggle('hidden', !agentMode);
  if (agentMode && el('agent-strip-text')) {
    el('agent-strip-text').textContent = 'This window is showing what an agent sees. Every tab stays open, the Floor included.';
  }
  if (closed && ['floor', 'ledger'].includes(currentView)) showView('dashboard');
}

// A screen taller than the window says so: the cue reads the page's own scroll
// position, so it appears only when there really is more below, and it sits on
// the window rather than in the page so it cannot scroll out of sight.
function updateScrollCue() {
  const page = document.querySelector('.page');
  const cue = el('scroll-cue');
  if (!page || !cue) return;
  /* A page that is six pixels short of fitting is not "more below"; the cue is
     for a screen that genuinely continues, so it waits for a whole row. */
  const room = (node) => node.scrollHeight - node.scrollTop - node.clientHeight;
  let more = room(page) > 28;
  /* Not every screen scrolls at the page level: the offers list and the long
     tables scroll inside their own card, and the cue has to speak for those too
     or the affordance disappears on exactly the tab that needed it. */
  if (!more) {
    const view = document.querySelector('.view:not(.hidden)');
    if (view) {
      const inner = [...view.querySelectorAll('*')].filter((node) => {
        const style = getComputedStyle(node);
        return /(auto|scroll)/.test(style.overflowY) && node.clientHeight > 40;
      });
      more = inner.some((node) => room(node) > 28);
    }
  }
  cue.classList.toggle('hidden', !more);
  const foot = cue.closest('.footer');
  if (foot) foot.classList.toggle('has-cue', more);
}

if (typeof window !== 'undefined') {
  const pageNode = document.querySelector('.page');
  if (pageNode) pageNode.addEventListener('scroll', updateScrollCue, { passive: true, capture: true });
  window.addEventListener('resize', updateScrollCue);
}

function showView(which, { remember = true } = {}) {
  const previousKey = currentView;
  currentView = which;
  if (remember && api && api.saveSettings) api.saveSettings({ lastView: which }).catch(() => {});
  const nav = ui.tabs.dashboard ? ui.tabs.dashboard.parentElement : null;
  const moveActive = () => {
    Object.keys(ui.tabs).forEach((key) => ui.tabs[key].classList.toggle('active', key === which));
  };
  // The active pill slides to its new place rather than blinking off and on.
  if (nav && window.motion) window.motion.flip(nav, moveActive);
  else moveActive();

  const swap = () => {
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
  };

  // The outgoing screen leaves before the incoming one arrives, so a tab change
  // reads as a move rather than a cut. Both are transform and opacity only, and
  // the swap happens at the end of the leave, so no layout is ever mid-change.
  const previous = ui.views[previousKey];
  const target = ui.views[which];
  const moves = previous && target && previous !== target
    && !previous.classList.contains('hidden')
    && window.motion && !motion.reduced() && !document.hidden;
  if (!moves) {
    swap();
    mpRollScreen();
    requestAnimationFrame(updateScrollCue);
    return;
  }
  previous.classList.add('mp-leave');
  setTimeout(() => {
    previous.classList.remove('mp-leave');
    swap();
    target.classList.remove('mp-enter');
    void target.offsetWidth;
    target.classList.add('mp-enter');
    // the numbers on the screen that just arrived roll up
    mpRollScreen();
    requestAnimationFrame(updateScrollCue);
  }, 140);
}



// A day for a table cell. Date-only keys are read as local dates so a record
// never shows the day before because of a timezone shift.
function shortDay(value) {
  const text = String(value || '');
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  const date = match
    ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]))
    : new Date(value);
  if (Number.isNaN(date.getTime())) return text;
  return date.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
}

/* ------------------------------------------------------------- my record */

// One click from the greeting. No tab: the record belongs to the person, not to
// the floor, so it sits behind their own name.
function renderProfile() {
  const profile = (state && state.profile) || { rows: [], totals: {} };
  const rows = profile.rows || [];
  const totals = profile.totals || {};
  if (ui.profileName) ui.profileName.textContent = profile.name || 'Your record';
  if (ui.profileMeta) {
    const bits = [];
    if (profile.agentId) bits.push(`#${profile.agentId}`);
    if (profile.campaign) bits.push(`campaign ${profile.campaign}`);
    if (profile.startedAt) bits.push(`recording since ${shortDay(profile.startedAt)}`);
    ui.profileMeta.textContent = bits.length ? bits.join(' · ') : 'Confirm your number to fill this in';
  }
  // The head reads the cycle, the list below reads the days the app has seen. Two
  // windows on purpose, and each says which one it is.
  const cycle = profile.cycle || null;
  const cycleHours = cycle && cycle.hours != null ? Number(cycle.hours) : null;
  const cycleProfit = cycle && cycle.profit != null ? Number(cycle.profit) : null;
  if (ui.profileHours) {
    ui.profileHours.textContent = String(Math.round((cycleHours != null ? cycleHours : Number(totals.hours) || 0) * 100) / 100);
  }
  if (ui.profileIncome) {
    ui.profileIncome.textContent = money(cycleProfit != null ? cycleProfit : totals.income || 0);
  }
  if (ui.profileDays) {
    ui.profileDays.textContent = cycle
      ? `this cycle${cycle.rank ? ` · rank ${cycle.rank} of ${cycle.members}` : ''}`
      : `${totals.days || 0} ${Number(totals.days) === 1 ? 'day' : 'days'} recorded`;
  }
  if (ui.profileBands) {
    // Words, not a colour legend: he asked what happened, and the count says it.
    const lateDays = rows.filter((row) => row.lateCredit).length;
    const bits = [
      `${totals.green || 0} full`,
      `${totals.yellow || 0} under 8`,
      `${totals.red || 0} log out`
    ];
    if (lateDays) bits.push(`${lateDays} late credit`);
    ui.profileBands.textContent = bits.join(' · ');
  }
  if (ui.profileRows) {
    ui.profileRows.textContent = '';
    rows.forEach((row) => {
      const tr = document.createElement('tr');
      tr.className = `profile-day band-${row.band}`;
      const day = document.createElement('td');
      day.textContent = shortDay(row.date);
      const hours = document.createElement('td');
      hours.className = 'num';
      // A blank cell is not a zero: say what the sheet actually had, so a missing
      // figure can never read as a worked day of no hours.
      hours.textContent = row.hoursSource === 'none'
        ? 'not on the sheet'
        : `${Math.round((Number(row.hours) || 0) * 100) / 100}h`;
      if (row.hoursSource === 'none') {
        hours.title = 'The sheet has no login hours for this day. The figure is missing, not zero.';
      }
      if (row.hoursSource === 'exit') {
        // The sheet had no hours for this day, so the hours come from the exit. Say
        // it on the row: it must never look like a sheet figure.
        const fromExit = document.createElement('span');
        fromExit.className = 'hours-source';
        fromExit.textContent = ' from the log out';
        fromExit.title = 'The sheet carried no hours for this day, so the hours are counted to the recorded log out.';
        hours.append(fromExit);
      }
      const exit = document.createElement('td');
      exit.className = 'shift-exit';
      if (row.exitAt) {
        // Plain on the screen: the time they logged out. How the app noticed - the
        // window closing, or a sign out - belongs in the tooltip, not in the row.
        const why = row.exitReason === 'signed-out' ? 'signed out' : 'closed the app';
        exit.textContent = clockTime(row.exitAt);
        exit.title = `Logged out at ${clockTime(row.exitAt)} (${why} during the shift).`;
      } else if (row.inferredAt) {
        // A guess from the sheet is never written like a fact: the time carries the
        // read that settled it, and the word inferred sits beside it.
        exit.classList.add('inferred');
        const guess = document.createElement('span');
        guess.className = 'logout-inferred';
        guess.textContent = `${clockTime(row.inferredAt)} · inferred`;
        exit.append(guess);
        exit.title = `Inferred, not recorded: the sheet had this agent stuck while the team moved on (${row.inferredReason || 'stuck at four hours or less'}). It is a guess from the sheet, not something the app saw happen.`;
      } else {
        exit.textContent = '—';
        exit.title = 'No log out was recorded or inferred for this day.';
      }
      const income = document.createElement('td');
      income.className = 'num';
      income.textContent = money(row.profit);
      const band = document.createElement('td');
      const chip = document.createElement('span');
      chip.className = `band-chip band-${row.band}`;
      // Words, never a colour name: the cell says what the day was.
      chip.textContent = row.bandLabel || (row.dayOff ? 'Day off' : row.lateCredit ? 'Late credit' : 'Hours not on the sheet');
      const credited = Array.isArray(row.creditOffers) ? row.creditOffers : [];
      chip.title = credited.length
        ? `${row.reason || ''} Credited on this day: ${credited.join('; ')}.`
        : row.reason || '';
      band.append(chip);
      tr.append(day, hours, exit, income, band);
      ui.profileRows.append(tr);
    });
  }
  if (ui.profileEmpty) ui.profileEmpty.classList.toggle('hidden', rows.length > 0);
  renderProfileBoard();
}

/**
 * The month leaderboard, 26th to the 25th, for the campaign he is on: every agent in
 * it, ranked by net profit in the cycle, with his own row marked. The same figures
 * the Ledger board uses, shown in full instead of as a top three.
 */
function renderProfileBoard() {
  if (!ui.profileBoardRows) return;
  const board = (state && state.ledger) || {};
  const cycle = board.cycle || {};
  // His campaign first. Until a sheet names it, the same ranking runs across the
  // whole floor, and the title says which set is on screen so his place is never
  // read against the wrong group.
  const ownCampaignBoard = board.ownCampaign && (board.ownCampaign.all || []).length ? board.ownCampaign : null;
  const own = ownCampaignBoard || board.floorBoard || null;
  const wholeFloor = !ownCampaignBoard && Boolean(board.floorBoard);
  ui.profileBoardRows.textContent = '';
  if (ui.profileBoardTitle) {
    ui.profileBoardTitle.textContent = own && own.campaign
      ? `Campaign ${own.campaign} · the whole board`
      : wholeFloor
        ? 'Whole floor · every campaign'
        : 'Campaign leaderboard';
  }
  if (ui.profileBoardCycle) {
    const bits = [];
    if (cycle.label) bits.push(cycle.label);
    if (own && own.members) bits.push(`${own.members} agent${own.members === 1 ? '' : 's'}`);
    if (wholeFloor) bits.push('no campaign on the sheet yet, so this is the whole floor');
    if (cycle.partial) bits.push('in progress since the first day the app saw');
    ui.profileBoardCycle.textContent = bits.join(' · ') || '26th to the 25th';
  }
  const rows = (own && own.all) || [];
  ui.profileBoardRows.textContent = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    if (row.isOwn) tr.className = 'own';
    const place = document.createElement('td');
    place.textContent = String(row.rank);
    const who = document.createElement('td');
    who.textContent = row.isOwn ? `${row.name || row.id} · you` : (row.name || row.id);
    const hours = document.createElement('td');
    hours.className = 'num';
    hours.textContent = row.loginHrs == null ? '—' : `${Math.round(Number(row.loginHrs) * 100) / 100}h`;
    const profit = document.createElement('td');
    profit.className = `num${Number(row.profit) < 0 ? ' negative' : ''}`;
    profit.textContent = money(Number(row.profit) || 0);
    tr.append(place, who, hours, profit);
    ui.profileBoardRows.append(tr);
  });
  if (ui.profileBoardEmpty) ui.profileBoardEmpty.classList.toggle('hidden', rows.length > 0);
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
  button.textContent = on ? 'Top Four window: on the desktop' : 'Top Four window: hidden';
  button.classList.toggle('on', on);
  button.title = on
    ? 'The top-four window is on the desktop. Click to hide it.'
    : 'Show the top four in a floating window that stays when this one is minimised.';
}

/* ------------------------------------------------------- dashboard shapes */

// Which shape the dashboard is in. Same data in all three; what changes is the
// question the screen answers first - where am I, who is on the floor, or who
// needs me right now.
// Two shapes only: the floor-in-two-lists layout was withdrawn, so a machine still
// sitting on it falls back to its own numbers rather than to an empty screen.
const SHAPES = ['numbers', 'alerts'];

function shapeNow() {
  const saved = String((state.settings && state.settings.dashLayout) || 'numbers');
  return SHAPES.includes(saved) ? saved : 'numbers';
}

function renderShape() {
  const view = document.getElementById('view-dashboard');
  if (!view) return;
  const shape = shapeNow();
  view.dataset.shape = shape;
  document.querySelectorAll('.shape-btn').forEach((button) => {
    button.classList.toggle('active', button.dataset.shape === shape);
  });

  const position = state.position || {};
  const own = state.own || null;
  const limit = Number(state.threshold && state.threshold.value) || 50;
  const revenue = own ? Number(own.revenue) || 0 : 0;
  const gap = Math.max(0, limit - revenue);
  const rank = state.rank || {};
  // A figure nobody read is not zero: null stays null, and the tile says why.
  const hours = position.hours == null ? null : Number(position.hours);
  // Hours now is the dialer login the shift card already carries, read from the
  // sheet once, not a second calculation of the same thing from another source.
  const loginHours = own && own.loginHrs != null && Number.isFinite(Number(own.loginHrs))
    ? Number(own.loginHrs)
    : null;

  const set = (id, text) => {
    const node = el(id);
    if (node) node.textContent = text;
  };
  const confirmedHere = () => Boolean(
    state.settings
    && state.settings.ownAgentConfirmedId
    && String(state.settings.ownAgentConfirmedId) === String(state.settings.ownAgentId)
  );
  // A dash where a figure belongs reads as broken. Before the shift there is
  // nothing counted yet, so the tile says so in words, the way TO $50 does.
  const beforeShift = Boolean(state.shift && state.shift.state === 'before');
  set(
    'strip-position',
    position.counted && position.value != null ? money(position.value) : beforeShift ? 'Not started' : '—'
  );
  // After the shift closes the figure stays and the tile says what it is: the
  // shift's last one. The word goes in the label, where it survives every window
  // height, not in the note under it.
  const posLabel = el('strip-position-label');
  if (posLabel) posLabel.textContent = position.final ? 'Position · final' : 'Position';
  const noteNode = el('strip-position-note');
  if (noteNode) {
    noteNode.textContent = position.counted && position.value != null
      ? (position.final
        ? `the shift's last position · cost stopped at the shift end`
        : `${money(position.revenue)} credited − ${money(Number(position.rate) || 0)} × ${Number.isFinite(hours) ? hours.toFixed(2) : '0'}h`)
      : beforeShift
        ? 'the shift has not started yet'
        : confirmedHere()
          ? 'nothing read from the sheet yet this shift'
          : 'not counted: this number is not confirmed on the sheet';
  }
  // The tile is the money still left to the target, and it says so in the value
  // itself: at $92.40 against $50 it reads "$0 left" rather than a bare "$0.00"
  // that looks like a fault, and the note is not where that word can live because
  // the note is the line a short window used to drop.
  set('strip-gap', own ? (gap > 0 ? `${money(gap)} left` : '$0 left') : '—');
  const gapNote = el('strip-gap-note');
  if (gapNote) {
    gapNote.textContent = !own
      ? 'what is left to the target'
      : gap > 0
        ? `to the ${money(limit)} target`
        : 'target reached';
  }
  // The tile is a number tile: "1 of 11" was rolled by the motion pass into "111".
  // The position goes on the tile and the count it is out of goes in the note.
  set('strip-rank', rank.position ? String(rank.position) : '—');
  // The count it is out of sits beside the figure, not in the note under it: the
  // note line is hidden at short window heights, which left the tile reading "1"
  // with the floor size missing. A separate node also keeps the motion pass from
  // rolling "1 of 11" into "111".
  const rankOf = el('strip-rank-of');
  if (rankOf) rankOf.textContent = rank.of ? `of ${rank.of}` : '';
  set('strip-hours', loginHours == null ? '—' : loginHours.toFixed(2));
  const hoursNote = el('strip-hours-note');
  if (hoursNote) hoursNote.textContent = 'dialer login this shift';

  // The alert strip answers one question: who needs me now.
  const help = state.highPriority || [];
  const agents = state.agents || [];
  const past = agents.filter((agent) => (Number(agent.revenue) || 0) >= limit);
  const title = el('alert-title');
  const chips = el('alert-chips');
  const strip = el('alert-strip');
  if (strip) strip.classList.toggle('is-clear', help.length === 0);
  if (title) {
    title.textContent = help.length === 0
      ? 'Nobody needs help right now'
      : `${help.length} agent${help.length === 1 ? '' : 's'} need${help.length === 1 ? 's' : ''} help right now`;
  }
  if (chips) {
    chips.textContent = '';
    const add = (text, tone) => {
      const chip = document.createElement('span');
      chip.className = `alert-chip${tone ? ` ${tone}` : ''}`;
      chip.textContent = text;
      chips.appendChild(chip);
    };
    help.slice(0, 2).forEach((agent) =>
      add(`${agent.name} · ${agent.remainingHours}h left · $0${agent.onShift === false ? ' · off shift' : ''}`, 'danger')
    );
    if (help.length > 2) add(`+${help.length - 2} more`, 'danger');
    if (past.length) add(`${past.length} past ${money(limit)}`, 'good');
    if (own) add(revenue >= limit ? `You are past ${money(limit)}` : `You are ${money(gap)} from ${money(limit)}`, revenue >= limit ? 'good' : '');
    if (!help.length && !past.length && !own) add('No agent is at $0 with 1-3 hours left', 'good');
  }
}

// One delegated listener on the document: the buttons are static markup, but a
// listener bound to each of them dies the moment anything re-renders their parent,
// and then the control looks wired and does nothing.
document.addEventListener('click', async (event) => {
  const button = event.target && event.target.closest ? event.target.closest('.shape-btn') : null;
  if (!button) return;
  const shape = SHAPES.includes(button.dataset.shape) ? button.dataset.shape : 'numbers';
  state.settings = { ...(state.settings || {}), dashLayout: shape };
  renderShape();
  // The swap re-drew the lists and bars: run the motion pass on the new nodes.
  applyMotion();
  try {
    await saveSettings({ dashLayout: shape });
  } catch {
    /* the screen already shows the shape; the saved choice can catch up */
  }
});

function renderGreeting() {
  const own = state.own;
  // He is only greeted by a name the sheet returned for a number he confirmed.
  // Confirmed but the sheet has not answered yet: greet plainly, never by a name
  // that has not been read back from the sheet.
  const storedCall = state.settings && state.settings.callName;
  const ownCallName = storedCall && String(storedCall.id) === String((state.settings && state.settings.ownAgentId) || '')
    ? String(storedCall.name || '')
    : '';
  ui.greetName.textContent = identityConfirmed() && own
    ? `Hi, ${own.name}`
    : identityConfirmed() && ownCallName
      ? `Hi, ${ownCallName}`
      : 'Hi';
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
    // Reads as a sentence with the right grammar, and matches the NEEDS HELP NOW
    // label used on the High Priority row.
    ui.riskChip.textContent = list.length === 1 ? '1 agent needs help now' : `${list.length} agents need help now`;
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
    // Off shift is a fact about him, not a reason to hide him: the row stays and
    // says so, so nobody reads a man at home as a man failing on the floor.
    if (agent.onShift === false) {
      const chip = document.createElement('span');
      chip.className = 'offshift-chip';
      chip.textContent = 'Off shift';
      name.append(chip);
    }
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

/* ------------------------------------------------------- shift clock (Breaks)

   The Breaks tab carries the hours the agent has put in since the first minute
   of the shift. It counts the clock, not the dialer: the app has no dialer
   reading, and saying otherwise would be a number nobody measured. Ticks once a
   second while it is on screen, and the figure uses the same h/m the rest of the
   app uses. */

function clockTime(ms) {
  return window.taskSupport.formatClock(new Date(ms));
}

function renderShiftClock() {
  // Before the first state lands there is no shift to draw. A clean machine with
  // no sheet and no account spends its first seconds in exactly that state, so
  // this has to be a quiet wait, not a throw every second.
  if (!ui.shiftClockHm || !state) return;
  const shift = state.shift || {};
  const startMs = shift.start ? new Date(shift.start).getTime() : NaN;
  const endMs = shift.end ? new Date(shift.end).getTime() : NaN;
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) {
    ui.shiftClockHm.textContent = '—';
    if (ui.shiftClockSec) ui.shiftClockSec.textContent = '';
    return;
  }
  const now = Date.now();
  // Before the shift starts the clock shows the shift that just ended, at its full
  // length, and the note says so. A figure of 0m 00s beside "starts in 11h 59m" is
  // arithmetically true and reads as a screen that lost the shift it was reporting.
  const before = now < startMs;
  // The heading has to agree with the figure under it: a 9h 00m that is the last
  // shift's length cannot sit under "On the clock this shift".
  if (ui.shiftClockTitle) {
    ui.shiftClockTitle.textContent = before
      ? 'The last shift'
      : now >= endMs
        ? 'This shift is closed'
        : 'On the clock this shift';
  }
  const at = Math.min(Math.max(now, startMs), endMs);
  const elapsedMs = before ? Math.max(0, endMs - startMs) : Math.max(0, at - startMs);
  const minutes = Math.floor(elapsedMs / 60000);
  const seconds = Math.floor((elapsedMs % 60000) / 1000);
  ui.shiftClockHm.textContent = duration(minutes);
  if (ui.shiftClockSec) {
    ui.shiftClockSec.textContent = !before && now < endMs ? `${String(seconds).padStart(2, '0')}s` : '';
  }
  if (ui.shiftClockNote) {
    const from = clockTime(startMs);
    const to = clockTime(endMs);
    ui.shiftClockNote.textContent = before
      ? `The last shift ran ${from} to ${to}. This one starts in ${duration(Math.ceil((startMs - now) / 60000))}. Counted the clock, not the dialer login.`
      : now >= endMs
        ? `The ${from} to ${to} shift is over. This counted the clock, not the dialer login.`
        : `Counts from the ${from} shift start on the clock, not from the dialer login. Shift ends ${to}.`;
  }
}

setInterval(renderShiftClock, 1000);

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
    : `dialer login ${shift.loginHrs}h${anchoredToLogin ? ' · window counted from your login' : ''}`;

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
  ui.streakChip.textContent = streak > 0 ? `Streak: ${streak} day${streak === 1 ? '' : 's'}` : 'Streak: 0 days';
  ui.streakChip.className = `badge-chip ${streak >= 2 ? 'gold' : ''}`;
  ui.percentileChip.textContent =
    state.percentile == null ? 'Floor position —' : `Ahead of ${state.percentile}% of the floor`;

  // classList, not className: the stale marker on <body> must survive this.
  document.body.classList.remove('state-reached', 'state-over', 'state-normal');
  document.body.classList.add(
    shift.state === 'reached' ? 'state-reached' : shift.state === 'over-window' ? 'state-over' : 'state-normal'
  );

  // His own clock: worked time and away time, separate from the sheet's login hours.
  const sess = state.session || null;
  const sessionLine = el('session-line');
  if (sessionLine) {
    if (sess && sess.startedAt) {
      const worked = formatMinutes(sess.workingMinutes);
      const away = formatMinutes(sess.awayMinutes);
      sessionLine.textContent = `Session since ${clockTime(sess.startedAt)}: ${worked} worked · ${away} away${sess.paused ? ' · paused (on a break)' : ''}`;
      sessionLine.classList.toggle('paused', Boolean(sess.paused));
    } else {
      sessionLine.textContent = 'Session: starts at 4:00 PM';
      sessionLine.classList.remove('paused');
    }
  }

  const next = (state.breaks && state.breaks.next) || null;
  if (next) {
    ui.nextBreak.innerHTML = '';
    const label = document.createElement('span');
    const b = document.createElement('b');
    // Each fact after the break's name is its own piece, so a narrow column
    // wraps between the facts and never through one ("7h 08m / ago").
    const piece = (text) => {
      const span = document.createElement('span');
      span.className = 'nb-piece';
      span.textContent = ` · ${text}`;
      return span;
    };
    label.textContent = 'Next break: ';
    // The name and its label stay on one line: a break called "Short break 1"
    // was being broken after "break", which reads as two different breaks.
    const head = document.createElement('span');
    head.className = 'nb-head';
    if (next.minutesUntilDue <= 0) {
      // Past its time and not taken: it is a break he can still take, and the
      // label says when it was due rather than claiming it is due right now.
      b.textContent = next.label;
      head.append(label, b);
      ui.nextBreak.append(
        head,
        piece(`was due at ${clockFromText(next.time)}`),
        piece(`${duration(Math.abs(next.minutesUntilDue))} ago`),
      );
    } else {
      b.textContent = `${next.label} at ${clockFromText(next.time)}`;
      head.append(label, b);
      ui.nextBreak.append(head, piece(`in ${duration(next.minutesUntilDue)}`));
    }
  } else if (!Object.keys(state.breakTimes || {}).length) {
    ui.nextBreak.textContent = 'Break times are not set for this agent · set them on the Breaks tab';
  } else {
    ui.nextBreak.textContent = 'No break left to take this shift';
  }
}

/* ---------------------------------------------------------------- rebuttals */

// The rebuttals tab: search any word, narrow to a category, then read the reply in
// large type. The wording is whatever the private file holds, untouched.
let rebQuery = '';
let rebCategory = '';
let rebSelected = null;
let rebuttalsSignature = '';

function renderRebuttals() {
  const data = (state && state.rebuttals) || { entries: [], categories: [] };
  const list = el('reb-results');
  const cats = el('reb-categories');
  if (!list) return;

  const signature = `${(data.entries || []).length}|${data.source}`;
  if (cats && signature !== rebuttalsSignature) {
    rebuttalsSignature = signature;
    cats.textContent = '';
    const all = document.createElement('button');
    all.type = 'button';
    all.className = 'reb-chip';
    all.dataset.category = '';
    all.textContent = `All · ${(data.entries || []).length}`;
    cats.appendChild(all);
    (data.categories || []).forEach((item) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'reb-chip';
      chip.dataset.category = item.name;
      chip.textContent = `${item.name} · ${item.count}`;
      cats.appendChild(chip);
    });
  }

  const matches = rebuttalSearch(data.entries, rebQuery, rebCategory);
  // A new snapshot brings new entry objects, so a selection made before it has to
  // be re-pointed at the same entry in the list that is on screen now. Otherwise the
  // chosen row loses its highlight and the reader loses its place.
  if (rebSelected && matches.length && !matches.includes(rebSelected.entry)) {
    const at = matches.findIndex((entry) => String(entry.clientSays) === String(rebSelected.entry.clientSays));
    rebSelected = { entry: matches[at >= 0 ? at : 0] };
  }

  const count = el('reb-count');
  if (count) {
    // At rest the head figure already says how many there are, so this line says
    // where they come from. Once a search or a kind narrows the list it says how
    // much of the library is on screen.
    const total = (data.entries || []).length;
    const narrowed = Boolean(rebQuery) || Boolean(rebCategory);
    count.textContent = !total
      ? 'the rebuttals sheet'
      : narrowed
        ? `${matches.length} of ${total} shown`
        : 'from the rebuttals sheet';
  }

  // The head's figure is the whole library, not the list: a search that finds two
  // objections must not make the library look like a library of two, and a library
  // that could not be read is a word, never a zero.
  const library = (data.entries || []).length;
  const kinds = (data.categories || []).length;
  const rebTotal = el('reb-total');
  if (rebTotal) {
    if (library) {
      rebTotal.textContent = String(library);
      rebTotal.classList.remove('is-word');
    } else {
      rebTotal.textContent = data.error ? 'could not be read' : 'not loaded yet';
      rebTotal.classList.add('is-word');
    }
  }
  if (el('reb-fig-label')) {
    el('reb-fig-label').textContent = library
      ? `objections in the library · ${kinds} ${kinds === 1 ? 'kind' : 'kinds'}`
      : 'objections in the library';
  }
  if (cats) {
    cats.querySelectorAll('.reb-chip').forEach((chip) => {
      chip.classList.toggle('active', String(chip.dataset.category || '') === rebCategory);
    });
  }

  // Nothing loaded is a dead end unless the screen says what to do about it. One
  // sentence, and the control that fixes it, right there.
  const setup = el('reb-setup');
  const setupCopy = el('reb-setup-copy');
  const setupHint = el('reb-setup-hint');
  const pick = el('reb-pick');
  const empty = !(data.entries || []).length;
  if (setup) {
    setup.classList.toggle('hidden', !empty);
    if (empty) {
      // An empty tab never means two things: a failed read says so, and only a read
      // that worked can look like "nothing here yet".
      const failure = data.error ? String(data.error) : '';
      if (setupCopy) {
        setupCopy.textContent = failure
          ? `The rebuttals sheet could not be read: ${failure}`
          : data.signedIn
            ? 'The rebuttals sheet returned no entries yet.'
            : 'The rebuttals load from the company sheet once you are signed in.';
      }
      if (pick) pick.classList.toggle('hidden', Boolean(failure) || !data.canPickFile);
      if (setupHint) {
        setupHint.textContent = failure
          ? 'It is read again on the next refresh, and when you reopen this tab.'
          : data.file
            ? `Reading ${data.file}`
            : 'Read as your Google account.';
      }
    }
  }

  list.textContent = '';
  if (!matches.length && !empty) {
    const li = document.createElement('li');
    li.className = 'hint reb-empty';
    li.textContent = 'No rebuttal matches that. Try fewer words, or another category.';
    list.appendChild(li);
  }
  matches.forEach((entry, index) => {
    const li = document.createElement('li');
    li.className = 'ln-reb-item';
    li.dataset.index = String(index);
    if (rebSelected && rebSelected.entry === entry) li.classList.add('active');
    const num = document.createElement('span');
    num.className = 'ln-reb-num';
    num.textContent = String(index + 1).padStart(2, '0');
    const says = document.createElement('p');
    says.className = 'ln-reb-says-line';
    says.textContent = entry.clientSays || entry.topic || '';
    li.append(num, says);
    li.addEventListener('click', () => {
      rebSelected = { entry };
      renderRebuttals();
    });
    list.appendChild(li);
  });

  if (!rebSelected && matches.length) rebSelected = { entry: matches[0] };
  const chosen = rebSelected ? rebSelected.entry : null;
  if (!chosen) return;
  const catNode = el('reb-read-category');
  const clientNode = el('reb-read-client');
  const replyNode = el('reb-read-reply');
  const honestNode = el('reb-read-honest');
  const metaNode = el('reb-read-meta');
  const position = matches.indexOf(chosen) + 1;
  if (catNode) {
    catNode.textContent = chosen.category
      ? chosen.category
      : (position > 0 ? `${position} of ${matches.length}` : '—');
  }
  if (clientNode) clientNode.textContent = chosen.clientSays || chosen.topic || '—';
  if (replyNode) replyNode.textContent = chosen.reply || '—';
  if (honestNode) {
    honestNode.textContent = chosen.honest || '';
    honestNode.classList.toggle('hidden', !chosen.honest);
  }
  const honestWrap = el('reb-honest-wrap');
  if (honestWrap) honestWrap.classList.toggle('hidden', !chosen.honest);
  if (metaNode) {
    // Only what the reader does not already say above it.
    const bits = [];
    const says = String(chosen.clientSays || '').trim().toLowerCase();
    if (chosen.topic && String(chosen.topic).trim().toLowerCase() !== says) bits.push(chosen.topic);
    if (chosen.flow) bits.push(`flow ${chosen.flow}`);
    if (chosen.offer) bits.push(chosen.offer);
    metaNode.textContent = bits.join(' · ');
    metaNode.classList.toggle('hidden', !bits.length);
  }
}

// Same rule as the main-process search: every word must appear, order free.
function rebuttalSearch(entries, query, category) {
  const words = String(query || '').toLowerCase().split(/\s+/).filter(Boolean);
  return (entries || []).filter((entry) => {
    if (category && String(entry.category || '') !== category) return false;
    if (!words.length) return true;
    const text = [entry.topic, entry.clientSays, entry.reply, entry.honest, entry.category, entry.offer]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

/* ---------------------------------------------------------------- rank screen */

// The month, day by day. The three figures are the point: the positive days, the
// negative ones (سلب) as their own deduction line, and the month total after it.
function renderRankScreen() {
  const view = state.dailyRank;
  const body = el('rank-days-body');
  const empty = el('rank-empty');
  if (!body) return;

  // The month is this device's own record of one agent, so it is shown only for the
  // number confirmed at the gate in this session. Typing someone else's number in
  // the Your agent field must not open their month.
  const settings = (state && state.settings) || {};
  const confirmedNumber =
    Boolean(settings.ownAgentConfirmedId) &&
    String(settings.ownAgentConfirmedId) === String(settings.ownAgentId);
  const table = body.closest('table');
  const guard = el('rank-guard');
  if (guard) {
    guard.classList.toggle('hidden', confirmedNumber);
    guard.textContent = confirmedNumber
      ? ''
      : 'Confirm your agent number at the top of the app to see your own month. Another number typed in the Your agent field does not open their history.';
  }
  if (table) table.classList.toggle('hidden', !confirmedNumber);
  if (!confirmedNumber) {
    // Nothing of the previous number's month may stay on screen: the three figures
    // are cleared with the table, not left behind from the last confirmed agent.
    ['rank-month-label', 'rank-positive', 'rank-negative', 'rank-total'].forEach((id) => {
      const node = el(id);
      if (!node) return;
      // A dash where a figure belongs is not a figure and not a word: say why
      // there is no number instead of leaving a mark that reads as a blank.
      node.textContent = 'not confirmed';
      node.classList.add('is-word');
    });
    ['rank-positive-count', 'rank-negative-count', 'rank-total-note', 'rank-position'].forEach((id) => {
      const node = el(id);
      if (node) node.textContent = '';
    });
    const totalCellOff = el('rank-total');
    const cell = totalCellOff ? totalCellOff.closest('.rank-cell') : null;
    if (cell) cell.classList.remove('negative');
    if (empty) empty.classList.add('hidden');
    body.textContent = '';
    return;
  }
  const monthLabel = el('rank-month-label');
  const positive = el('rank-positive');
  const negative = el('rank-negative');
  const total = el('rank-total');

  // The master workbook's month comes first. The app's own record can only start
  // from the day it was installed, so a fresh machine had nothing to show and said
  // "not read yet" on every tile while the sheet was updating fine. The master
  // states the month: profit, the positive days, the negative days, and the figure
  // each day carried.
  const masterMonth = state.masterMonth || null;
  const mine = masterMonth && masterMonth.own ? masterMonth.own : null;
  if (mine && (mine.profit != null || (mine.daily || []).length)) {
    const setFigure = (node, text, word) => {
      if (!node) return;
      node.textContent = text;
      node.classList.toggle('is-word', !!word);
    };
    if (monthLabel) monthLabel.textContent = masterMonth.label || '';
    const positives = Number(mine.positiveDays) || 0;
    const negatives = Number(mine.negativeDays) || 0;
    const daily = mine.daily || [];
    const positiveSum = daily.filter((day) => day.profit > 0).reduce((total2, day) => total2 + day.profit, 0);
    const negativeSum = daily.filter((day) => day.profit < 0).reduce((total2, day) => total2 + day.profit, 0);
    setFigure(positive, money(positiveSum), false);
    setFigure(negative, money(negativeSum), false);
    // The month he asked for is the calendar month, counted by this app from its own
    // days. The sheet resets every agent to zero at the start of each month, so its
    // own cycle figure is not the month and is named as the sheet's cycle below.
    const calendar = state.month || null;
    const calendarProfit = calendar && calendar.days ? calendar.profit : null;
    setFigure(
      total,
      calendarProfit != null ? money(calendarProfit) : 'not counted yet',
      calendarProfit == null
    );
    const sheetCycle = el('rank-sheet-cycle');
    if (sheetCycle) {
      const label = masterMonth && masterMonth.label ? masterMonth.label : '';
      sheetCycle.textContent = label
        ? `Positive and negative days above are the sheet's own cycle (${label}), not the calendar month. The month total is this app's count, from day 1 to the last day.`
        : "Positive and negative days above are the sheet's own cycle, not the calendar month.";
    }
    const pc = el('rank-positive-count');
    const nc = el('rank-negative-count');
    const tn = el('rank-total-note');
    if (pc) pc.textContent = `${positives} day${positives === 1 ? '' : 's'}`;
    if (nc) nc.textContent = `${negatives} day${negatives === 1 ? '' : 's'}`;
    if (tn) {
      const calendar = state.month || null;
      if (calendar && calendar.days) {
        tn.textContent = `${calendar.days} day${calendar.days === 1 ? '' : 's'} of ${calendar.month} · counted by this app, day 1 to the last day`;
      } else if (calendar && calendar.note) {
        tn.textContent = calendar.note;
      } else {
        tn.textContent = 'counted after the first read of the sheet';
      }
    }
    const totalCell = total ? total.closest('.rank-cell') : null;
    if (totalCell) totalCell.classList.toggle('negative', Number(mine.profit) < 0);
    const positionChip = el('rank-position');
    if (positionChip) {
      const r = state.rank || {};
      positionChip.textContent = r.position
        ? `Tonight: place ${r.position}${r.of ? ` of ${r.of}` : ''} on the floor`
        : 'Tonight: not on the sheet';
    }
    body.textContent = '';
    // The list reads newest first, but the running total was accumulated forward in
    // time before it got here: the oldest day carries its own close, the newest
    // carries the month so far. Never accumulate in display order.
    [...daily].reverse().forEach((day) => {
      const tr = document.createElement('tr');
      if (day.profit < 0) tr.className = 'salb-row';
      const dayCell = document.createElement('td');
      const date = new Date(`${day.date}T12:00:00`);
      dayCell.textContent = Number.isNaN(date.getTime())
        ? day.date
        : date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
      // The master's daily grid carries one figure a day: that day's profit. It does
      // not carry revenue a day, and a word says so rather than a zero.
      const revenue = document.createElement('td');
      revenue.textContent = 'not in the master';
      const close = document.createElement('td');
      close.textContent = money(day.profit);
      close.className = day.profit < 0 ? 'negative' : '';
      const runningCell = document.createElement('td');
      runningCell.textContent = day.running == null ? money(day.profit) : money(day.running);
      tr.append(dayCell, revenue, close, runningCell);
      body.appendChild(tr);
    });
    if (empty) empty.classList.toggle('hidden', daily.length > 0);
    return;
  }

  // Nothing to show must never read as "not read yet" when the reason is known: the
  // master month carries its own error, and it is said here in words.
  if (masterMonth && !mine && masterMonth.error) {
    const setWord = (node, text) => {
      if (!node) return;
      node.textContent = text;
      node.classList.add('is-word');
    };
    if (monthLabel) monthLabel.textContent = masterMonth.label || '';
    setWord(positive, 'not read');
    setWord(negative, 'not read');
    // The month total does not depend on the master workbook: it is this app's own
    // count of its own days, so an unreadable master is no reason to blank it.
    const calendar = state.month || null;
    const calendarProfit = calendar && calendar.days ? calendar.profit : null;
    if (calendarProfit != null) {
      if (total) {
        total.textContent = money(calendarProfit);
        total.classList.remove('is-word');
      }
    } else {
      setWord(total, 'not counted yet');
    }
    const pc = el('rank-positive-count');
    const nc = el('rank-negative-count');
    const tn = el('rank-total-note');
    const sheetCycle = el('rank-sheet-cycle');
    if (pc) pc.textContent = '';
    if (nc) nc.textContent = '';
    if (tn) {
      tn.textContent = calendarProfit != null
        ? `${calendar.days} day${calendar.days === 1 ? '' : 's'} of ${calendar.month} · counted by this app, day 1 to the last day`
        : `the master sheet could not give the month: ${masterMonth.error}`;
    }
    if (sheetCycle) {
      sheetCycle.textContent = window.__TS_WEB
        ? 'The sheet\u2019s own cycle comes from the master workbook, which needs a Google sign-in. This page does not sign in, so the positive and negative day figures above are unread, not zero.'
        : `The sheet's own cycle could not be read (${masterMonth.error}), so the positive and negative day figures above are unread, not zero.`;
    }
    body.textContent = '';
    const tr = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 4;
    cell.textContent = window.__TS_WEB
      ? 'The month comes from the master workbook, which needs a Google sign-in. This page does not sign in, so the month is unread here - not a fault in the app, and nothing here is zero.'
      : `The month is read from the master workbook, and that read did not come back: ${masterMonth.error}. Nothing here is zero - it is unread.`;
    // The line is a sentence, not a figure: it wraps instead of running off the edge.
    cell.style.whiteSpace = 'normal';
    tr.appendChild(cell);
    body.appendChild(tr);
    if (empty) empty.classList.add('hidden');
    return;
  }

  if (!view) {
    if (monthLabel) monthLabel.textContent = '—';
    if (empty) empty.classList.remove('hidden');
    return;
  }

  if (monthLabel) monthLabel.textContent = view.monthLabel || view.month || '—';
  // A month with no closed day has no money to report. A bare $0.00 on his money
  // screen reads as "you earned nothing", which is a different claim from "no day
  // has closed yet", so the figures stay blank until a day closes.
  const closed = Number(view.countedDays) || 0;
  const setFigure = (node, text, word) => {
    if (!node) return;
    node.textContent = text;
    node.classList.toggle('is-word', !!word);
  };
  setFigure(positive, closed ? money(view.positiveTotal) : 'not read yet', !closed);
  setFigure(negative, closed ? money(view.negativeTotal) : 'not read yet', !closed);
  setFigure(total, closed ? money(view.monthTotal) : 'not read yet', !closed);
  const pc = el('rank-positive-count');
  const nc = el('rank-negative-count');
  const tn = el('rank-total-note');
  if (pc) pc.textContent = closed ? `${view.positiveDays} day${view.positiveDays === 1 ? '' : 's'}` : 'no day closed yet';
  if (nc) nc.textContent = closed ? `${view.negativeDays} day${view.negativeDays === 1 ? '' : 's'}` : 'no day closed yet';
  if (tn) tn.textContent = closed
    ? `${view.countedDays} day${view.countedDays === 1 ? '' : 's'} counted · positive days less the negative ones`
    : 'the month reads once a shift closes · it is not zero, it is not read yet';
  const totalCell = total ? total.closest('.rank-cell') : null;
  if (totalCell) totalCell.classList.toggle('negative', Number(view.monthTotal) < 0);

  const positionChip = el('rank-position');
  if (positionChip) {
    const r = state.rank || {};
    positionChip.textContent = r.position
      ? `Tonight: place ${r.position}${r.of ? ` of ${r.of}` : ''} on the floor`
      : 'Tonight: not on the sheet';
  }

  body.textContent = '';
  (view.days || []).forEach((row) => {
    const tr = document.createElement('tr');
    if (row.negative) tr.className = 'salb-row';
    const day = document.createElement('td');
    const date = new Date(`${row.date}T12:00:00`);
    day.textContent = Number.isNaN(date.getTime())
      ? row.date
      : date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    const revenue = document.createElement('td');
    revenue.textContent = money(row.revenue);
    const close = document.createElement('td');
    close.textContent = money(row.profit);
    close.className = row.negative ? 'negative' : '';
    const running = document.createElement('td');
    running.textContent = money(row.runningTotal);
    tr.append(day, revenue, close, running);
    body.appendChild(tr);
  });
  if (empty) empty.classList.toggle('hidden', (view.days || []).length > 0);
}

/* ---------------------------------------------------------------- hero */

// The running position is the headline: it is the figure that answers "is this
// shift worth staying on", so it sits at the top of the dashboard and carries the
// colour. It is only shown for a confirmed number on the sheet.
function renderHero() {
  const box = el('hero-position');
  const value = el('hero-position-value');
  const note = el('hero-position-note');
  if (!box || !value) return;
  const position = state.position || {};
  if (!position.counted || position.value == null) {
    box.classList.add('hidden');
    return;
  }
  box.classList.remove('hidden');
  box.dataset.state = position.state || 'unknown';
  value.textContent = money(position.value);
  const rate = Number(position.rate) || 0;
  const hours = Number(position.hours);
  note.textContent = `${money(position.revenue)} credited − ${money(rate)} × ${Number.isFinite(hours) ? hours.toFixed(2) : '0'}h on the clock`;
}

/* ---------------------------------------------------------------- identity */

function renderIdentity() {
  const own = state.own;
  const limit = Number(state.threshold.value) || 50;
  // The gap to the target is the number he acts on: it counts, and nothing else does.
  const ownRevenue = own ? Number(own.revenue) || 0 : 0;
  const gap = Math.max(0, limit - ownRevenue);
  // Past the target the figure is how far past it he is, not zero: "$0.00 over
  // target" read as a contradiction against the bar under it.
  const over = Math.max(0, ownRevenue - limit);
  const shownGap = gap > 0 ? gap : over;
  if (ui.ownGap) {
    if (own) {
      motion.count(ui.ownGap, shownGap, (value) => money(value));
      if (ui.ownGapLabel) ui.ownGapLabel.textContent = gap > 0 ? 'to go' : 'over target';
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
      const h = state.ownHistory && state.ownHistory.seen && String(state.ownHistory.id) === String(id) ? state.ownHistory : null;
      // A sheet that has not published this shift yet is not the agent's mistake: at
      // the start of a shift his row can still be missing from the last update. That
      // reads as a quiet "waiting", never as a red "check your number".
      const fresh = (state && state.sheetFreshness) || null;
      const sheetBehind = Boolean(!h && fresh && (fresh.stale || (Number(fresh.minutesSince) || 0) > 45));
      // A number this machine has recorded is not an error: the floor sheet is a
      // smaller roster than the record, and a number it does not carry tonight is a
      // normal state. One quiet line, no red.
      ui.identityWarning.classList.toggle('quiet', Boolean(h) || sheetBehind);
      if (title) title.textContent = h || sheetBehind ? '' : 'Your number is not on the sheet';
      ui.identityWarningDetail.textContent = h
        ? `${id} is not on tonight's floor sheet. Everything below is what this machine has recorded${h.lastDay ? `, last on ${h.lastDay}` : ''}.`
        : sheetBehind
          ? `The sheet has not published this shift yet${fresh.minutesSince != null ? ` (last update ${fresh.minutesSince} minutes ago)` : ''}. Your numbers appear as soon as it does.`
          : `${id} is not on tonight's sheet, and this machine has never seen that number. Check the number in Settings.`;
    }
  } else {
    ui.identityWarning.classList.add('hidden');
  }

  const ownHistoryCase = !own && id && state.ownHistory && state.ownHistory.seen && String(state.ownHistory.id) === String(id) ? state.ownHistory : null;
  if (ownHistoryCase) {
    // Not on tonight's sheet, but this machine has seen the number before. Everything
    // here is labelled as history and nothing is presented as tonight's figure.
    const h = ownHistoryCase;
    ui.ownName.textContent = h.name || `Agent ${id}`;
    ui.ownName.classList.remove('unknown');
    const bits = [`ID ${id}`];
    if (h.campaign) bits.push(`campaign ${h.campaign}`);
    bits.push('not on tonight\'s sheet');
    ui.ownMeta.textContent = bits.join(' · ');
    if (ui.ownGap) ui.ownGap.textContent = '—';
    if (ui.ownGapLabel) ui.ownGapLabel.textContent = 'not on tonight\'s sheet';
    if (ui.ownTargetFill) ui.ownTargetFill.style.width = '0%';
    if (ui.ownTargetText) {
      ui.ownTargetText.textContent = h.lastDay
        ? `Last on the sheet ${h.lastDay}: ${money(h.lastClose)}${h.lastHours ? ` on ${Number(h.lastHours).toFixed(2)}h` : ''}`
        : 'No day recorded for this number';
    }
    if (ui.ownTargetState) {
      ui.ownTargetState.className = 'hint';
      ui.ownTargetState.textContent = 'history, not tonight';
    }
  }

  if (own) {
    // the orbit's core carries tonight's revenue; the chips carry the target and
    // the distance from it
    const heroRevenue = el('hero-revenue');
    if (heroRevenue) heroRevenue.textContent = money(own.revenue);
    const heroId = el('own-id-badge');
    if (heroId) heroId.textContent = `#${own.id}`;
    ui.ownName.textContent = own.name;
    ui.ownName.classList.remove('unknown');
    ui.ownMeta.textContent = `campaign ${own.campaign || '—'} · profit ${money(own.profit)}`;
    const revenue = Number(own.revenue) || 0;
    ui.ownTargetFill.style.width = `${Math.max(0, Math.min(100, (revenue / limit) * 100))}%`;
    ui.ownTargetFill.className = `target-fill ${revenue >= limit ? 'reached' : ''}`;
    ui.ownTargetText.textContent = `${money(revenue)} of ${money(limit)}`;
    // The remaining amount is printed once, next to the big figure; this line only
    // says "of $50.00" and flags a reached target.
    ui.ownTargetState.textContent = revenue >= limit ? 'Target reached' : '';
    ui.ownTargetState.className = revenue >= limit ? 'reached' : 'hint';
  } else if (!ownHistoryCase && String(state.settings.ownAgentId || '') && identityConfirmed()) {
    // He continued without the sheet: the number is his, the name is still pending.
    // His own call name is the one thing that may stand in for a sheet name, and only
    // for the number this machine is bound to.
    const stored = state.settings.callName;
    const ownCall = stored && String(stored.id) === String(state.settings.ownAgentId || '') ? String(stored.name || '') : '';
    ui.ownName.textContent = ownCall || 'Name not confirmed yet';
    ui.ownName.classList.add('unknown');
    ui.ownMeta.textContent = `ID ${state.settings.ownAgentId} · waiting for the sheet to answer`;
    ui.ownTargetFill.style.width = '0%';
    ui.ownTargetText.textContent = `${money(0)} of ${money(limit)}`;
    if (ui.ownGap) ui.ownGap.textContent = money(limit);
    ui.ownTargetState.textContent = '—';
  } else if (!ownHistoryCase) {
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

  // The month he asked for: the calendar month, counted by this app from its own
  // days, day one to the last day. The master workbook's own cycle is a different
  // span and is never presented as the month.
  const month = state.masterMonth || null;
  if (ui.ownMonth) {
    const calendar = state.month || null;
    const mine = month && month.own;
    if (calendar && calendar.days) {
      ui.ownMonth.textContent =
        `${calendar.month}: ${money(calendar.profit)} profit · ${calendar.days} day${calendar.days === 1 ? '' : 's'} counted by this app, day 1 to the last day`;
      ui.ownMonth.classList.remove('hidden');
    } else if (mine && mine.profit != null) {
      const days = mine.days != null ? `${mine.days} day${mine.days === 1 ? '' : 's'}` : '';
      const rate = mine.perDay != null ? `${money(mine.perDay)} a day` : '';
      ui.ownMonth.textContent = `${month.label}: ${money(mine.profit)} profit${days ? ` · ${days}` : ''}${rate ? ` · ${rate}` : ''}`;
      ui.ownMonth.classList.remove('hidden');
    } else if (calendar && calendar.note) {
      ui.ownMonth.textContent = calendar.note;
      ui.ownMonth.classList.remove('hidden');
    } else if (month && month.error) {
      ui.ownMonth.textContent = `This month from the master sheet: ${month.error}.`;
      ui.ownMonth.classList.remove('hidden');
    } else if (month && month.label) {
      ui.ownMonth.textContent = `${month.label}: the master sheet carries no figures for this number yet.`;
      ui.ownMonth.classList.remove('hidden');
    } else {
      ui.ownMonth.classList.add('hidden');
    }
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
    // The support queue already knows who took his request. Prefilling the number
    // from it stops the app asking him to type something it is showing him on
    // another tab; the unlock stays his click.
    const taken = state.support && state.support.mine && state.support.mine.supporterId ? state.support.mine : null;
    if (taken) {
      ui.supporterId.value = String(taken.supporterId);
      ui.supporterName.textContent = taken.supporterName || `Agent ${taken.supporterId}`;
      ui.supporterName.classList.remove('unknown');
      ui.supporterMeta.textContent = `From your support request, taken at ${clockTime(taken.approvedAt)} · press Set the agent to use it`;
    } else {
      ui.supporterName.textContent = '—';
      ui.supporterName.classList.add('unknown');
      ui.supporterMeta.textContent = 'Enter the agent supporting you';
    }
  }

  const rankInfo = state.rank || {};
  if (ui.rankChip) {
    ui.rankChip.textContent = rankInfo.position
      ? `Rank ${rankInfo.position}${rankInfo.of ? ` of ${rankInfo.of}` : ''}`
      : 'Rank —';
  }

  const unlocked = Boolean(lock.unlocked);
  // Nothing is locked any more. The card names the agent he is working for, and
  // says so in those words, because "unlock" would point at a gate that is gone.
  ui.lockState.textContent = unlocked ? 'Set' : 'Not set';
  ui.lockState.className = `lock-state ${unlocked ? 'open' : ''}`;
  ui.unlockBtn.textContent = unlocked ? 'Change agent' : 'Set the agent';
  ui.unlockBtn.className = unlocked ? 'btn' : 'btn btn-gold';

  const attempt = lock.attempt;
  // Once the offers are open the card states the fact; the receipt lives in the Log.
  if (unlocked && lock.record) {
    // The card carries the state only. When it happened, and at what revenue, lives in the Log.
    // A record can carry an id without a name; never print "undefined" on the card.
    const who = lock.record.name || lock.record.agentId || 'the supporter';
    ui.supporterMessage.textContent = `Working for ${who} · above ${money(Number(state.threshold.value) || 50)}`;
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
  let later = 0;
  offers.forEach((offer) => {
    const tick = ticks[offer.id];
    if (tick === 'done') {
      // The bar is the same-day goal. An offer that pays tomorrow is work done, but
      // its money belongs to tomorrow and must not push today's bar up.
      if (bucketOf(offer) === 'sameDay') xp += offerValue(offer);
      else later += offerValue(offer);
      done += 1;
    } else if (tick === 'already') {
      already += 1;
    }
  });
  return { xp: round2(xp), done, already, later: round2(later) };
}

function renderXp() {
  const goal = Number(state.threshold.value) || 50;
  const { xp, done, already, later } = xpTotals();
  const pct = Math.max(0, Math.min(100, (xp / goal) * 100));
  const supporterName = (state.supported && state.supported.agent && state.supported.agent.name)
    || (state.lock && state.lock.record && state.lock.record.name)
    || (state.support && state.support.mine && state.support.mine.supporterName)
    || '—';

  ui.xpTitle.textContent = `XP for ${supporterName}`;
  ui.xpValue.textContent = `${money(xp)} / ${money(goal)}`;
  ui.xpFill.style.width = `${pct}%`;
  ui.xpFill.className = `xp-fill ${xp >= goal ? 'full' : ''}`;
  // A bar with nothing in it says zero, rather than reading as a line that failed
  // to draw. The track carries the mark; the fill stays empty.
  const xpBar = ui.xpFill.parentElement;
  if (xpBar) xpBar.classList.toggle('is-zero', !(xp > 0));
  const laterNote = later > 0 ? ` · ${money(later)} pays later, not in this bar` : '';
  ui.xpCount.textContent = clientName
    ? `${done} offer${done === 1 ? '' : 's'} done${already ? ` · ${already} already had` : ''}${done ? '' : ' · tick an offer to fill the bar'}${laterNote}`
    : 'No client yet';

  const finished = xp >= goal && Boolean(clientName);
  ui.finishExport.classList.toggle('hidden', !finished);
  if (finished) {
    ui.finishExport.textContent = `Export ${clientName}'s work report`;
  }
}


/**
 * The two things an agent knows at the moment he ticks an offer and nobody else
 * does: whether the team leader asked for money on it, and how many calls it took.
 * Free number for the money (20, 50, anything), three choices for the calls.
 */
function recordRow(offerId, store) {
  const wrap = document.createElement('div');
  wrap.className = 'offer-record hidden';
  const note = (text) => {
    const span = document.createElement('span');
    span.className = 'offer-record-label';
    span.textContent = text;
    return span;
  };
  const tlRow = document.createElement('div');
  tlRow.className = 'offer-record-row';
  tlRow.append(note('Team lead request?'));
  const yes = document.createElement('button');
  yes.type = 'button';
  yes.className = 'rec-btn';
  yes.dataset.tl = 'yes';
  yes.textContent = 'Yes';
  const no = document.createElement('button');
  no.type = 'button';
  no.className = 'rec-btn';
  no.dataset.tl = 'no';
  no.textContent = 'No';
  const amount = document.createElement('input');
  amount.type = 'text';
  amount.inputMode = 'decimal';
  amount.className = 'rec-amount';
  amount.placeholder = '$ amount';
  amount.setAttribute('aria-label', 'Team lead request amount');
  tlRow.append(yes, no, amount);

  const callRow = document.createElement('div');
  callRow.className = 'offer-record-row';
  callRow.append(note('Calls?'));
  const callButtons = {};
  [['1', '1 call'], ['2', '2 calls'], ['3', '3+']].forEach(([value, label]) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'rec-btn';
    button.dataset.calls = value;
    button.textContent = label;
    callButtons[value] = button;
    callRow.append(button);
  });

  const paint = () => {
    const entry = store[offerId] || {};
    yes.classList.toggle('on', entry.tlAsked === true);
    no.classList.toggle('on', entry.tlAsked === false);
    amount.classList.toggle('hidden', entry.tlAsked !== true);
    if (document.activeElement !== amount) {
      amount.value = entry.tlAmount == null ? '' : String(entry.tlAmount);
    }
    Object.entries(callButtons).forEach(([value, button]) => {
      button.classList.toggle('on', String(entry.calls || '') === value);
    });
  };
  const touch = () => {
    if (!store[offerId]) store[offerId] = { tlAsked: null, tlAmount: null, calls: null };
  };
  yes.addEventListener('click', () => {
    touch();
    store[offerId].tlAsked = store[offerId].tlAsked === true ? null : true;
    paint();
  });
  no.addEventListener('click', () => {
    touch();
    store[offerId].tlAsked = store[offerId].tlAsked === false ? null : false;
    store[offerId].tlAmount = null;
    paint();
  });
  amount.addEventListener('input', () => {
    touch();
    const raw = String(amount.value || '').replace(/[^0-9.]/g, '');
    const value = raw === '' ? null : Number(raw);
    store[offerId].tlAmount = value == null || Number.isNaN(value) ? null : value;
  });
  Object.entries(callButtons).forEach(([value, button]) => {
    button.addEventListener('click', () => {
      touch();
      store[offerId].calls = String(store[offerId].calls || '') === value ? null : Number(value);
      paint();
    });
  });

  wrap.append(tlRow, callRow);
  wrap.paint = paint;
  return wrap;
}

/** What one offer's record says, in a few words, for the Log and the export. */
function recordWords(record) {
  if (!record) return '';
  const bits = [];
  if (record.tlAsked === true) bits.push(record.tlAmount == null ? 'team lead asked' : `team lead $${record.tlAmount}`);
  else if (record.tlAsked === false) bits.push('no team lead request');
  if (record.calls != null) bits.push(`${record.calls >= 3 ? '3+' : record.calls} call${Number(record.calls) === 1 ? '' : 's'}`);
  return bits.join(' · ');
}

function buildGrid() {
  const offers = (state.offers && state.offers.list) || [];
  ui.offersGrid.textContent = '';

  // Two kinds of work, kept apart so an agent can see at a glance which offers are
  // their own selling and which are support work.
  const groups = { normal: [], support: [] };
  offers.forEach((offer) => {
    (String(offer.kind || '').toLowerCase() === 'support' ? groups.support : groups.normal).push(offer);
  });
  const groupHost = (kind, title, note) => {
    const wrap = document.createElement('div');
    wrap.className = `offer-group offer-group-${kind}`;
    const head = document.createElement('div');
    head.className = 'offer-group-head';
    const h = document.createElement('h3');
    h.textContent = title;
    const hint = document.createElement('span');
    hint.className = 'hint';
    hint.textContent = note;
    head.append(h, hint);
    wrap.append(head);
    return wrap;
  };
  const normalHost = groupHost('normal', 'Normal offers', 'your own selling');
  const supportHost = groupHost('support', 'Support offers', 'support work you take for someone else');
  ui.offersGrid.append(normalHost, supportHost);

  offers.forEach((offer) => {
    const isSupport = String(offer.kind || '').toLowerCase() === 'support';
    const host = isSupport ? supportHost : normalHost;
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

    // Counted or pending, on the card itself: a same-day offer counts when it is
    // ticked, an offer that pays later stays pending until it pays.
    const state = document.createElement('span');
    state.className = 'offer-state pending';
    state.dataset.state = 'pending';
    state.textContent = 'pending';

    const record = recordRow(offer.id, records);
    box.append(top, name, notes, ticksRow, flag, state, record);
    box.addEventListener('click', (event) => {
      const button = event.target.closest('.tick');
      if (!button) return;
      if (!clientName) return;
      const kind = button.dataset.kind;
      if (ticks[offer.id] === kind) {
        delete ticks[offer.id];
        delete records[offer.id];
      } else {
        ticks[offer.id] = kind;
      }
      sounds.tap();
      updateGridState();
      box.classList.remove('pulse');
      void box.offsetWidth;
      box.classList.add('pulse');
    });

    host.appendChild(box);
  });

  // An empty kind says so instead of leaving a blank section.
  [['normal', normalHost], ['support', supportHost]].forEach(([kind, host]) => {
    if (groups[kind].length) return;
    const empty = document.createElement('p');
    empty.className = 'hint offer-group-empty';
    empty.textContent = kind === 'support'
      ? 'No support offers in this list.'
      : 'No normal offers in this list.';
    host.append(empty);
  });
}

function updateGridState() {
  const unlocked = Boolean(state.lock && state.lock.unlocked);
  const armed = Boolean(clientName.trim());
  const offers = (state.offers && state.offers.list) || [];

  // No page-level lock: the Offers tab always works. What the supporter number
  // opens is the same-day offers, and only those. A normal offer is the agent's own
  // selling and has nothing to do with anyone's number.
  ui.offersGrid.classList.remove('locked');
  ui.offersGrid.classList.toggle('idle', !armed);
  ui.offersGrid.classList.toggle('lit', armed);

  offers.forEach((offer) => {
    const box = ui.offersGrid.querySelector(`[data-offer-id="${offer.id}"]`);
    if (!box) return;
    const tick = ticks[offer.id];
    box.classList.toggle('is-done', tick === 'done');
    box.classList.toggle('is-already', tick === 'already');
    const recordBox = box.querySelector('.offer-record');
    if (recordBox) {
      recordBox.classList.toggle('hidden', tick !== 'done');
      if (recordBox.paint) recordBox.paint();
    }
    const flag = box.querySelector('.offer-flag');
    flag.textContent = tick === 'done' ? 'done' : tick === 'already' ? 'already has' : '';
    flag.classList.toggle('hidden', !tick);
    const sameDay = bucketOf(offer) === 'sameDay';
    const stateChip = box.querySelector('.offer-state');
    if (stateChip) {
      const counted = Boolean(tick) && sameDay;
      const label = counted ? 'counted' : !sameDay && tick ? 'pending · pays later' : 'pending';
      stateChip.textContent = label;
      stateChip.classList.toggle('counted', counted);
      stateChip.classList.toggle('pending', !counted);
      stateChip.dataset.state = counted ? 'counted' : 'pending';
    }
    box.classList.toggle('delayed', !sameDay);
    box.querySelectorAll('.tick').forEach((button) => {
      button.disabled = !armed;
      button.classList.toggle('done', button.dataset.kind === 'done' && tick === 'done');
      button.classList.toggle('already', button.dataset.kind === 'already' && tick === 'already');
    });
  });

  renderXp();
}

/**
 * What to do now: the coach's own words, computed in the main process from the Log,
 * the offers it has loaded and the shift clock. The renderer only prints it.
 */
function renderCoach() {
  const coach = (state && state.coach) || null;
  if (!ui.coachTitle) return;
  if (!coach) {
    ui.coachTitle.textContent = 'The coach has nothing to say yet.';
    if (ui.coachWindow) ui.coachWindow.textContent = '';
    if (ui.coachSuggestions) ui.coachSuggestions.innerHTML = '';
    if (ui.coachNote) ui.coachNote.textContent = '';
    return;
  }
  ui.coachTitle.textContent = coach.title || '';
  if (ui.coachWindow) {
    const goal = coach.goal;
    ui.coachWindow.textContent = goal
      ? `${money(goal.counted)} counted · ${money(goal.remaining)} to go · ${goal.windowText} left`
      : 'no shift running';
  }
  if (ui.coachSuggestions) {
    ui.coachSuggestions.innerHTML = '';
    (coach.suggestions || []).forEach((offer) => {
      const chip = document.createElement('span');
      chip.className = 'coach-offer';
      chip.textContent = `${offer.name} · ${offer.reason}`;
      ui.coachSuggestions.appendChild(chip);
    });
    if (!(coach.suggestions || []).length) {
      const none = document.createElement('span');
      none.className = 'coach-none';
      none.textContent = 'No offer to suggest right now.';
      ui.coachSuggestions.appendChild(none);
    }
  }
  if (ui.coachNote) ui.coachNote.textContent = coach.note || '';
}

function renderOffersTab() {
  renderCoach();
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
    || (state.support && state.support.mine && state.support.mine.supporterName)
    || '—';
  const supporterRevenue = state.supported && state.supported.agent ? state.supported.agent.revenue : null;
  ui.offersSupporter.textContent = `Supporter: ${supporterName}${supporterRevenue != null ? ` · ${money(supporterRevenue)}` : ''}`;

  const offerList = (state.offers && state.offers.list) || [];
  const supportCount = offerList.filter((offer) => String(offer.kind || '').toLowerCase() === 'support').length;
  const sameDayCount = Number(counts.sameDay) || 0;
  // The counter says what is on the page: how many offers there are, and how many
  // of them pay the same day. Support offers are named only when there are some.
  ui.offersMeta.textContent =
    `${counts.total} offers available · ${sameDayCount} pay same day` +
    (supportCount ? ` · ${supportCount} support` : '');

  // No lock on this tab at all. An agent fills offers while he works, supporter or
  // not: the only difference between this tab and Support is whose sale it is.

  const signature = `${unlocked}|${(state.offers && state.offers.list ? state.offers.list.length : 0)}`;
  if (signature !== gridSignature) {
    buildGrid();
    gridSignature = signature;
  }
  updateGridState();
}

/* ---------------------------------------------------------------- breaks */

let breaksBuilt = false;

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

    // An unset time is a button that says so and opens the picker, never the
    // browser's empty field: "--:-- --" sitting where a value belongs reads as a
    // value that failed to load. The input still holds the time; it is only shown
    // once there is one, or once he presses the button.
    const field = document.createElement('div');
    field.className = 'br-time';
    const time = document.createElement('input');
    time.type = 'time';
    // No company-wide break clock: an agent's break has the time the agent set for
    // themselves, and an unset one stays empty rather than borrowing a default.
    time.value = item.time || '';
    time.dataset.breakTime = item.id;
    const setTime = document.createElement('button');
    setTime.type = 'button';
    setTime.className = 'br-time-set';
    setTime.textContent = 'Set time';
    if (!item.time) {
      field.classList.add('is-empty');
      li.classList.add('no-break-time');
      hint.textContent = `${item.hint} · no time set`;
    }
    setTime.addEventListener('click', () => {
      field.classList.remove('is-empty');
      time.focus();
      if (typeof time.showPicker === 'function') {
        try {
          time.showPicker();
        } catch {
          /* no picker available here; the field is still there to type in */
        }
      }
    });
    field.append(time, setTime);
    time.addEventListener('change', async () => {
      const nextTimes = { ...(state.breakTimes || {}) };
      nextTimes[item.id] = time.value;
      field.classList.toggle('is-empty', !time.value);
      render(await api.setBreakTimes(nextTimes));
      ui.status.textContent = time.value
        ? `${item.label} set to ${time.value}`
        : `${item.label} time cleared`;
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

    li.append(name, field, count, allow, actions);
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
  const inShift = Boolean(state.shift && state.shift.inShift);

  ui.breaksMeta.textContent = `${data.remaining ? data.remaining.short : 0} short · ${data.remaining ? data.remaining.lunch : 0} lunch ${inShift ? 'left' : 'on the plan'} · ${data.totalTakenMin || 0} min taken today`;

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
      count.textContent = 'No time set';
    } else if (item.minutesUntilDue <= 0) {
      // Past its allowance a window is gone, not due: "due now" seven hours later
      // is the same lie as a blank value, in a more confident voice.
      const late = -item.minutesUntilDue;
      count.textContent = late > (item.allowanceMin || 15)
        ? `Missed · was due ${clockFromText(item.time)}`
        : 'due now';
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
      ? `Next: ${next.label} at ${clockFromText(next.time)}${
        next.minutesUntilDue > 0
          ? ` · in ${duration(next.minutesUntilDue)}`
          : -next.minutesUntilDue > (next.allowanceMin || 15)
            ? ' · missed, take it when you can'
            : ' · due now'
      }.`
      : (Object.keys(state.breakTimes || {}).length ? 'No break left to take this shift.' : 'No break times set for this agent. Set each break\'s time in its row.');
  }

  ui.overrunMeta.textContent = data.overrunMin ? `${data.overrunMin} min over today` : 'none today';
  ui.breakLog.textContent = '';
  const taken = plan.filter((item) => item.entry && item.entry.endedAt);
  if (taken.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No breaks yet.';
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
    li.textContent = 'No unlocks yet.';
    list.appendChild(li);
    return;
  }
  // The same supporter unlocked again within a few minutes is one event, not four:
  // the list keeps the newest time and says how many times it happened.
  const MINUTE = 60000;
  const rows = [];
  entries
    .slice()
    .sort((a, b) => new Date(b.at) - new Date(a.at))
    .forEach((entry) => {
      const last = rows[rows.length - 1];
      const same =
        last &&
        String(last.entry.agentId) === String(entry.agentId) &&
        new Date(last.entry.at).getTime() - new Date(entry.at).getTime() <= 15 * MINUTE;
      if (same) {
        last.count += 1;
        last.entry = last.entry;
      } else {
        rows.push({ entry, count: 1 });
      }
    });

  rows.forEach(({ entry, count }) => {
    const li = document.createElement('li');
    const when = document.createElement('span');
    when.className = 'when';
    when.textContent = clockTime(entry.at);
    const who = document.createElement('span');
    who.className = 'who';
    who.textContent = `${entry.name} · ${entry.agentId}`;
    const amount = document.createElement('span');
    amount.className = 'amount';
    amount.textContent = `${money(entry.revenue)} at unlock${count > 1 ? ` · ×${count}` : ''}`;
    li.append(when, who, amount);
    list.appendChild(li);
  });
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** "Wed 30 Dec", from the day key the row carries. */
function dayLabel(date) {
  const text = String(date || '');
  const parsed = new Date(`${text}T12:00:00`);
  if (Number.isNaN(parsed.getTime())) return text;
  return `${WEEKDAY_NAMES[parsed.getDay()]} ${parsed.getDate()} ${MONTH_NAMES[parsed.getMonth()]}`;
}

function todayKey() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

// Which day the Log screen is showing. Null means "not chosen yet", and then the
// shift he is on wins: opening the log on an old day would hide tonight's work.
let logDayChoice = null;

function pickLogDay(days) {
  const dates = (days || []).map((day) => day.date);
  if (logDayChoice && (logDayChoice === 'all' || dates.includes(logDayChoice))) return logDayChoice;
  const shiftDate = String((state.shift && state.shift.shiftDate) || '');
  if (shiftDate && dates.includes(shiftDate)) return shiftDate;
  return dates.length ? dates[0] : 'all';
}

function renderLogDays(days, choice) {
  if (!ui.logDay) return;
  const all = (state.log && state.log.rows) || [];
  const options = [
    { value: 'all', label: `All days · ${all.length} ${all.length === 1 ? 'client' : 'clients'}` }
  ].concat(
    (days || []).map((day) => ({
      value: day.date,
      label: `${dayLabel(day.date)}${day.date === todayKey() ? ' (today)' : ''} · ${day.clients} ${
        day.clients === 1 ? 'client' : 'clients'
      }`
    }))
  );
  const signature = options.map((option) => `${option.value}:${option.label}`).join('|');
  if (ui.logDay.dataset.signature !== signature) {
    ui.logDay.textContent = '';
    options.forEach((option) => {
      const node = document.createElement('option');
      node.value = option.value;
      node.textContent = option.label;
      ui.logDay.appendChild(node);
    });
    ui.logDay.dataset.signature = signature;
  }
  if (ui.logDay.value !== choice) ui.logDay.value = choice;
}

function renderLog() {
  const log = state.log || { rows: [], totals: {} };
  const days = log.days || [];
  const dayChoice = pickLogDay(days);
  const chosenDay = dayChoice === 'all' ? null : (days.find((day) => day.date === dayChoice) || null);
  // One day at a time: the rows and the totals under them are the same day, so a
  // figure and the clients it came from can never disagree.
  const rows = chosenDay
    ? (log.rows || []).filter((row) => String(row.shiftDate || row.date || '') === chosenDay.date)
    : (log.rows || []);
  renderLogDays(days, dayChoice);
  const record = state.targetRecord;

  if (record) {
    const mins = minutesToTarget(record);
    // Outside the shift there is no "into the shift" to count: the reading belongs
    // to the shift that just ended, and saying 0m beside a 4:00 AM clock is the
    // closed shift described with the open shift's numbers.
    const pendingShift = Boolean(state.shift && !state.shift.inShift && state.shift.state === 'before');
    if (mins != null) {
      // Two true numbers, two different measures. This one is elapsed since the
      // 4:00 PM start, so it says so instead of borrowing the login figure's word.
      const pastShift = mins > 540 || pendingShift;
      ui.targetBig.textContent = pendingShift
        ? `${clockTime(record.at)} · after the last shift ended`
        : pastShift
          ? `${clockTime(record.at)} · ${formatMinutes(mins)} after the start`
          : `${clockTime(record.at)} · ${formatMinutes(mins)} into the shift`;
      ui.targetBig.classList.add('reached');
      // The figure is the revenue the sheet showed at the first reading at or above
      // the target, which is not the target itself: name both so the panel never
      // says "Time to $50" over a $92.40 that looks like a mistake.
      const limit = Number((state.threshold && state.threshold.value) || 50);
      // A shift is nine hours. A reading past that did not happen inside the shift,
      // it happened after it ended, and printing "10h 06m after the start" invites
      // him to read it as the moment he crossed. Say which it is.
      const afterShift = mins > 540 || pendingShift;
      const shiftEndClock = state.shift && state.shift.end ? clockTime(new Date(state.shift.end).getTime()) : '1:00 AM';
      ui.targetSub.textContent = pendingShift
        ? `${record.name || 'Your agent'} was first seen at or above ${money(limit)} at ${clockTime(record.at)}, after the shift that ended at ${shiftEndClock}. The app was not reading the sheet when the target was crossed; the sheet showed ${money(record.revenue)} at that reading.`
        : afterShift
        ? `${record.name || 'Your agent'} was first read at or above ${money(limit)} at ${clockTime(record.at)}, after the shift had ended. The sheet showed ${money(record.revenue)} at that reading.`
        : `${record.name || 'Your agent'} first read at or above ${money(limit)} at ${clockTime(record.at)}, ${formatMinutes(mins)} after the 4:00 PM start. The sheet showed ${money(record.revenue)} at that reading.`;
    } else {
      ui.targetBig.textContent = 'Not reached yet';
      ui.targetBig.classList.remove('reached');
      ui.targetSub.textContent = 'Recorded once per shift, from the 4:00 PM start. The workbook has no column for it.';
    }
  } else {
    ui.targetBig.textContent = 'Not reached yet';
    ui.targetBig.classList.remove('reached');
    ui.targetSub.textContent = 'Recorded once per shift, from the 4:00 PM start. The workbook has no column for it.';
  }

  const supporterRecord = state.supporterTargetRecord;
  const supporterMins = supporterRecord ? minutesToTarget(supporterRecord) : null;
  ui.supporterTarget.textContent = supporterRecord && supporterMins != null
    ? `Your supporter ${supporterRecord.name} (${supporterRecord.agentId}) reached the target at ${clockTime(supporterRecord.at)} · ${formatMinutes(supporterMins)} in.`
    : "Your supporter's own target crossing: none recorded this shift.";

  const totals = chosenDay || log.totals || {};
  const count = (n, word) => `${n} ${word}${Number(n) === 1 ? '' : 's'}`;
  const dayName = chosenDay ? `${dayLabel(chosenDay.date)}${chosenDay.date === todayKey() ? ' (today)' : ''}` : 'All days';
  // The header has to say what the total does not include as banked: support money
  // still with the team leader sits inside the row columns but not in the buckets.
  const bandState = log.band || null;
  const waitingMoney = Number(((bandState && bandState.support && bandState.support.pending) || {}).money || 0);
  const waitingCount = Number(((bandState && bandState.support && bandState.support.pending) || {}).count || 0);
  ui.logMeta.textContent = `${dayName} · ${count(rows.length, 'client')} · ${count(totals.offersCount || 0, 'offer')} · total ${money(totals.total)} · custom ${money(totals.custom)}${
    waitingCount > 0 ? ` · ${money(waitingMoney)} waiting on the team leader, not counted above` : ''
  }`;

  ui.logRows.textContent = '';
  if (rows.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 13;
    td.className = 'log-empty';
    // A day with nothing in it is not the same as an empty log, and the sentence has
    // to say which one he is looking at.
    td.textContent = chosenDay
      ? `No clients logged on ${dayLabel(chosenDay.date)}.`
      : 'No clients yet. Tick the offers above, then Add client.';
    tr.appendChild(td);
    ui.logRows.appendChild(tr);
    return;
  }

  // New rows are marked by a 3px gold left bar for two seconds, not by a fade:
  // a fade hides the value for the length of the animation.
  const knownIds = renderLog.knownIds || new Set();
  const nextIds = new Set();
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    nextIds.add(row.id);
    if (knownIds.size && !knownIds.has(row.id)) {
      tr.classList.add('new-row');
      setTimeout(() => tr.classList.remove('new-row'), 2000);
    }
    const target = rowTargetFor(row);
    const cells = [
      [window.taskSupport.formatClockText(row.time), ''],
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
      if (cls === 'offers') {
        // One chip per offer, so the row reads as the offers it carries rather
        // than a comma-separated sentence. Support work is yellow, always.
        const ids = Object.keys(row.perOffer || {});
        const catalogue = new Map(((state.offers && state.offers.list) || []).map((offer) => [offer.id, offer]));
        // Which support offers in this row are still with the team leader. Their
        // money stays in the row's own column, as the workbook has it, but the chip
        // says so, because unconfirmed money must not read as banked.
        const waiting = new Map();
        (Array.isArray(row.lines) ? row.lines : []).forEach((line) => {
          if (!line || !line.support) return;
          const status = String(line.support.status || 'reported').toLowerCase();
          if (status !== 'added') waiting.set(String(line.offerId), true);
        });
        if (ids.length) {
          ids.forEach((id) => {
            const offer = catalogue.get(id) || {};
            const chip = document.createElement('span');
            const support = String(offer.kind || '').toLowerCase() === 'support';
            const stillWaiting = waiting.has(String(id));
            const line = (Array.isArray(row.lines) ? row.lines : []).find((entry) => entry && String(entry.offerId) === String(id));
            const words = recordWords(line && line.record);
            chip.className = `log-offer${support ? ' support' : ''}${stillWaiting ? ' waiting' : ''}`;
            const base = stillWaiting ? `${offer.name || id} · waiting` : offer.name || id;
            chip.textContent = words ? `${base} · ${words}` : base;
            chip.title = stillWaiting
              ? `${offer.name || id} · support work · waiting on the team leader, not banked yet`
              : support
                ? `${offer.name || id} · support work`
                : offer.name || id;
            td.appendChild(chip);
          });
        } else {
          td.textContent = text;
        }
        td.title = row.offersCompleted || '';
      } else {
        td.textContent = text;
        if (cls === 'name' && row.editedAt) {
          // A changed row says so in the Log itself, so the export has no
          // ambiguity about which figures came from an edit.
          const mark = document.createElement('span');
          mark.className = 'log-edited';
          mark.textContent = 'edited';
          const when = clockTime(row.editedAt);
          mark.title = `Edited at ${when}${Number(row.edits) > 1 ? ` · ${row.edits} times` : ''}`;
          td.appendChild(mark);
        }
      }
      tr.appendChild(td);
    });
    const actions = document.createElement('td');
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'btn log-edit';
    edit.textContent = 'Edit';
    edit.addEventListener('click', () => startEdit(row));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'row-delete';
    remove.dataset.rowId = row.id;
    remove.textContent = 'Remove';
    actions.append(edit, remove);
    tr.appendChild(actions);
    ui.logRows.appendChild(tr);
  });
  renderLog.knownIds = nextIds;
}


/* ------------------------------------------------------------------- band */

/**
 * The band at the top of the log. It covers every offer the app holds, not the
 * shift, so it is read from the state the main process assembled from the rows and
 * the events file. A support offer that the team leader has not confirmed yet is
 * shown as waiting, and whether it sits inside the buckets is one setting.
 */
/* ----------------------------------------------------------- daily offers */

// One day, two sides. The sheet side is dated by the first update this app saw the
// row in - the tab carries no date of its own and only keeps the update that is
// running - and the app side is the log he entered. The pairing is decided in the
// main process from these same records; a row it could not pair says why instead
// of being forced onto something.
let dailyPickedDay = '';

function dailyDayLabel(key) {
  const text = String(key || '');
  const date = new Date(`${text}T12:00:00`);
  if (Number.isNaN(date.getTime())) return text || 'no day yet';
  return date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

function dailyWord(node, text) {
  if (!node) return;
  node.textContent = text;
  node.classList.add('is-word');
}

function dailyFigure(node, value, wordText) {
  if (!node) return;
  if (wordText) {
    dailyWord(node, wordText);
    return;
  }
  node.textContent = money(value);
  node.classList.remove('is-word');
}

function dailyChip(text, kind) {
  const chip = document.createElement('span');
  chip.className = `daily-chip ${kind || ''}`.trim();
  chip.textContent = text;
  return chip;
}

/**
 * What the sales tab has settled against his own offers, by name and delay. Counted
 * means the sheet has it; overdue means its day has passed and the sheet has not;
 * a delay the app could not read is said in words, never turned into a day.
 */
function renderSettlement() {
  const figures = document.getElementById('settle-figures');
  if (!figures) return;
  const settle = (state && state.settlement) || null;
  const when = document.getElementById('settle-when');
  const note = document.getElementById('settle-note');
  figures.textContent = '';
  if (!settle) {
    if (when) when.textContent = '';
    if (note) note.textContent = 'The settlement is worked out after the first read of the sales tab.';
    return;
  }
  if (when) when.textContent = settle.label || '';
  const rows = [
    ['Counted', (settle.counted || []).length],
    ['Pending', (settle.pending || []).length],
    ['Overdue', (settle.overdue || []).length],
    ['Delay not understood', (settle.noDelay || []).length]
  ];
  rows.forEach(([label, value]) => {
    const cell = document.createElement('div');
    cell.className = 'settle-figure';
    const name = document.createElement('span');
    name.className = 'hint';
    name.textContent = label;
    const figure = document.createElement('strong');
    figure.textContent = String(value);
    cell.append(name, figure);
    figures.appendChild(cell);
  });
  if (note) {
    if (!settle.read) {
      note.textContent = 'The sales tab has not been read on this machine yet, so nothing is settled and nothing is claimed.';
    } else if (!settle.offers) {
      note.textContent = 'No offers are loaded, so a sales line cannot be matched to one of his.';
    } else {
      const unmatched = (settle.unmatched || []).length;
      note.textContent = `${settle.lines} line${settle.lines === 1 ? '' : 's'} in his block of the sales tab · ${unmatched} not one of his offers · an offer is only counted when the sheet carries it.`;
    }
  }
}

function renderDailyOffers() {
  renderSettlement();
  const view = (state && state.dailyOffers) || null;
  const body = ui.dailyCreditedBody;
  if (!body) return;

  const settings = (state && state.settings) || {};
  // The tab is this machine's own number, exactly like the month on Rank: another
  // number typed in the Your agent field does not open somebody else's offers.
  const confirmed =
    Boolean(settings.ownAgentConfirmedId) &&
    String(settings.ownAgentConfirmedId) === String(settings.ownAgentId);

  const days = (view && view.days) || [];
  if (ui.dailyDay) {
    const wanted = days.some((entry) => entry.day === dailyPickedDay)
      ? dailyPickedDay
      : (view && view.day) || '';
    ui.dailyDay.textContent = '';
    if (!days.length) {
      const option = document.createElement('option');
      option.value = '';
      option.textContent = 'no day yet';
      ui.dailyDay.append(option);
      ui.dailyDay.disabled = true;
    } else {
      ui.dailyDay.disabled = false;
      days.forEach((entry) => {
        const option = document.createElement('option');
        option.value = entry.day;
        option.textContent = dailyDayLabel(entry.day);
        ui.dailyDay.append(option);
      });
      ui.dailyDay.value = wanted;
    }
    dailyPickedDay = wanted;
  }

  const picked = days.find((entry) => entry.day === (dailyPickedDay || (view && view.day))) || null;
  const totals = (picked && picked.totals) || null;
  const readError = (view && view.readError) || '';
  const everRead = Boolean(view && view.everRead);
  const creditedKnown = everRead && !readError;

  // The three figures at the top. A side that could not be read is a word, never a
  // zero: on a money screen "$0.00" is a claim he did not earn anything.
  if (!confirmed) {
    dailyWord(ui.dailyCreditedMoney, 'not confirmed');
    dailyWord(ui.dailyLoggedMoney, 'not confirmed');
    dailyWord(ui.dailyMatched, 'not confirmed');
  } else {
    if (!everRead) dailyWord(ui.dailyCreditedMoney, 'not read yet');
    else if (readError) dailyWord(ui.dailyCreditedMoney, 'could not read');
    else if (!totals || !totals.creditedRows) dailyWord(ui.dailyCreditedMoney, 'nothing credited');
    else dailyFigure(ui.dailyCreditedMoney, totals.creditedMoney);

    if (!totals || !totals.loggedLines) dailyWord(ui.dailyLoggedMoney, 'nothing logged');
    else dailyFigure(ui.dailyLoggedMoney, totals.loggedMoney);

    if (!creditedKnown || !totals || !totals.creditedRows) dailyWord(ui.dailyMatched, 'nothing to match');
    else {
      ui.dailyMatched.textContent = `${totals.matchedRows} of ${totals.creditedRows}`;
      ui.dailyMatched.classList.remove('is-word');
    }
  }

  if (ui.dailyCreditedNote) {
    ui.dailyCreditedNote.textContent = !confirmed || !creditedKnown
      ? ''
      : `${(totals && totals.creditedRows) || 0} offer row${((totals && totals.creditedRows) || 0) === 1 ? '' : 's'} · ${(totals && totals.creditedSales) || 0} sales`;
  }
  if (ui.dailyLoggedNote) {
    // Which day each figure belongs to, in the note under it: today's money alone in
    // the figure, and tomorrow's and later named apart so nothing reads as paid today.
    const lines = (totals && totals.loggedLines) || 0;
    const laterBits = [];
    if (totals && totals.loggedNextDay) laterBits.push(`${money(totals.loggedNextDay)} tomorrow`);
    if (totals && totals.loggedLater) laterBits.push(`${money(totals.loggedLater)} later`);
    const settledCounted = new Set(((state.settlement && state.settlement.counted) || []).map(String));
    const settledOpen = ((picked && picked.logged) || []).filter(
      (line) => line && line.state !== 'counted' && settledCounted.has(String(line.lineId || ''))
    ).length;
    const openNow = Math.max(0, ((totals && totals.openLines) || 0) - settledOpen);
    ui.dailyLoggedNote.textContent = !confirmed
      ? ''
      : `${lines} line${lines === 1 ? '' : 's'} · ${openNow} still open${laterBits.length ? ` · ${laterBits.join(' · ')}` : ''}`;
  }
  if (ui.dailyMatchedNote) {
    ui.dailyMatchedNote.textContent = creditedKnown && totals && totals.creditedRows
      ? `${money(totals.matchedMoney)} of ${money(totals.creditedMoney)} accounted for`
      : '';
  }

  if (ui.dailySource) {
    const bits = [];
    if (view && view.readAt) {
      bits.push(`sales tab read ${clockTime(view.readAt)}${view.label ? ` · ${view.label}` : ''}`);
    } else {
      bits.push('the sales tab has not been read yet');
    }
    if (readError) bits.push(`the last read failed: ${readError}`);
    bits.push('a credited row is dated by the first update this app saw it in');
    bits.push('days follow the shift clock, so 4 PM to 1 AM is one day');
    ui.dailySource.textContent = bits.join(' · ');
  }

  const offers = (view && view.offers) || [];
  const links = { ...((view && view.links) || {}) };
  const saveLinks = () => {
    if (!api || !api.saveSettings) return;
    api.saveSettings({ offerLinks: links }).catch(() => {});
  };

  body.textContent = '';
  const creditedRows = (picked && picked.credited) || [];
  creditedRows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.className = `daily-row ${row.state}`;

    const name = document.createElement('td');
    const title = document.createElement('b');
    title.textContent = row.name || row.key;
    name.append(title);
    if (row.delayLabel) name.append(dailyChip(row.delayLabel, 'delay'));
    const note = document.createElement('small');
    note.textContent = row.state === 'matched' ? row.basis : row.why || '';
    name.append(note);

    const sales = document.createElement('td');
    sales.className = 'num';
    sales.textContent = String(row.sales || 0);

    const moneyCell = document.createElement('td');
    moneyCell.className = 'num';
    moneyCell.textContent = money(row.revenue);

    const status = document.createElement('td');
    if (row.state === 'matched') status.append(dailyChip('matched', 'ok'));
    else if (row.state === 'unmatched') status.append(dailyChip('not matched', 'warn'));
    else status.append(dailyChip('no app offer', 'off'));

    const linkCell = document.createElement('td');
    linkCell.className = 'daily-link';
    const linkedOffer = offers.find((offer) => offer.id === row.offerId) || null;
    if (linkedOffer && row.state !== 'unlinked') {
      linkCell.textContent = linkedOffer.name;
    } else {
      // The sheet's offers and the app's list are two different lists. When the app
      // has no line with this name, he says once which offer it is; from then on the
      // pair is compared on count and money like any other.
      const select = document.createElement('select');
      select.className = 'daily-link-select';
      select.setAttribute('aria-label', 'Which app offer this is');
      const none = document.createElement('option');
      none.value = '';
      none.textContent = 'not in my list';
      select.append(none);
      offers.forEach((offer) => {
        const option = document.createElement('option');
        option.value = offer.id;
        option.textContent = offer.name;
        select.append(option);
      });
      select.value = links[row.key] || '';
      select.addEventListener('change', () => {
        if (select.value) links[row.key] = select.value;
        else delete links[row.key];
        saveLinks();
      });
      linkCell.append(select);
    }

    tr.append(name, sales, moneyCell, status, linkCell);
    body.appendChild(tr);
  });

  if (ui.dailyCreditedHead) {
    ui.dailyCreditedHead.textContent = confirmed && picked ? `credited on ${dailyDayLabel(picked.day)}` : '';
  }
  if (ui.dailyCreditedEmpty) {
    let text = '';
    if (!confirmed) {
      text = 'Confirm your agent number at the top of the app to see your own offers. Another number typed in the Your agent field does not open their day.';
    } else if (!everRead) {
      text = 'The sales tab has not been read yet. It is read every half hour, and the first read is what dates every credited row it finds.';
    } else if (readError) {
      text = `The sales tab could not be read, so this side is unknown rather than empty: ${readError}. Nothing here is a zero.`;
    } else if (!creditedRows.length) {
      text = 'Nothing credited to you on this day.';
    }
    ui.dailyCreditedEmpty.textContent = text;
    ui.dailyCreditedEmpty.classList.toggle('hidden', !text);
  }

  if (ui.dailyLoggedBody) {
    ui.dailyLoggedBody.textContent = '';
    // One reading, not two: an offer the sales tab has counted is counted here too,
    // even when the older per-update matching did not pair it. The settlement is the
    // one that reads the sheet by name and delay, and it never un-counts.
    const settledCounted = new Set(((state.settlement && state.settlement.counted) || []).map(String));
    const lines = ((picked && picked.logged) || []).slice().sort((a, b) => String(a.time).localeCompare(String(b.time)));
    lines.forEach((line) => {
      const tr = document.createElement('tr');
      tr.className = `daily-row ${line.state}`;
      const name = document.createElement('td');
      const title = document.createElement('b');
      title.textContent = line.name;
      name.append(title);
      if (line.customer) {
        const note = document.createElement('small');
        note.textContent = line.customer;
        name.append(note);
      }
      const time = document.createElement('td');
      time.textContent = line.time ? window.taskSupport.formatClock(`${line.day}T${line.time}:00`) || line.time : '—';
      const moneyCell = document.createElement('td');
      moneyCell.className = 'num';
      moneyCell.textContent = money(line.amount);
      const status = document.createElement('td');
      if (line.state === 'counted') {
        status.append(dailyChip(`counted on ${dailyDayLabel(line.creditedDay)}`, 'ok'));
      } else if (settledCounted.has(String(line.lineId || ''))) {
        status.append(dailyChip('counted by the sales tab', 'ok'));
      } else {
        status.append(dailyChip('still open', 'warn'));
      }
      tr.append(name, time, moneyCell, status);
      ui.dailyLoggedBody.appendChild(tr);
    });
    if (ui.dailyLoggedHead) {
      ui.dailyLoggedHead.textContent = confirmed && picked ? `logged on ${dailyDayLabel(picked.day)}` : '';
    }
    if (ui.dailyLoggedEmpty) {
      let text = '';
      if (!confirmed) {
        text = 'Confirm your agent number at the top of the app to see your own offers.';
      } else if (!lines.length) {
        text = 'Nothing logged in the app for this day. Offers are entered on the Log tab.';
      }
      ui.dailyLoggedEmpty.textContent = text;
      ui.dailyLoggedEmpty.classList.toggle('hidden', !text);
    }
  }
}

/* ------------------------------------------------------------------- chat */

// The chat with Nagham, inside Settings and on his account only. Silent by design:
// nothing here raises a notification or a sound, and the only thing outside the
// card is the small count beside the Settings name, which clears when he opens it.
let chatReading = false;
let chatClearArmed = false;

function chatClock(value) {
  if (!value) return '';
  try {
    return window.taskSupport.formatClock(value) || '';
  } catch {
    return '';
  }
}

function chatStatusWord(message) {
  if (message.from !== 'user') return '';
  if (message.status === 'failed') return 'not sent';
  if (message.status === 'sending') return 'sending';
  return 'sent';
}

let chatWasVisible = false;

function renderChat() {
  const data = (state && state.chat) || null;
  if (!ui.chatCard) return;
  const visible = Boolean(data && data.visible);
  ui.chatCard.classList.toggle('hidden', !visible);
  const becameVisible = visible && !chatWasVisible;
  chatWasVisible = visible;
  const unread = Number((data && data.unread) || 0);

  // The count beside Settings. It is inside the app, not a Windows notification,
  // and it is the only thing that says a reply came.
  if (ui.chatDot) {
    ui.chatDot.textContent = unread > 9 ? '9+' : String(unread || '');
    ui.chatDot.classList.toggle('hidden', !visible || !unread);
    ui.chatDot.setAttribute('aria-label', unread ? `${unread} unread from Nagham` : 'no unread chat');
  }
  if (!visible) return;

  if (ui.chatMeta) {
    const last = chatClock(data.lastReplyAt);
    const bits = [data.sample ? 'sample mailbox' : 'your mailbox'];
    if (last) bits.push(`last reply ${last}`);
    ui.chatMeta.textContent = bits.join(' · ');
  }
  if (ui.chatUnread) {
    ui.chatUnread.textContent = unread ? `${unread} new` : '';
    ui.chatUnread.classList.toggle('hidden', !unread);
  }
  if (ui.chatNote) {
    // A mailbox that could not be reached says so, in the same line that says which
    // mailbox this is: the screen never leaves a failure to be guessed at. A send
    // that failed keeps its own reason here until something goes through.
    let note = '';
    if (data.sendError) note = `The message did not send: ${data.sendError}`;
    else if (data.error) note = `The mailbox could not be reached: ${data.error}`;
    else if (data.sample) note = 'Sample mailbox: these messages stay on this machine and nothing leaves it. The real one is not connected yet.';
    ui.chatNote.textContent = note;
    ui.chatNote.classList.toggle('hidden', !note);
  }
  if (ui.chatDiag) {
    // The line that answers "why": which mailbox, which account it is signed in as,
    // which number, and whether that number is linked to the account yet.
    const d = data.diagnostics || null;
    let diag = '';
    if (d) {
      const bits = [`Mailbox: ${d.mode}`];
      bits.push(d.email ? `account ${d.email}` : 'no account signed in');
      if (d.uid) bits.push(`id ${d.uid}`);
      if (d.number) bits.push(`number ${d.number}`);
      bits.push(d.bound ? 'linked to this account' : 'not linked to this account yet');
      diag = bits.join(' · ');
    }
    ui.chatDiag.textContent = diag;
    ui.chatDiag.classList.toggle('hidden', !diag);
  }

  const messages = (data.messages || []).slice();
  // The newest message of his that the other side has read: that one bubble carries
  // the word, instead of repeating it under every line.
  let lastSeen = '';
  messages.forEach((message) => {
    if (message.from === 'user' && message.seen) lastSeen = message.clientId || message.id || '';
  });
  if (ui.chatLog) {
    const atBottom = ui.chatLog.scrollHeight - ui.chatLog.scrollTop - ui.chatLog.clientHeight < 40;
    ui.chatLog.textContent = '';
    messages.forEach((message) => {
      const row = document.createElement('div');
      row.className = `chat-msg ${message.from === 'user' ? 'mine' : 'theirs'}`;
      const bubble = document.createElement('div');
      bubble.className = 'chat-bubble';
      if (message.image && message.image.path) {
        // The picture comes from the mailbox, not from this machine, so it is asked
        // for once and then shown. A picture that is gone says it is gone instead of
        // leaving an empty frame.
        const frame = document.createElement('div');
        frame.className = 'chat-image-frame';
        const note = document.createElement('p');
        note.className = 'chat-image-note';
        note.textContent = 'Picture';
        frame.append(note);
        if (api && api.chatPicture) {
          api.chatPicture({ path: message.image.path, contentType: message.image.contentType })
            .then((answer) => {
              if (answer && answer.url) {
                const img = document.createElement('img');
                img.className = 'chat-image';
                img.src = answer.url;
                img.alt = 'Picture sent in the chat';
                note.remove();
                frame.append(img);
              } else {
                note.textContent = answer && answer.error ? `The picture was removed: ${answer.error}` : 'The picture was removed.';
              }
            })
            .catch(() => {
              note.textContent = 'The picture could not be shown.';
            });
        }
        bubble.append(frame);
      }
      const text = document.createElement('p');
      text.className = 'chat-text';
      text.textContent = message.text;
      const foot = document.createElement('span');
      foot.className = 'chat-foot';
      const when = chatClock(message.at);
      const status = chatStatusWord(message);
      const seen = message.from === 'user' && message.seen && (message.clientId || message.id || '') === lastSeen;
      foot.textContent = [when, status].filter(Boolean).join(' · ');
      if (seen) {
        const tick = document.createElement('span');
        tick.className = 'chat-seen';
        tick.textContent = ' · seen by Nagham';
        foot.append(tick);
      }
      if (message.status === 'failed') {
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'chat-retry';
        retry.textContent = 'Send again';
        retry.addEventListener('click', () => {
          if (api && api.chatRetry) api.chatRetry({ clientId: message.clientId }).catch(() => {});
        });
        foot.append(' · ', retry);
      }
      if (message.text) bubble.append(text);
      bubble.append(foot);
      if (message.status === 'failed' && message.error) {
        const why = document.createElement('p');
        why.className = 'chat-fail-reason';
        why.textContent = message.error;
        bubble.append(why);
      }
      row.append(bubble);
      ui.chatLog.append(row);
    });
    if (atBottom || !chatWasVisible) ui.chatLog.scrollTop = ui.chatLog.scrollHeight;
  }
  if (becameVisible && ui.chatLog) ui.chatLog.scrollTop = ui.chatLog.scrollHeight;
  if (ui.chatEmpty) {
    // An empty box only says "nothing here yet" when the mailbox actually answered.
    // After a failed read the box says it could not be read, not that it is empty.
    ui.chatEmpty.textContent = data.error
      ? 'The mailbox could not be reached, so there is nothing to show yet.'
      : 'Nothing here yet. Write something and it goes to Nagham.';
    ui.chatEmpty.classList.toggle('hidden', messages.length > 0);
  }

  // He is looking at it: the count goes away.
  if (currentView === 'settings' && unread > 0 && !chatReading && api && api.chatRead) {
    chatReading = true;
    api.chatRead().catch(() => {}).finally(() => { chatReading = false; });
  }
}

async function sendChat() {
  if (!ui.chatText || !api || !api.chatSend) return;
  const text = ui.chatText.value;
  if (!String(text || '').trim()) return;
  ui.chatSend.disabled = true;
  const result = await api.chatSend({ text }).catch((error) => ({ sent: false, error: String((error && error.message) || error) }));
  ui.chatSend.disabled = false;
  if (result && result.sent) {
    ui.chatText.value = '';
    if (ui.chatNote) ui.chatNote.textContent = '';
  } else if (ui.chatNote) {
    ui.chatNote.textContent = (result && result.error) || 'That did not send.';
    ui.chatNote.classList.remove('hidden');
  }
  ui.chatText.focus();
}

function renderBand() {
  const log = state.log || {};
  const days = log.days || [];
  const dayChoice = pickLogDay(days);
  const chosenDay = dayChoice === 'all' ? null : (days.find((day) => day.date === dayChoice) || null);
  // The buckets follow the day the log is showing. "Counted today" over yesterday's
  // rows would be a number about a day he is not looking at.
  const bandState = (chosenDay ? chosenDay.band : log.band) || null;
  if (ui.bandCaption) {
    ui.bandCaption.textContent = chosenDay
      ? `Offers in the app for ${dayLabel(chosenDay.date)}${chosenDay.date === todayKey() ? ' (today)' : ''}: the day picked in the log, not the whole file.`
      : 'Offers in the app: every offer entered since the app was installed, not just this shift.';
  }
  const cash = (value) => money(Number(value) || 0);
  const offers = (n) => `${n} ${Number(n) === 1 ? 'offer' : 'offers'}`;

  const put = (moneyEl, countEl, bucket, emptyWord, word) => {
    const cell = bucket || { count: 0, money: 0 };
    moneyEl.textContent = cash(cell.money);
    if (Number(cell.count) === 0) countEl.textContent = emptyWord;
    else countEl.textContent = word === 'entry'
      ? `${cell.count} ${Number(cell.count) === 1 ? 'entry' : 'entries'}`
      : offers(cell.count);
  };

  put(ui.bandTodayMoney, ui.bandTodayCount, bandState && bandState.today, '0 offers');
  put(ui.bandTomorrowMoney, ui.bandTomorrowCount, bandState && bandState.tomorrow, '0 offers');
  put(ui.bandLaterMoney, ui.bandLaterCount, bandState && bandState.afterTomorrow, '0 offers');
  put(ui.bandCustomMoney, ui.bandCustomCount, bandState && bandState.custom, 'no entries', 'entry');

  const support = (bandState && bandState.support) || { pending: {}, confirmed: {} };
  const pending = support.pending || { count: 0, money: 0 };
  const confirmed = support.confirmed || { count: 0, money: 0 };
  const parts = [];
  if (Number(confirmed.count) > 0) {
    parts.push(`${offers(confirmed.count)} confirmed by the team leader · ${cash(confirmed.money)}`);
  }
  if (Number(pending.count) > 0) {
    const counted = bandState && bandState.includePendingSupport;
    parts.push(
      `${offers(pending.count)} waiting on the team leader · ${cash(pending.money)}${
        counted ? ', already in the buckets above' : ', not in the buckets above until confirmed'
      }`
    );
  }
  ui.bandSupport.textContent = parts.length ? `Support: ${parts.join(' · ')}` : '';
  ui.bandSupport.classList.toggle('hidden', parts.length === 0);

  const lost = Number((bandState && bandState.unattributed && bandState.unattributed.count) || 0);
  ui.bandNote.textContent = lost
    ? `${offers(lost)} entered before this update could not be split by settlement, so they are not in the buckets above.`
    : '';
  ui.bandNote.classList.toggle('hidden', lost === 0);
}


/* ---------------------------------------------------------------- session */

/**
 * The Google session row in Settings. Signed out (which is every build until a
 * client id exists) the button is unavailable and says why: a control that cannot
 * work must not look like it can.
 */
let signInError = '';

function renderSession() {
  const session = state.session || { signedIn: false, configured: false };
  const button = ui.sessionSignOut;
  if (!button) return;

  // The browser build has no Google account and no way to get one: the sheet is read
  // from its public address. Saying "signed in" here would be a plain lie, and a Sign
  // out button would be a control that cannot work.
  if (window.__TS_WEB) {
    ui.sessionTitle.textContent = 'No Google account: the sheet is read from its public address.';
    ui.sessionCopy.textContent =
      'This is the browser version. The live sheet and the sales tab are read from their public addresses, so there is nothing to sign in or out of here. The master workbook and the company rebuttals need a Google sign-in, and this page does not have one.';
    button.disabled = true;
    button.textContent = 'Sign out';
    button.title = 'The browser version never signs in, so there is nothing to sign out of';
    // Not shown at all: a button that can never do anything is not a control.
    button.classList.add('hidden');
    return;
  }

  if (session.signedIn) {
    ui.sessionTitle.textContent = `Signed in${session.email ? ` as ${session.email}` : ''}.`;
    ui.sessionCopy.textContent = session.sheetConfigured
      ? 'The sheet is read as this account. Signing out clears the Google session and the sheet numbers this app read while signed in. Your log, ledger, achievements, settings and backup stay on this machine.'
      : 'Signed in, but no spreadsheet id is configured for this build, so there is still no sheet to read.';
    button.disabled = false;
    button.textContent = 'Sign out';
    button.title = 'Sign out of the Google account and clear the sheet numbers';
    return;
  }

  button.disabled = true;
  button.textContent = 'Sign out';
  button.title = 'Nobody is signed in, so there is nothing to sign out of';

  if (session.waitingForBrowser) {
    ui.sessionTitle.textContent = 'Sheet sign-in: waiting for the browser.';
    ui.sessionCopy.textContent =
      'Approve the sign-in in the browser window that just opened, then come back here. The app catches the answer on this machine and reads the sheet as that account.';
    return;
  }

  if (!session.canSignIn) {
    ui.sessionTitle.textContent = 'Sheet sign-in: not connected yet.';
    ui.sessionCopy.textContent =
      'The app reads the sheet only after someone signs in with Google and that account can open it. This build has no Google client id configured yet, so there is no button here that cannot work.';
    return;
  }

  ui.sessionTitle.textContent = 'Sheet sign-in: nobody is signed in.';
  ui.sessionCopy.textContent = signInError
    ? signInError
    : 'Sign in with Google below to read the sheet. The browser opens, you approve on Google\u2019s own page, and the app reads the sheet as that account.';
}



/* ------------------------------------------------------------ the front door */

// Sign-in comes before the app: no session, no tabs, no half-loaded shell. The one
// case that matters is a machine that is offline or whose session expired, so that
// screen says what happened and offers the same single action: sign in again.
let authError = '';
let authBusy = false;

// How long the app waits for the browser before telling the person it did not open.
const AUTH_STALL_MS = 12000;
let authStallTimer = null;
let authStalled = false;

function renderAuthGate() {
  const gate = el('auth-gate');
  if (!gate) return;
  const session = (state && state.session) || {};
  const conf = (state && state.settings) || {};
  const trial = Boolean(conf.trial);
  // In the browser build the sheet is read as the public CSV, so there is no Google
  // account to sign in with and the door would only stand in the way. The desktop
  // build is untouched: the flag exists only in the page.
  const open = !session.signedIn && !trial && !window.__TS_WEB;

  const wasOpen = !gate.classList.contains('hidden');
  gate.classList.toggle('hidden', !open);
  document.body.classList.toggle('auth-gated', open);
  if (!open) return;
  // The door arrives rather than appearing, the first time it opens and every
  // time it comes back after a failed attempt.
  if (!wasOpen) mpLand(gate.querySelector('.door') || gate.firstElementChild || gate);

  // Nothing to set up: the client id, the secret and the sheet travel inside the
  // app. One account, one button.
  if (el('auth-copy')) {
    el('auth-copy').textContent = session.waitingForBrowser
      ? 'Approve the sign-in in the browser that just opened, then come back to this window.'
      : 'Use the Google account your team leader gave access to the Tanis sheet.';
  }
  if (el('auth-error')) {
    el('auth-error').classList.toggle('hidden', !authError);
    el('auth-error').textContent = authError;
  }
  const button = el('auth-signin');
  if (button) {
    button.disabled = authBusy || Boolean(session.waitingForBrowser);
    button.textContent = authBusy || session.waitingForBrowser ? 'Waiting for the browser…' : 'Sign in with Google';
  }
  // A browser that never opened is the one failure the app cannot see from here, so
  // it says so and hands over the link instead of waiting in silence.
  const waiting = Boolean(session.waitingForBrowser) || authBusy;
  if (!waiting) {
    authStalled = false;
    if (authStallTimer) { clearTimeout(authStallTimer); authStallTimer = null; }
  } else if (!authStalled && !authStallTimer) {
    authStallTimer = setTimeout(() => {
      authStallTimer = null;
      authStalled = true;
      renderAuthGate();
    }, AUTH_STALL_MS);
  }
  const stalled = el('auth-stalled');
  if (stalled) stalled.classList.toggle('hidden', !(authStalled && waiting));
  const link = el('auth-link');
  if (link) link.value = waiting ? session.signInUrl || '' : '';
}

/* --------------------------------------------------- Google sign-in setup */

/**
 * The one-time setup block. Until all three values are present the sign-in button is
 * disabled and the block names the one that is missing; it never offers a control
 * that cannot work. The secret is never sent back to this window: an existing secret
 * shows as "saved", and only a value the person types is written.
 */
function renderGoogleSetup() {
  if (!ui.gsClientId) return;
  const conf = state.settings || {};
  const session = state.session || {};
  const signedIn = Boolean(session.signedIn);

  // Never overwrite what someone is typing.
  if (document.activeElement !== ui.gsClientId) ui.gsClientId.value = conf.googleClientId || '';
  if (document.activeElement !== ui.gsSheet) ui.gsSheet.value = conf.spreadsheetId || '';
  ui.gsClientSecret.placeholder = conf.hasClientSecret ? 'saved on this machine' : 'not set';
  if (!conf.hasClientSecret && document.activeElement !== ui.gsClientSecret) ui.gsClientSecret.value = '';

  const typedSecret = String(ui.gsClientSecret.value || '').trim();
  const missing = [];
  if (!conf.googleClientId) missing.push('the client ID');
  if (!conf.hasClientSecret && !typedSecret) missing.push('the client secret');
  if (!conf.spreadsheetId) missing.push('the sheet');

  if (conf.secretUnreadable && !typedSecret) {
    ui.gsState.textContent = 'The saved client secret cannot be read on this machine (a different Windows user or a copied profile). Paste it again and it will be saved encrypted.';
    ui.gsState.className = 'hint google-setup-state missing';
    ui.gsSignIn.disabled = true;
    ui.gsSignIn.title = 'Paste the client secret again';
    return;
  }

  if (session.waitingForBrowser) {
    ui.gsState.textContent = 'Waiting for the browser: approve the sign-in there, then come back to this window.';
    ui.gsState.className = 'hint google-setup-state';
  } else if (signedIn) {
    ui.gsState.textContent = 'Signed in. The sheet is read as that account.';
    ui.gsState.className = 'hint google-setup-state ready';
  } else if (missing.length) {
    const list = missing.length === 1 ? missing[0] : `${missing.slice(0, -1).join(', ')} and ${missing[missing.length - 1]}`;
    ui.gsState.textContent = `Sign-in needs ${list}. The button stays off until all three are set.`;
    ui.gsState.className = 'hint google-setup-state missing';
  } else {
    ui.gsState.textContent = conf.secretCanBeStored
    ? 'All three are set. The secret is encrypted with this machine\u2019s own protection before it is written. Sign in to read the sheet as that account.'
    : 'All three are set. This machine has no operating-system secret storage, so the secret is kept for this session only and will be asked for again next launch.';
    ui.gsState.className = 'hint google-setup-state ready';
  }

  ui.gsSignIn.disabled = missing.length > 0 || signedIn || Boolean(session.waitingForBrowser);
  ui.gsSignIn.title = signedIn
    ? 'Already signed in'
    : missing.length
      ? `Set ${missing.join(', ')} first`
      : 'Sign in with Google';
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
  // The head figure carries "3 of 8 earned", so the line beside the title says the
  // half the figure does not: how many are still to go.
  ui.achievementsMeta.textContent = list.length
    ? `${list.length - earned} still locked`
    : 'Nothing yet.';
  // The head figure is the count that matters on this tab. An empty book says so in
  // words rather than showing a zero it has not earned.
  if (el('ach-earned')) {
    el('ach-earned').textContent = list.length ? String(earned) : 'none yet';
    el('ach-earned').classList.toggle('is-word', !list.length);
  }
  if (el('ach-fig-label')) {
    el('ach-fig-label').textContent = list.length ? `of ${list.length} earned` : 'earned';
  }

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
    note.textContent = 'Add your agent number to see where you stand.';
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
  if (ui.leadersToggle) ui.leadersToggle.classList.toggle('active', next);
}

el('leaders-close')?.addEventListener('click', () => toggleLeaders(false));

/* ---------------------------------------------------------------- ledger */

/*
 * One row per campaign: its top agent by 25-to-25 movement, ordered by person, and
 * his own campaign's top three above that. A cycle that started after the 25th says
 * so, because the ledger only knows what it has seen.
 */
function campaignLabel(campaign) {
  const text = String(campaign == null ? '' : campaign).trim();
  if (!text || text === '\u2014') return 'No campaign';
  return `Campaign ${text}`;
}

/**
 * The month, counted from this app's own days. The sheet resets every agent to zero
 * at the start of each month, so its monthly column is never carried across a reset;
 * this card never reads that column.
 */
function renderMonth() {
  const month = (state && state.month) || null;
  const figures = document.getElementById('month-figures');
  const when = document.getElementById('month-when');
  const note = document.getElementById('month-note');
  if (!figures) return;
  figures.textContent = '';
  if (!month) {
    if (when) when.textContent = '';
    if (note) note.textContent = 'The month is counted after the first read of the sheet.';
    return;
  }
  if (when) when.textContent = month.month || '';
  if (note) note.textContent = month.note || '';
  const rows = [
    ['Revenue', money(month.revenue)],
    ['Profit', money(month.profit)],
    ['Days counted', String(month.days)],
    ['Sales', String(month.sales)]
  ];
  rows.forEach(([label, value]) => {
    const cell = document.createElement('div');
    cell.className = 'month-figure';
    const name = document.createElement('span');
    name.className = 'hint';
    name.textContent = label;
    const figure = document.createElement('strong');
    figure.textContent = value;
    cell.append(name, figure);
    figures.appendChild(cell);
  });
}

function renderLedger() {
  renderMonth();
  const board = state.ledger || {};
  const cycle = board.cycle || {};
  const boards = Array.isArray(board.boards) ? board.boards : [];
  ui.ledgerBody.textContent = '';

  // The campaigns that are actually in the ledger, plus the company-wide list.
  // Nothing is invented and no campaign number is assumed.
  const wanted = String((state.settings && state.settings.ledgerCampaign) || '');
  const chosen = boards.find((entry) => String(entry.campaign) === wanted) || null;
  if (ui.ledgerSelect) {
    ui.ledgerSelect.textContent = '';
    const all = document.createElement('option');
    all.value = '';
    all.textContent = 'All campaigns';
    ui.ledgerSelect.append(all);
    boards.forEach((entry) => {
      const option = document.createElement('option');
      option.value = String(entry.campaign);
      option.textContent = campaignLabel(entry.campaign);
      ui.ledgerSelect.append(option);
    });
    ui.ledgerSelect.value = chosen ? String(chosen.campaign) : '';
    ui.ledgerSelect.disabled = !boards.length;
  }

  // The lead: the set that is actually on screen, how many agents make it up,
  // and what their net profit adds up to this cycle. The ring and the figure are
  // built from the same rows, so they can never describe two different boards.
  const leadRows = chosen ? chosen.rows : boards.reduce((all, entry) => all.concat(entry.rows), []);
  const leadPeople = chosen
    ? chosen.rows.length
    : new Set(leadRows.map((item) => String(item.id))).size;
  if (el('ledger-people')) el('ledger-people').textContent = String(leadPeople);
  if (el('ledger-set')) {
    el('ledger-set').textContent = chosen ? `campaign ${chosen.campaign}` : 'all campaigns';
  }
  if (el('ledger-fig-label')) {
    el('ledger-fig-label').textContent = chosen
      ? `${campaignLabel(chosen.campaign)} · net profit this cycle`
      : 'every campaign · net profit this cycle';
  }
  const totalNode = el('ledger-total');
  if (totalNode) {
    if (leadRows.length) {
      const total = leadRows.reduce((sum, item) => sum + (Number(item.profit) || 0), 0);
      totalNode.textContent = `${total < 0 ? '−' : ''}${money(Math.abs(total))}`;
      totalNode.classList.remove('is-word');
    } else {
      // No rows read yet is not a total of nothing: a money screen says so in
      // words rather than printing a zero it has not earned.
      totalNode.textContent = 'nothing tracked yet';
      totalNode.classList.add('is-word');
    }
  }
  if (el('ledger-fig-note')) {
    const notes = [];
    if (leadRows.length) {
      notes.push(`${leadPeople} ${leadPeople === 1 ? 'agent' : 'agents'}`);
      if (!chosen && boards.length > 1) notes.push(`${boards.length} campaigns`);
      if (leadRows.every((item) => item.partial)) notes.push('partial cycle');
    }
    el('ledger-fig-note').textContent = notes.join(' · ');
  }

  if (!cycle.label) {
    ui.ledgerCycle.textContent = 'No cycle recorded yet';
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

  const row = (item, { medal = 0, own = false, campaign = '', position = 0 } = {}) => {
    const line = document.createElement('div');
    line.className = `ledger-row${own ? ' own' : ''}`;
    const rank = document.createElement('span');
    rank.className = 'ledger-rank';
    rank.textContent = medal ? ['1st', '2nd', '3rd'][medal - 1] : (position ? String(position) : (campaign ? String(campaign) : ''));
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
    // Net profit, the same figure the board ranks by. Revenue is what came in;
    // profit is what is left after the cost of the hours.
    const net = Number(item.profit) || 0;
    amount.textContent = `${net >= 0 ? '+' : '−'}${money(Math.abs(net))}`;
    line.append(rank, who, amount);
    return line;
  };

  // One campaign chosen: its whole ranking, in the board's order, with its own
  // people and its own tag. The company-wide list is what All campaigns shows.
  if (chosen) {
    const one = section(
      `${campaignLabel(chosen.campaign)} · net profit`,
      `${chosen.members} tracked${chosen.partial ? ` · since ${cycle.since || 'today'}` : ''}`
    );
    if (!chosen.rows.length) {
      const empty = document.createElement('p');
      empty.className = 'hint';
      empty.textContent = 'The ledger has not seen a change in this campaign yet.';
      one.append(empty);
    } else {
      chosen.rows.forEach((item) => {
        one.append(row(item, {
          position: item.rank,
          medal: item.rank <= 3 ? item.rank : 0,
          own: item.isOwn
        }));
      });
    }
    ui.ledgerBody.append(one);
    return;
  }

  if (board.ownCampaign && board.ownCampaign.rows.length) {
    const ownSection = section(
      `Campaign ${board.ownCampaign.campaign} · top three · net profit`,
      `${board.ownCampaign.members} tracked${board.ownCampaign.partial ? ` · since ${cycle.since || 'today'}` : ''}`
    );
    board.ownCampaign.rows.forEach((item) => ownSection.append(row(item, { medal: item.rank, own: item.isOwn })));
    ui.ledgerBody.append(ownSection);
  }

  const campaigns = section('Top of every campaign', 'ordered by person · net profit');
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

ui.ledgerSelect?.addEventListener('change', () => {
  const value = ui.ledgerSelect.value;
  state.settings = { ...(state.settings || {}), ledgerCampaign: value };
  renderLedger();
  saveSettings({ ledgerCampaign: value }).catch(() => {});
});

ui.chatSend?.addEventListener('click', sendChat);

ui.chatText?.addEventListener('keydown', (event) => {
  // Enter sends, Shift+Enter is a new line: a chat box that swallows Enter is not
  // a chat box.
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendChat();
  }
});
ui.chatClear?.addEventListener('click', () => {
  // Clearing is local only, but it is still two presses: the first one asks.
  if (!chatClearArmed) {
    chatClearArmed = true;
    ui.chatClear.textContent = 'Clear it?';
    setTimeout(() => {
      chatClearArmed = false;
      if (ui.chatClear) ui.chatClear.textContent = 'Clear on this machine';
    }, 4000);
    return;
  }
  chatClearArmed = false;
  ui.chatClear.textContent = 'Clear on this machine';
  if (api && api.chatClear) api.chatClear().catch(() => {});
});

// The Floor's order. A saved choice has to redraw the table and survive a restart,
// so it goes through the same save the other switches use.
function setFloorSort(value) {
  state.settings = { ...(state.settings || {}), floorSort: value };
  renderTable();
  saveSettings({ floorSort: value }).catch(() => {});
}

ui.floorSortRank?.addEventListener('click', () => setFloorSort('rank'));
ui.floorSortSheet?.addEventListener('click', () => setFloorSort('sheet'));

// The Daily Offers day picker. The whole set of days is already in the state, so a
// change redraws from what the app holds instead of asking the sheet again.
ui.dailyDay?.addEventListener('change', () => {
  dailyPickedDay = ui.dailyDay.value || '';
  renderDailyOffers();
  renderChat();
});

/* ---------------------------------------------------------------- floor */

function renderRadar() {
  const data = state.radar || null;
  const view = data && data.state ? data : { state: 'first', rows: [], onShift: 0, note: '' };
  const readAt = view.readAt ? clockTime(view.readAt) : '';
  ui.radarMeta.textContent = readAt
    ? `Sheet read ${readAt} · a guess from the sheet, not a logout`
    : 'A guess from the sheet, not a logout';

  ui.radarFigures.textContent = '';

  const figure = (label, value, cls) => {
    const box = document.createElement('span');
    box.className = `radar-figure${cls ? ` ${cls}` : ''}`;
    const strong = document.createElement('strong');
    strong.textContent = value;
    const small = document.createElement('span');
    small.textContent = label;
    box.append(strong, small);
    ui.radarFigures.appendChild(box);
  };

  if (view.state === 'ok') {
    figure('on shift', String(view.onShift));
    figure('moving', String(view.moving), 'moving');
    figure('stopped', String(view.stopped), view.stopped ? 'stopped' : '');
  } else {
    figure('on shift', String(view.onShift || 0));
    if (view.state === 'first') {
      // One read has not seen anyone move yet, so there is no figure for moving
      // or stopped. A dash is not a figure: the note under the strip says what
      // the radar is waiting for.
    } else {
      figure('moving', view.moving == null ? 'unknown' : String(view.moving));
      figure('stopped', view.stopped == null ? 'unknown' : String(view.stopped));
    }
  }

  ui.radarNote.textContent = view.note || '';
  ui.radarNote.className = `radar-note${view.state === 'paused' ? ' paused' : ''}${view.state === 'first' ? ' first' : ''}`;
}

function renderTable() {
  const ownId = String(state.settings.ownAgentId || '');
  const supporterId = String(state.settings.supportedAgentId || '');
  const priorityIds = new Set((state.highPriority || []).map((agent) => String(agent.id)));
  // Radar marks, by agent: the card carries the count, the row carries the name.
  const radarRows = new Map(((state.radar && state.radar.rows) || []).map((row) => [String(row.id), row]));
  // One rank for the whole floor, first to last by profit, so every row carries the
  // place it holds. It is the same figure the Rank tab calls his place, computed the
  // same way (rank.positionOf), so the two screens cannot disagree.
  const placeById = new Map(
    (state.agents || [])
      .slice()
      .sort((a, b) => (Number(b.profit) || 0) - (Number(a.profit) || 0))
      .map((agent, index) => [String(agent.id), index + 1])
  );
  // First to last is the floor's default reading, so the rows themselves are in
  // that order and not only numbered in it. The sort is stable (Array#sort is), so
  // two agents on the same profit keep the sheet's order and never swap between
  // reads. The sheet's own order stays one click away.
  const floorSort = String((state.settings && state.settings.floorSort) || 'rank');
  const floorRows = (state.agents || []).slice();
  if (floorSort !== 'sheet') {
    floorRows.sort((a, b) => (Number(b.profit) || 0) - (Number(a.profit) || 0));
  }
  if (ui.floorSortRank) ui.floorSortRank.classList.toggle('active', floorSort !== 'sheet');
  if (ui.floorSortSheet) ui.floorSortSheet.classList.toggle('active', floorSort === 'sheet');

  ui.rows.textContent = '';
  const frag = document.createDocumentFragment();

  floorRows.forEach((agent) => {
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
    // The place goes first: the floor reads as a ranking, not only as a list.
    const place = document.createElement('td');
    place.className = 'num col-pos';
    const spot = placeById.get(String(agent.id));
    place.textContent = spot ? String(spot) : '—';
    if (spot && spot <= 3) place.classList.add('podium');
    tr.appendChild(place);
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

    // His own row says so in a word, not only in a colour.
    if (ownId !== '' && String(agent.id) === ownId) {
      const nameCell = tr.children[0];
      if (nameCell) {
        const you = document.createElement('span');
        you.className = 'you-chip';
        you.textContent = 'You';
        nameCell.append(you);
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

    {
      const mark = radarRows.get(String(agent.id));
      const nameCell = tr.children[0];
      if (mark && mark.stopped && nameCell) {
        const chip = document.createElement('span');
        chip.className = 'radar-chip';
        // Say only what was measured: a time their numbers were seen to change, or,
        // when we have never seen them move, the time we first read the sheet.
        const age = mark.minutesSince == null ? '' : ` (${mark.minutesSince} min ago)`;
        if (mark.seenMove && mark.lastMovedAt) {
          chip.textContent = `stopped · last moved ${clockTime(mark.lastMovedAt)}`;
          chip.title = `This agent's numbers have not changed since ${clockTime(mark.lastMovedAt)}${age}. A guess from the sheet, not a logout.`;
        } else if (mark.firstSeenAt) {
          chip.textContent = `stopped · no change since ${clockTime(mark.firstSeenAt)}`;
          chip.title = `Their numbers have not changed since the app first read the sheet at ${clockTime(mark.firstSeenAt)}${age}; we have not seen them move. A guess from the sheet, not a logout.`;
        } else {
          chip.textContent = 'stopped';
          chip.title = 'Numbers unchanged on the sheet. A guess from the sheet, not a logout.';
        }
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
  const order = floorSort === 'sheet' ? 'in the sheet\u2019s own order' : 'first to last by profit';
  ui.tableMeta.textContent = `${(state.agents || []).length} agents, ${order}${readAt} · click a row to put that agent in the supporter field`;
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

function decorateName(nameNode, agent, counts, { campaignChip = true } = {}) {
  const number = document.createElement('span');
  number.className = 'agent-no';
  number.textContent = String(agent.id || '');
  nameNode.append(number);

  if (agent.campaign && campaignChip) {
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

function renderRankList(node, agents, { value, number, valueClass, emptyText, distanceTo = 0, meta }) {
  node.textContent = '';
  if (!agents || agents.length === 0) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = emptyText;
    node.appendChild(li);
    return;
  }
  const counts = repeatedNames();
  const ownId = String((state && state.settings && state.settings.ownAgentId) || '');
  agents.forEach((agent, index) => {
    const isOwn = ownId !== '' && String(agent.id) === ownId;
    const li = document.createElement('li');
    const rank = document.createElement('span');
    rank.className = 'rank';
    rank.textContent = String(index + 1);
    const who = document.createElement('span');
    who.className = 'who';
    const name = document.createElement('b');
    name.textContent = agent.name;
    // No bare campaign chips: the campaign is named in the meta line instead, so
    // nothing sits beside a name unexplained.
    decorateName(name, agent, counts, { campaignChip: false });
    if (isOwn) {
      const you = document.createElement('span');
      you.className = 'you-chip';
      you.textContent = 'You';
      name.append(you);
    }
    if (agent.onShift === false) {
      // On leave but still ranked: an offer credits a day or two later, so the
      // profit is genuinely theirs. Marked, never removed.
      const chip = document.createElement('span');
      chip.className = 'offshift-chip';
      chip.textContent = 'Off shift';
      name.append(chip);
    }
    const small = document.createElement('small');
    small.textContent = meta
      ? meta(agent)
      : `${agent.id}${agent.campaign ? ` · campaign ${agent.campaign}` : ''} · rev ${money(agent.revenue)}`;
    who.append(name, small);
    const val = document.createElement('span');
    val.className = `value ${valueClass(agent)}`;
    if (distanceTo) {
      // The actionable number in Closest to logout: how far is left to the line.
      const left = Math.max(0, distanceTo - (Number(agent.revenue) || 0));
      val.textContent = `${money(left)} away`;
    } else {
      const raw = typeof number === 'function' ? number(agent) : null;
      if (Number.isFinite(raw)) animateNumber(val, raw, money);
      else val.textContent = value(agent);
    }
    li.className = `rank-row${index < 3 ? ` podium p${index + 1}` : ''}${isOwn ? ' own' : ''}`;
    li.append(rank, who, val);
    node.appendChild(li);
  });
}

/* ---------------------------------------------------------------- support */

// The queue, the four counts, and the one request that belongs to this machine.
// Approve and decline are the only two actions on the screen, and both go through
// the main process: the screen never decides a state by itself.
let supportWired = false;
let supportMode = null;
let supportTicketId = null;
let lastOwnSupport = null;

function supportStatusWord(row) {
  if (!row) return '';
  if (row.status === 'reported') return 'waiting';
  if (row.status === 'approved') return 'on support';
  if (row.status === 'added') return 'closed';
  if (row.status === 'declined') return 'declined';
  return row.status || '';
}

function supportWho(row) {
  const name = row.supportedForName || '';
  return name ? name : `agent ${row.supportedForId}`;
}

function supportReasonText(reason) {
  if (reason === 'own-request') return 'You cannot take your own request. Support is what someone else gives you.';
  if (reason === 'not-waiting') return 'Someone already took this one. The queue has moved on.';
  if (reason === 'no-reason') return 'A decline needs a line, so she knows why.';
  if (reason === 'no-agent') return 'This machine has no agent number confirmed yet, so there is nobody to ask for.';
  return 'That did not go through. Nothing changed.';
}

function closeSupportModal() {
  const modal = el('support-modal');
  if (modal) modal.classList.add('hidden');
  supportMode = null;
  supportTicketId = null;
}

function wireSupport() {
  if (supportWired) return;
  supportWired = true;
  if (el('support-modal-cancel')) el('support-modal-cancel').addEventListener('click', closeSupportModal);
  if (el('support-scrim')) el('support-scrim').addEventListener('click', closeSupportModal);
  if (el('support-decline-reason')) {
    el('support-decline-reason').addEventListener('input', () => {
      const ready = el('support-decline-reason').value.trim().length > 0;
      el('support-modal-confirm').disabled = !ready;
    });
  }
  if (el('support-modal-confirm')) {
    el('support-modal-confirm').addEventListener('click', async () => {
      const button = el('support-modal-confirm');
      button.disabled = true;
      try {
        let out;
        if (supportMode === 'decline') {
          const reason = el('support-decline-reason').value.trim();
          out = await api.declineSupport(supportTicketId, reason);
        } else {
          out = await api.approveSupport(supportTicketId);
        }
        if (out && out.ok === false) {
          el('support-modal-copy').textContent = supportReasonText(out.reason);
          button.disabled = false;
          return;
        }
        closeSupportModal();
      } finally {
        button.disabled = false;
      }
    });
  }
  document.addEventListener('keydown', (event) => {
    const modal = el('support-modal');
    if (event.key === 'Escape' && modal && !modal.classList.contains('hidden')) closeSupportModal();
  });
}

function openSupportModal(mode, row) {
  wireSupport();
  supportMode = mode;
  supportTicketId = row.ticketId;
  const ownName = (state && state.support && state.support.ownName) || '';
  const me = ownName || 'you';
  const counts = (state && state.support && state.support.counts) || { asked: 0, waiting: 0, onSupport: 0, closed: 0, declined: 0 };
  el('support-modal-title').textContent = mode === 'decline' ? 'Decline this request' : 'Approve this request';
  el('support-modal-ticket').textContent = `ticket ${row.ticketId} · asked ${clockTime(row.reportedAt)}`;
  el('support-modal-who').textContent = `${supportWho(row)}${row.campaign ? ` · campaign ${row.campaign}` : ''}`;
  el('support-modal-now').textContent = row.supporterName || (row.supporterId ? `agent ${row.supporterId}` : 'nobody yet');
  el('support-modal-after-label').textContent = mode === 'decline' ? 'After you decline' : 'After you approve';
  el('support-modal-after').textContent = mode === 'decline' ? 'still nobody' : me;
  if (mode === 'decline') {
    el('support-modal-copy').textContent =
      `${supportWho(row)} is told in the app that nobody is taking this one, and your line is kept with it. ` +
      `The counts move waiting ${counts.waiting} to ${Math.max(0, counts.waiting - 1)} and declined ${counts.declined} to ${counts.declined + 1}.`;
  } else {
    el('support-modal-copy').textContent =
      `Approving does three things at once: ${supportWho(row)} is told in the app that you are her supporter, ` +
      `her row moves from waiting to on support, and the counts move waiting ${counts.waiting} to ${Math.max(0, counts.waiting - 1)} ` +
      `and on support ${counts.onSupport} to ${counts.onSupport + 1}, so the ${counts.asked} asked today still add up. ` +
      `The approval is recorded against your number and the minute you gave it.`;
  }
  el('support-modal-confirm').textContent = mode === 'decline' ? 'Decline with this line' : 'Approve and take it';
  el('support-decline-field').classList.toggle('hidden', mode !== 'decline');
  el('support-decline-reason').value = '';
  el('support-modal-confirm').disabled = mode === 'decline';
  el('support-modal').classList.remove('hidden');
  if (mode === 'decline') el('support-decline-reason').focus();
  else el('support-modal-confirm').focus();
}

function announceSupportTaken(who, at) {
  const node = document.createElement('div');
  node.className = 'support-taken-card';
  const title = document.createElement('strong');
  title.textContent = 'A supporter took your request';
  const body = document.createElement('span');
  body.textContent = `${who} is your supporter from ${clockTime(at)}.`;
  node.append(title, body);
  laneCard({ node, tone: 'good', priority: 'normal', ttl: 6000, subject: 'support' });
  motion.cue(() => playSound('settle'));
}

/* ------------------------------------------------------------- the shared database

   One agent number, one account. This block is the whole of the database's face in
   the app: connect, bind once, and a sync button. It says what happened in words -
   including when something failed - rather than a spinner. */

/**
 * One line, and only when something needs him. The database binds this machine's
 * agent number and syncs on its own; there is no button, no input and no block,
 * because Ali's rule is that an agent must not be given a choice here. Silence
 * means it is working. The line speaks for the two cases a person has to settle.
 */
function renderCloud() {
  const line = el('cloud-line');
  if (!line) return;
  const data = (state && state.cloud) || null;
  const parts = [];
  if (data && data.notice) parts.push(String(data.notice));
  else if (data && data.pending) {
    // Work that has not reached the database is said plainly, with what it is: it is
    // still on this machine, and it goes up by itself.
    const what = (data.pendingParts || []).join(', ');
    parts.push(`Not uploaded yet${what ? `: ${what}` : ''}. It is saved on this machine and goes up as soon as the database answers, and again the next time the app opens.`);
  } else if (data && data.syncFailed) parts.push(String(data.syncFailed));
  if (data && data.number) {
    // He asked to be able to see it: the last time the database took his work.
    parts.push(
      data.lastUploadAt
        ? `Last upload: ${clockTime(new Date(data.lastUploadAt).getTime())}.`
        : 'Nothing uploaded yet.'
    );
  }
  const text = parts.join(' ');
  line.textContent = text;
  line.classList.toggle('hidden', !text);
  line.classList.toggle('cloud-pending', Boolean(data && data.pending));
}

function renderSupport() {
  if (!el('support-rows')) return;
  wireSupport();
  const data = (state && state.support) || null;
  const counts = (data && data.counts) || { asked: 0, waiting: 0, onSupport: 0, closed: 0, declined: 0 };

  el('support-meta').textContent = data
    ? `${counts.asked} asked today · ${counts.waiting + counts.onSupport} still open`
    : 'No support read yet';

  // The orbit's figure: everyone still waiting on someone, and how many asked today.
  const open = (counts.waiting || 0) + (counts.onSupport || 0);
  if (el('support-open')) el('support-open').textContent = String(open);
  // The chip carries the number the counts do not: how long the longest waiter
  // has been waiting. The meta line already says how many asked.
  const rowsNow = (data && data.rows) || [];
  const oldest = rowsNow.reduce((max, row) => Math.max(max, Number(row.ageMinutes) || 0), 0);
  if (el('support-asked-chip')) {
    el('support-asked-chip').textContent = open > 0 && oldest > 0 ? `${duration(oldest)} waiting` : 'nobody waiting';
  }

  const box = el('support-counts');
  box.innerHTML = '';
  [
    ['waiting', 'Waiting', counts.waiting],
    ['onSupport', 'On support', counts.onSupport],
    ['closed', 'Closed', counts.closed],
    ['declined', 'Declined', counts.declined]
  ].forEach(([key, label, value]) => {
    const cell = document.createElement('div');
    cell.className = `support-count support-count-${key}`;
    const figure = document.createElement('b');
    figure.textContent = String(value == null ? 0 : value);
    const word = document.createElement('span');
    word.textContent = label;
    cell.append(figure, word);
    box.appendChild(cell);
  });

  // This machine's own request: what it is, who has it, and since when.
  const ownBox = el('support-own');
  ownBox.innerHTML = '';
  const mine = data && data.mine;
  if (!data) {
    ownBox.textContent = 'The support queue has not been read yet.';
  } else if (!data.ownId) {
    ownBox.textContent = 'Confirm your agent number on the Dashboard first, so the app knows who is asking.';
  } else if (mine && (mine.status === 'reported' || mine.status === 'approved')) {
    const line = document.createElement('p');
    line.className = 'support-own-line';
    if (mine.status === 'reported') {
      line.textContent = `You asked for support at ${clockTime(mine.reportedAt)} (ticket ${mine.ticketId}). Nobody has taken it yet.`;
    } else {
      const who = mine.supporterName || `agent ${mine.supporterId}`;
      line.textContent = `Your supporter is ${who}, from ${clockTime(mine.approvedAt)} (ticket ${mine.ticketId}).`;
    }
    ownBox.appendChild(line);
  } else {
    const last = document.createElement('p');
    last.className = 'support-own-line';
    if (mine && mine.status === 'declined') {
      last.textContent = `Your last request was declined at ${clockTime(mine.declinedAt)}: ${mine.declineReason || 'no reason given'}.`;
    } else if (mine && mine.status === 'added') {
      last.textContent = 'Your last request closed: it is on the master sheet.';
    } else {
      last.textContent = 'You have not asked for support today.';
    }
    const ask = document.createElement('button');
    ask.type = 'button';
    ask.id = 'support-ask';
    ask.className = 'btn';
    ask.textContent = 'Ask for support';
    ask.addEventListener('click', async () => {
      ask.disabled = true;
      try {
        await api.raiseSupport({});
      } finally {
        ask.disabled = false;
      }
    });
    ownBox.append(last, ask);
  }

  // The floor's queue.
  const rows = (data && data.rows) || [];
  const body = el('support-rows');
  body.innerHTML = '';
  el('support-empty').classList.toggle('hidden', rows.length > 0);
  el('support-queue-meta').textContent = rows.length ? `${rows.length} today` : '—';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.className = `support-row support-row-${row.status}`;
    const cells = [
      row.ticketId,
      supportWho(row),
      row.campaign || '—',
      clockTime(row.reportedAt),
      row.status === 'reported' ? (row.ageMinutes == null ? '—' : duration(row.ageMinutes)) : '—',
      row.status === 'declined'
        ? `declined: ${row.declineReason || 'no reason given'}`
        : row.supporterName || (row.supporterId ? `agent ${row.supporterId}` : 'nobody yet')
    ];
    cells.forEach((value, index) => {
      const td = document.createElement('td');
      td.textContent = value;
      if (index === 0) td.className = 'support-ticket';
      tr.appendChild(td);
    });
    const action = document.createElement('td');
    action.className = 'support-actions';
    if (row.status === 'reported' && row.supportedForId !== (data && data.ownId)) {
      const take = document.createElement('button');
      take.type = 'button';
      take.className = 'btn primary support-take';
      take.textContent = 'Approve and take it';
      take.addEventListener('click', () => openSupportModal('approve', row));
      const no = document.createElement('button');
      no.type = 'button';
      no.className = 'btn support-decline';
      no.textContent = 'Decline';
      no.addEventListener('click', () => openSupportModal('decline', row));
      action.append(take, no);
    } else if (row.status === 'reported') {
      const mineTag = document.createElement('span');
      mineTag.className = 'hint';
      mineTag.textContent = 'your own request';
      action.appendChild(mineTag);
    } else {
      const word = document.createElement('span');
      word.className = `support-state support-state-${row.status}`;
      word.textContent = supportStatusWord(row);
      action.appendChild(word);
    }
    tr.appendChild(action);
    body.appendChild(tr);
  });

  // When this machine's own request gets taken, say so once. The status is the
  // only trigger: a re-render of the same state says nothing.
  const ownStatus = mine ? `${mine.ticketId}:${mine.status}:${mine.supporterId}` : '';
  if (lastOwnSupport && ownStatus && ownStatus !== lastOwnSupport && mine.status === 'approved') {
    announceSupportTaken(mine.supporterName || `agent ${mine.supporterId}`, mine.approvedAt);
  }
  lastOwnSupport = ownStatus;
  renderSupportWork(data);
}

/* ------------------------------------------------------- the case he is working
   Same offers, smaller, because this sale belongs to the agent who asked for
   support. His number is fixed on the card: it is never typed, so a support sale
   can never be recorded against the wrong agent. */

let supportCase = null;
let supportTicks = {};
let supportRecords = {};

function supportCaseOf(data) {
  const rows = (data && data.rows) || [];
  const ownId = String((data && data.ownId) || '');
  if (!ownId) return null;
  // 'approved' is the ticket's own word for "taken and on support".
  return rows.find((row) => row.status === 'approved' && String(row.supporterId) === ownId) || null;
}

function updateSupportOffers() {
  const host = el('support-offers');
  if (!host) return;
  [...host.querySelectorAll('.support-offer')].forEach((box) => {
    const tick = supportTicks[box.dataset.offerId];
    box.classList.toggle('is-done', tick === 'done');
    box.classList.toggle('is-already', tick === 'already');
    box.querySelectorAll('.tick').forEach((button) => {
      button.classList.toggle('done', button.dataset.kind === 'done' && tick === 'done');
      button.classList.toggle('already', button.dataset.kind === 'already' && tick === 'already');
    });
  });
  const button = el('support-submit');
  if (button) {
    const count = Object.keys(supportTicks).length;
    button.textContent = count ? `Add to the Log (${count})` : 'Add to the Log';
  }
}

function wireSupportSubmit() {
  const button = el('support-submit');
  if (!button || button.dataset.wired) return;
  button.dataset.wired = '1';
  button.addEventListener('click', async () => {
    if (!supportCase) return;
    const name = (el('support-client').value || '').trim();
    const ticked = Object.keys(supportTicks);
    if (!name) {
      sounds.error();
      toast({ title: 'Add the client first', body: 'Type the client name for this case.', tone: 'error' });
      el('support-client').focus();
      return;
    }
    if (!ticked.length) {
      sounds.error();
      toast({ title: 'No offers ticked', body: 'Tick at least one offer before submitting.', tone: 'error' });
      return;
    }
    const notes = `Support for ${supportCase.agentId}${supportCase.agentName ? ` ${supportCase.agentName}` : ''} · ticket ${supportCase.ticketId}`;
    button.disabled = true;
    try {
      const outcome = await api.addLogEntry({ customerName: name, phone: '', custom: 0, notes, ticked, records: supportRecords });
      if (outcome && outcome.error) {
        sounds.error();
        toast({ title: 'Not added', body: outcome.error, tone: 'error' });
        return;
      }
      Object.keys(supportTicks).forEach((id) => delete supportTicks[id]);
      Object.keys(supportRecords).forEach((id) => delete supportRecords[id]);
      el('support-client').value = '';
      updateSupportOffers();
      // The row landed in the shift he is on, so the log must show that day: adding a
      // client and then not seeing it is the screen lying about what happened.
      logDayChoice = null;
      render(outcome.state);
      sounds.unlock();
      toast({ title: 'Added to the Log', body: `${name} for agent ${supportCase.agentId}.`, tone: 'good' });
    } finally {
      button.disabled = false;
    }
  });
}

function renderSupportWork(data) {
  const card = el('support-work');
  if (!card) return;
  wireSupportSubmit();
  const row = supportCaseOf(data);
  const offers = (state.offers && state.offers.list) || [];
  card.classList.toggle('hidden', !row);
  if (!row) {
    supportCase = null;
    Object.keys(supportTicks).forEach((id) => delete supportTicks[id]);
    Object.keys(supportRecords).forEach((id) => delete supportRecords[id]);
    const host = el('support-offers');
    if (host) {
      host.textContent = '';
      host.dataset.signature = '';
    }
    return;
  }
  supportCase = {
    ticketId: String(row.ticketId || ''),
    agentId: String(row.supportedForId || ''),
    agentName: String(row.supportedForName || '')
  };
  el('support-work-number').textContent = supportCase.agentId || '—';
  el('support-work-name').textContent = supportCase.agentName || '';
  el('support-work-meta').textContent =
    `Ticket ${supportCase.ticketId}${row.approvedAt ? ` · taken ${clockTime(row.approvedAt)}` : ''}`;

  const host = el('support-offers');
  const signature = `${supportCase.ticketId}|${offers.length}`;
  if (host.dataset.signature !== signature) {
    host.dataset.signature = signature;
    host.textContent = '';
    offers.forEach((offer) => {
      const box = document.createElement('article');
      box.className = 'support-offer';
      box.dataset.offerId = offer.id;
      const top = document.createElement('div');
      top.className = 'support-offer-top';
      const step = document.createElement('span');
      step.textContent = offer.step ? `S${offer.step}` : '—';
      const amount = document.createElement('span');
      amount.textContent = moneyShort(bucketOf(offer) === 'sameDay' ? offer.sameDay : offer.otherTime);
      top.append(step, amount);
      const name = document.createElement('p');
      name.className = 'support-offer-name';
      name.textContent = offer.name;
      const record = recordRow(offer.id, supportRecords);
      const ticksRow = document.createElement('div');
      ticksRow.className = 'support-offer-ticks';
      [['done', 'Done'], ['already', 'Already has it']].forEach(([kind, label]) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'tick';
        button.dataset.kind = kind;
        button.textContent = label;
        button.addEventListener('click', () => {
          if (supportTicks[offer.id] === kind) {
            delete supportTicks[offer.id];
            delete supportRecords[offer.id];
          } else {
            supportTicks[offer.id] = kind;
          }
          sounds.tap();
          updateSupportOffers();
        });
        ticksRow.append(button);
      });
      box.append(top, name, ticksRow, record);
      host.append(box);
    });
  }
  updateSupportOffers();
}


/* ------------------------------------------------------ changing a submitted row */

function startEdit(row) {
  if (!row) return;
  ticks = {};
  records = {};
  Object.keys(row.perOffer || {}).forEach((id) => {
    // Rows written before the kind was stored carry `true`, which meant done.
    ticks[id] = row.perOffer[id] === 'already' ? 'already' : 'done';
  });
  (Array.isArray(row.lines) ? row.lines : []).forEach((line) => {
    if (!line || !line.offerId || !line.record) return;
    records[line.offerId] = {
      tlAsked: line.record.tlAsked,
      tlAmount: line.record.tlAmount,
      calls: line.record.calls
    };
  });
  editingRowId = String(row.id || '');
  clientName = String(row.customerName || '');
  if (ui.clientName) ui.clientName.value = clientName;
  if (ui.clientPhone) ui.clientPhone.value = String(row.phone || '');
  if (ui.clientNotes) ui.clientNotes.value = String(row.notes || '');
  if (ui.offersSubmit) ui.offersSubmit.textContent = 'Save changes';
  if (ui.editCancel) ui.editCancel.classList.remove('hidden');
  showView('offers');
  updateGridState();
}

function endEdit() {
  editingRowId = '';
  if (ui.offersSubmit) ui.offersSubmit.textContent = 'Submit to log';
  if (ui.editCancel) ui.editCancel.classList.add('hidden');
}

/* ------------------------------------------------- the files this machine reads */

const DRIVE_ROLES = ['live', 'master', 'rebuttals'];
let driveWired = false;

function renderDrive() {
  // The browser build cannot open Google's file picker: there is no Google account and
  // no desktop window to open it in. The card is hidden rather than shown with three
  // buttons that could not do anything.
  if (window.__TS_WEB) {
    const card = document.querySelector('.drive-card');
    if (card) card.classList.add('hidden');
    return;
  }
  const data = (state && state.drive) || null;
  const files = (data && data.files) || {};
  DRIVE_ROLES.forEach((role) => {
    const nameNode = el(`drive-name-${role}`);
    if (!nameNode) return;
    const file = files[role] || {};
    nameNode.textContent = file.id ? file.name || file.id : 'Not chosen yet';
    nameNode.classList.toggle('chosen', Boolean(file.id));
  });
  const meta = el('drive-meta');
  if (meta) {
    const chosen = DRIVE_ROLES.filter((role) => files[role] && files[role].id).length;
    meta.textContent = chosen === 0 ? 'Nothing chosen yet' : `${chosen} of ${DRIVE_ROLES.length} chosen`;
  }
  const ask = el('drive-ask');
  if (ask) {
    const missing = DRIVE_ROLES.filter((role) => !(files[role] && files[role].id)).length;
    ask.classList.toggle('hidden', missing === 0);
    ask.textContent = missing === 1 ? 'Choose the missing file' : `Choose the ${missing} missing files`;
  }
  if (!driveWired) {
    driveWired = true;
    const askNode = el('drive-ask');
    if (askNode) {
      askNode.addEventListener('click', async () => {
        askNode.disabled = true;
        try {
          const outcome = await api.driveAsk();
          if (outcome && outcome.ok) toast({ title: 'Files chosen', body: 'The app now reads the files you picked.', tone: 'good' });
          else if (outcome && outcome.error && outcome.stopped) toast({ title: 'Stopped', body: 'Nothing else was changed. You can choose the rest from Settings.', tone: 'info' });
          else if (outcome && outcome.error) toast({ title: 'Not chosen', body: outcome.error, tone: 'error' });
        } finally {
          askNode.disabled = false;
        }
      });
    }
    document.querySelectorAll('.drive-pick').forEach((button) => {
      button.addEventListener('click', async () => {
        const role = button.dataset.role;
        button.disabled = true;
        try {
          const outcome = await api.drivePick(role);
          if (outcome && outcome.ok) {
            toast({ title: 'File chosen', body: outcome.file.name || outcome.file.id, tone: 'good' });
            if (outcome.state) render(outcome.state);
            else api.refresh();
          } else if (outcome && outcome.error && outcome.error !== 'No file was chosen.') {
            toast({ title: 'Not chosen', body: outcome.error, tone: 'error' });
          }
        } finally {
          button.disabled = false;
        }
      });
    });
  }
}

/* ---------------------------------------------------------------- main render */

function renderLive() {
  renderGreeting();
  renderDrive();
  renderFloatToggle();
  renderPriority();
  renderShift();
  renderShiftClock();
  renderIdentity();
  renderBreaks();
  renderSupport();
  renderCloud();
}


/* ---------------------------------------------------------------- motion pass
   One place that decides what moves after a render. Rows arrive in sequence,
   the blocks that carry the news land, the numbers count to their value and the
   bars fill from zero. Transform and opacity only, so nothing here can shift the
   layout or push the footer out of the window. */
const MP_STAGGER = 40;
const MP_ROW_MAX = 12;

function mpRow(container, selector, { start = 0 } = {}) {
  if (!container || !window.motion || motion.reduced()) return;
  const rows = [...container.querySelectorAll(selector)].slice(0, MP_ROW_MAX);
  rows.forEach((node, i) => {
    node.classList.remove('mp-row');
    void node.offsetWidth;
    node.style.animationDelay = `${start + i * MP_STAGGER}ms`;
    node.classList.add('mp-row');
  });
}

function mpLand(node, delay = 0) {
  if (!node || !window.motion || motion.reduced()) return;
  node.classList.remove('mp-land');
  void node.offsetWidth;
  node.style.animationDelay = `${delay}ms`;
  node.classList.add('mp-land');
}

/* The bar keeps the width the data gave it; only the painted scale runs 0 to 1. */
function mpFill(node) {
  if (!node || !window.motion || motion.reduced()) return;
  if (typeof node.animate !== 'function') return;
  node.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], {
    duration: 320, easing: 'cubic-bezier(.22,.61,.36,1)', fill: 'none'
  });
}

function mpCount(node, value, format) {
  if (!node || !window.motion) return;
  motion.count(node, value, format);
}

// A number that rolls up from zero when its screen is drawn. The final text is
// the same value the data gave; only the way it arrives is animated, and the
// width is reserved by the caller so nothing reflows.
function mpRoll(node, value, format = (n) => String(n), duration = 300, delay = 0) {
  if (!node || !window.motion) return;
  const to = Number(value);
  if (!Number.isFinite(to) || motion.reduced()) return;
  const started = performance.now() + delay;
  const step = (now) => {
    if (now < started) { requestAnimationFrame(step); return; }
    const t = Math.min(1, (now - started) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    node.textContent = format(to * eased);
    if (t < 1) requestAnimationFrame(step);
    else node.textContent = format(to);
  };
  requestAnimationFrame(step);
}

// A number rolls up from zero the first time its screen is drawn; after that it
// counts from the value it showed, so an update never snaps back to zero.
function mpNumber(node, value, format, duration, delay) {
  if (!node || !window.motion) return;
  if (node.dataset.mpShown === undefined) {
    node.dataset.mpShown = '1';
    mpRoll(node, value, format, duration, delay);
    return;
  }
  mpCount(node, value, format);
}

// The numbers on the screen being entered roll up from zero. Values come from
// the text the render already wrote, so nothing here decides what a number is.
function mpRollScreen() {
  if (!window.motion || motion.reduced()) return;
  const rollText = (node, delay) => {
    if (!node) return;
    const text = String(node.textContent);
    if (!/\d/.test(text)) return;
    const num = Number(text.replace(/[^\d.-]/g, ''));
    if (!Number.isFinite(num)) return;
    const asMoney = text.includes('$');
    mpRoll(node, num, (v) => (asMoney ? money(v) : String(Math.round(v))), 300, delay);
  };
  rollText(el('strip-position'), 0);
  // The gap tile carries the word "left" in its value, so it is not rolled: the
  // roll kept the digits and dropped the word, leaving a bare "$0.00" again.
  rollText(el('strip-rank'), 80);
  // The month total is not rolled. A total that counts up from zero shows a wrong
  // number for as long as it counts, and this one was caught on screen at $16.54
  // while the day it was built from closed at $71.60: a wrong figure on a money
  // screen is worse than no motion at all.
}

function applyMotion() {
  if (!window.motion || motion.reduced()) return;
  // the two lists: rows arrive one after the other, the right list just behind
  mpRow(ui.topProfit, 'li');
  mpRow(ui.closest, 'li', { start: 60 });
  // the alert strip and the high-priority row are the reason the app exists
  mpLand(el('alert-strip'));
  mpLand(ui.priorityCard, 80);
  mpRow(ui.priorityList, 'li', { start: 140 });
  // the other lists in the app answer the same way
  mpRow(el('reb-results'), 'li');
  mpRow(ui.breaksList, 'li');
  mpRow(ui.logRows, 'tr');
  mpRow(el('rank-days-body'), 'tr');
  // the bars fill from zero
  mpFill(ui.ownTargetFill);
  mpFill(ui.windowFill);
  // the numbers count to their value
  if (state && state.lists && state.lists.own) {
    const own = state.lists.own;
    const limit = Number(state.settings && state.settings.target) || 50;
    const revenue = Number(own.revenue) || 0;
    // The position and the gap are not raw revenue: one is revenue minus the cost
    // of the shift, the other carries the word "left". Rolling them from revenue
    // overwrote both with the wrong figure, so the render's own text stands.
    if (own.rank) mpNumber(el('strip-rank'), own.rank.position, (v) => String(Math.round(v)), 260, 80);
    // The month total is left exactly as the render wrote it: it is a total, and a
    // total that counts from zero is briefly a different number than the one on
    // the screen beside it.
  }
}

function render(next) {
  state = next;
  requestAnimationFrame(updateScrollCue);

  // A confirmation that is already saved survives a relaunch: he confirmed this
  // number before, so the gate must not ask again every morning. It reopens only
  // when there is no saved confirmation or the identity was cleared.
  if (sessionConfirmedId === null) {
    const saved = String((state.settings && state.settings.ownAgentConfirmedId) || '');
    if (saved && saved === String(currentAgentId() || '')) sessionConfirmedId = saved;
  }

  const typing = [ui.ownId, ui.supporterId, ui.clientName].includes(document.activeElement);
  if (!typing) {
    ui.ownId.value = state.settings.ownAgentId || '';
  const callNameField = el('set-call-name');
  if (callNameField && document.activeElement !== callNameField) {
    const stored = state.settings.callName;
    callNameField.value = stored && String(stored.id) === String(state.settings.ownAgentId || '') ? stored.name : '';
  }
    ui.supporterId.value = state.settings.supportedAgentId || '';
  }

  if (!breaksBuilt) buildBreakRows();
  renderLive();
  renderDataSafety();
  renderHero();
  renderShape();
  renderRankScreen();
  renderRebuttals();
  renderOffersTab();
  renderAuthGate();
  renderBand();
  renderSession();
  renderGoogleSetup();
  renderLog();
  renderUnlockLog();
  renderDailyOffers();
  renderChat();
  renderAchievements();
  renderLedger();
  renderProfile();
  renderLeaders();
  renderRadar();
  renderTable();
  renderRankList(ui.topProfit, state.lists.topProfit, {
    value: (a) => money(a.profit),
    number: (a) => Number(a.profit),
    valueClass: (a) => (Number(a.profit) >= 0 ? 'gold' : ''),
    emptyText: 'Nothing yet.'
  });
  // The heading names the number of rows the card actually holds: it said "Top 5"
  // over three rows, which is a card promising something it does not deliver.
  {
    const held = ((state.lists && state.lists.topProfit) || []).length;
    const head = ui.topProfit && ui.topProfit.closest('.card')
      ? ui.topProfit.closest('.card').querySelector('h2')
      : null;
    if (head) head.textContent = held > 0 ? `Top ${held} by profit` : 'Top by profit';
  }
  renderRankList(ui.closest, state.lists.closest, {
    value: (a) => money(a.revenue),
    number: (a) => Number(a.revenue),
    valueClass: () => 'gold',
    emptyText: 'No one below the target.',
    distanceTo: Number(state.threshold) || 50
  });

  const stamp = state.lastFetch ? `Last updated ${clockTime(state.lastFetch)}` : 'Not read yet';
  const topStamp = document.getElementById('top-profit-stamp');
  const closeStamp = document.getElementById('closest-stamp');
  if (topStamp) topStamp.textContent = stamp;
  if (closeStamp) closeStamp.textContent = stamp;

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
  applyTheme(state && state.settings ? state.settings.theme : 'tanis');
  applyMotionMode(state && state.settings ? state.settings.motion : 'full');
  const motionSelect = el('set-motion');
  if (motionSelect && state && state.settings) motionSelect.value = state.settings.motion || 'full';
  renderStale();
  renderSettings();
  renderHistoryStore();
  refreshHistoryStore();
  const versionChip = document.getElementById('version-chip');
  const version = (state && state.version) || '';
  if (versionChip) {
    versionChip.dataset.version = `v${version || '—'}`;
    if (!versionChip.classList.contains('warn')) versionChip.textContent = versionChip.dataset.version;
  }
  // Trial and demo screens must not carry a personal name in the footer.
  const credit = document.querySelector('.credits');
  if (credit && state && state.settings && state.settings.trial && credit.firstChild) {
    credit.firstChild.textContent = 'Sample data · demo build · ';
  }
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
  applyRole();
  applyFloorAccess();
  // One hook for the craft layer: the indicator, the count-ups and the bars all
  // run after the screen has been drawn, never before it.
  if (window.craftPulse) window.craftPulse();
  applyMotion();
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
  ui.status.textContent = `Supporter set to ${agent.name} (${agent.id}) — press Set the agent on the dashboard.`;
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

  // Signed in, the number has to be on the sheet and has to be nobody else's
  // account. There is no way past this screen without both.
  const signedIn = Boolean(state.session && state.session.signedIn);
  if (signedIn) {
    if (!matches.length) {
      // Not on tonight's floor does not mean not in the company. Ask the app what it
      // knows: tonight's rows, then the master workbook's roster, then the number
      // bound on this machine - and only then refuse, naming what was checked.
      if (state.loading) {
        ui.gateError.classList.remove('hidden');
        ui.gateError.textContent = 'Reading the sheet… try again in a moment.';
        return;
      }
      // The half-hour live sheet is not a gate on being recognised: a number the
      // master workbook carries is enough, even when tonight's sheet is stale or
      // could not be read at all.
      const known = api.identityLookup ? await api.identityLookup(value) : null;
      if ((!known || known.ok !== true) && state.error && !(state.agents || []).length) {
        ui.gateError.classList.remove('hidden');
        ui.gateError.textContent = `The sheet could not be read just now (${state.error}). Try again in a moment.`;
        return;
      }
      if (!known || known.ok !== true) {
        ui.gateError.classList.remove('hidden');
        ui.gateError.textContent = (known && known.message) || `${value} is not in tonight's sheet, not in the master roster, not bound on this machine.`;
        return;
      }
      matches.push({ id: value, name: known.name || '', campaign: known.campaign || '' });
    }
    if (api.checkNumber) {
      const check = await api.checkNumber(value);
      if (check && check.ok === false) {
        ui.gateError.classList.remove('hidden');
        ui.gateError.textContent = check.message;
        return;
      }
    }
    // The row is on the sheet: name it from the row we just matched. This used to
    // wait for state.own, which is only filled once a number is already saved, so a
    // correct number could never get past the screen.
    const row = matches[0];
    const name = String(row.name || '').trim();
    if (!name) {
      ui.gateError.classList.remove('hidden');
      ui.gateError.textContent = `${value} is on the sheet but the name column is empty. Tell your team leader before continuing.`;
      return;
    }
    pendingBind = { id: value, name };
    ui.gateCampaign.classList.add('hidden');
    ui.gateResult.classList.remove('hidden');
    ui.gateName.textContent = `The sheet says ${value} is ${name}.`;
    scheduleAutoSignIn(value, name);
    return;
  }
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

  // Signed in with no name from the sheet yet: the number is not accepted until the
  // sheet confirms it. Nothing to continue past.
  if (signedIn) {
    ui.gateError.classList.remove('hidden');
    ui.gateError.textContent = state.error
      ? `The sheet could not be read just now (${state.error}). Your number was not checked. Try again in a moment.`
      : `${value} is not on tonight's sheet. Check the number and try again.`;
    return;
  }

  // Not signed in (trial build): no name yet, let him in now. The name is confirmed
  // whenever the sheet answers, and the card says it is not confirmed yet.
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

// The sheet has named the number: show the name, then sign straight in. "Not me"
// stops it, which is the only reason this needs a pause at all.
let pendingBind = null;
let autoSignInTimer = null;
let autoSignInFor = '';
function scheduleAutoSignIn(id, name) {
  if (!id || autoSignInFor === id) return;
  clearTimeout(autoSignInTimer);
  autoSignInTimer = setTimeout(async () => {
    autoSignInFor = id;
    sessionConfirmedId = id;
    const result = api.bindAgent ? await api.bindAgent(id, name) : null;
    if (result && result.ok && result.state) {
      render(result.state);
      return;
    }
    if (result && !result.ok) {
      ui.gateError.classList.remove('hidden');
      ui.gateError.textContent = result.message || 'That number could not be saved to this account.';
      return;
    }
    render(await api.confirmIdentity(id, name));
  }, 1300);
}

ui.gateLookup.addEventListener('click', lookUp);
ui.gateNumber.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') lookUp();
});
/* ------------------------------------------------------- the history store */

function renderHistoryStore(status) {
  const data = status || state.history || null;
  if (!ui.historyNote) return;
  if (ui.historyStore) ui.historyStore.checked = Boolean(state.settings && state.settings.historyStoreEnabled);
  const enabled = Boolean(state.settings && state.settings.historyStoreEnabled);
  if (ui.historyExport) ui.historyExport.disabled = !enabled;
  if (ui.historyRestore) ui.historyRestore.disabled = !enabled;
  if (ui.historyPass) ui.historyPass.disabled = !enabled;
  if (!data) {
    ui.historyNote.textContent = enabled
      ? 'On. Every sheet read adds a row for each agent, on this machine only.'
      : 'Off. Nothing is kept until you turn it on. The backup is one file you can copy anywhere; it opens only with your passphrase.';
    return;
  }
  if (data.error) {
    ui.historyNote.textContent = `The store could not be written: ${data.error}`;
    return;
  }
  if (!data.enabled) {
    ui.historyNote.textContent = 'Off. Nothing is kept until you turn it on. The backup is one file you can copy anywhere; it opens only with your passphrase.';
    return;
  }
  const rows = data.rows || {};
  const sales = data.sales || {};
  // The sales tab is the only place a credited offer is ever dated, so its state
  // is part of the store's own state: if it is not collecting, the app must say so
  // rather than let an empty offer list read as "nothing was credited".
  const salesLine = sales.error
    ? ` The sales tab could not be read: ${sales.error}`
    : sales.rows
      ? ` ${sales.rows} credited offer rows across ${sales.agents || 0} agents, ${sales.delayed || 0} of them with a delay written in the name.`
      : ' The sales tab has not been read yet; the first read dates every offer it finds.';
  ui.historyNote.textContent = `${rows.agents || 0} agents, ${rows.days || 0} agent-days, ${rows.competition_days || 0} competition days, ${rows.reads || 0} reads. On this machine only.${salesLine}`;
}

async function refreshHistoryStore() {
  try {
    const status = await api.historyStatus();
    renderHistoryStore(status);
  } catch {
    /* the note keeps whatever it last said */
  }
}

if (ui.historyStore) {
  ui.historyStore.addEventListener('change', async () => {
    await saveSettings({ historyStoreEnabled: Boolean(ui.historyStore.checked) });
    refreshHistoryStore();
  });
}

if (ui.historyExport) {
  ui.historyExport.addEventListener('click', async () => {
    const passphrase = ui.historyPass ? ui.historyPass.value : '';
    if (String(passphrase).length < 8) {
      ui.historyNote.textContent = 'The passphrase must be at least 8 characters. It is not saved anywhere.';
      return;
    }
    ui.historyNote.textContent = 'Writing the backup…';
    const result = await api.historyExport(passphrase);
    if (ui.historyPass) ui.historyPass.value = '';
    if (result && result.ok) {
      ui.historyNote.textContent = `Backup written: ${result.agents} agents, ${result.days} agent-days, ${Math.round(result.bytes / 1024)} KB. It opens only with that passphrase.`;
    } else if (result && result.canceled) {
      refreshHistoryStore();
    } else {
      ui.historyNote.textContent = `The backup was not written: ${(result && result.error) || 'unknown error'}.`;
    }
  });
}

if (ui.historyRestore) {
  ui.historyRestore.addEventListener('click', async () => {
    const passphrase = ui.historyPass ? ui.historyPass.value : '';
    if (String(passphrase).length < 8) {
      ui.historyNote.textContent = 'Type the passphrase of the backup you are restoring first.';
      return;
    }
    const result = await api.historyRestore(passphrase);
    if (ui.historyPass) ui.historyPass.value = '';
    if (result && result.ok) {
      // Refresh the counts first, then say what happened: the other order loses the
      // message under the refreshed status line.
      await refreshHistoryStore();
      ui.historyNote.textContent = `Restored ${result.agents} agents and ${result.days} agent-days. The store it replaced is kept beside it.`;
    } else if (result && result.canceled) {
      refreshHistoryStore();
    } else {
      ui.historyNote.textContent = `Nothing was restored: ${(result && result.error) || 'unknown error'}.`;
    }
  });
}

ui.gateYes.addEventListener('click', async () => {
  const id = String(state.settings.ownAgentId || '');
  // The sheet may not carry them tonight; the store may still know the number.
  const known = state.ownHistory && state.ownHistory.seen && String(state.ownHistory.id) === String(id) ? state.ownHistory : null;
  if (!state.own || state.own.id !== id) {
    if (!known) return;
    sessionConfirmedId = id;
    await api.confirmIdentity(id, known.name || '', known.campaign || '');
    await refresh();
    return;
  }
  sessionConfirmedId = id;
  const signedIn = Boolean(state.session && state.session.signedIn);
  if (signedIn && api.bindAgent) {
    const result = await api.bindAgent(id, state.own.name);
    if (!result || !result.ok) {
      ui.gateError.classList.remove('hidden');
      ui.gateError.textContent = (result && result.message) || 'That number could not be saved to this account.';
      return;
    }
    ui.gateError.classList.add('hidden');
    pendingBind = null;
    if (result.state) render(result.state);
    else render(await api.confirmIdentity(id, state.own.name));
    return;
  }
  render(await api.confirmIdentity(id, state.own.name));
});
const continueWithoutSheet = async () => {
  if (state.session && state.session.signedIn) return;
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
if (ui.gateContinue) ui.gateContinue.addEventListener('click', continueWithoutSheet);
ui.gateNumber.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') continueWithoutSheet();
});
ui.gateNo.addEventListener('click', () => {
  clearTimeout(autoSignInTimer);
  autoSignInFor = '';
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
const callNameInput = document.getElementById('set-call-name');
if (callNameInput) {
  callNameInput.addEventListener('change', () => {
    const id = String((state.settings && state.settings.ownAgentId) || '').trim();
    const name = String(callNameInput.value || '').trim();
    saveSettings({ callName: { id, name } });
  });
}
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
      toast({ title: 'Agent set', body: 'This is the agent whose work you are recording.', tone: 'good' });
      ui.offersGrid.classList.add('flash-gold');
      setTimeout(() => ui.offersGrid.classList.remove('flash-gold'), 1200);
    } else {
      sounds.error();
      const why = (outcome.result && outcome.result.message) || 'That number cannot be used to unlock offers.';
      toast({ title: 'That number was not accepted', body: why, tone: 'error' });
    }
  } finally {
    ui.unlockBtn.disabled = false;
  }
});

ui.editCancel?.addEventListener('click', () => {
  endEdit();
  Object.keys(ticks).forEach((id) => delete ticks[id]);
  Object.keys(records).forEach((id) => delete records[id]);
  if (ui.clientName) ui.clientName.value = '';
  if (ui.clientPhone) ui.clientPhone.value = '';
  if (ui.clientNotes) ui.clientNotes.value = '';
  clientName = '';
  updateGridState();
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
    const payload = {
      customerName: name,
      phone: (ui.clientPhone && ui.clientPhone.value) || '',
      custom: (ui.clientCustom && ui.clientCustom.value) || 0,
      notes: (ui.clientNotes && ui.clientNotes.value) || '',
      ticked,
      records
    };
    const outcome = editingRowId
      ? await api.editLogEntry({ ...payload, rowId: editingRowId })
      : await api.addLogEntry(payload);
    if (outcome && outcome.error) {
      sounds.error();
      toast({ title: editingRowId ? 'Not changed' : 'Not added', body: outcome.error, tone: 'error' });
      return;
    }
    if (outcome && outcome.ok === false) {
      sounds.error();
      toast({ title: 'Not changed', body: outcome.error || 'That row could not be changed.', tone: 'error' });
      return;
    }
    const wasEdit = Boolean(editingRowId);
    // Show the day the row went into, so the client he just added is on screen.
    logDayChoice = null;
    endEdit();
    Object.keys(ticks).forEach((id) => delete ticks[id]);
    Object.keys(records).forEach((id) => delete records[id]);
    ui.clientName.value = '';
    if (ui.clientPhone) ui.clientPhone.value = '';
    if (ui.clientCustom) ui.clientCustom.value = '';
    if (ui.clientNotes) ui.clientNotes.value = '';
    clientName = '';
    updateGridState();
    render(outcome.state);
    sounds.unlock();
    toast({
      title: wasEdit ? 'Changed in the Log' : 'Added to the Log',
      body: wasEdit
        ? `${name}: the row now carries ${ticked.length} offer${ticked.length === 1 ? '' : 's'}, and says it was edited.`
        : `${name} with ${ticked.length} offer${ticked.length === 1 ? '' : 's'}.`,
      tone: 'good'
    });
    ui.status.textContent = `${name} added to the log`;
  });
}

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
    name: (ui.clientName && ui.clientName.value) || '',
    phone: (ui.clientPhone && ui.clientPhone.value) || '',
    custom: (ui.clientCustom && ui.clientCustom.value) || '',
    notes: (ui.clientNotes && ui.clientNotes.value) || '',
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
  if (ui.clientName && !ui.clientName.value) ui.clientName.value = draft.name || '';
  // The restored name is a real client: the box and what the screen thinks must not
  // disagree, or a name sitting in the field still counts as no client at all.
  if (ui.clientName && ui.clientName.value) clientName = ui.clientName.value;
  if (ui.clientPhone && !ui.clientPhone.value) ui.clientPhone.value = draft.phone || '';
  if (ui.clientCustom && !ui.clientCustom.value) ui.clientCustom.value = draft.custom || '';
  if (ui.clientNotes && !ui.clientNotes.value) ui.clientNotes.value = draft.notes || '';
  (draft.ticked || []).forEach((id) => {
    const box = document.querySelector(`input[data-offer-id="${id}"]`);
    if (box && !box.checked) {
      box.checked = true;
      const chip = box.closest('.check-chip');
      if (chip) chip.classList.add('on');
    }
  });
  if (draft.name || draft.ticked.length) {
    ui.status.textContent = 'Unsaved client restored from your last session';
    ui.status.classList.remove('error');
  }
}

[ui.clientName, ui.clientPhone, ui.clientCustom, ui.clientNotes].forEach((node) => {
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


/* The front door's one button. It used to sit inside the setup-fields guard, so
   when the fields left the screen the listener went with them and the button did
   nothing at all. It stands on its own now. */
if (el('auth-copy')) {
  el('auth-copy').addEventListener('click', async () => {
    const link = el('auth-link');
    if (!link || !link.value) return;
    try {
      await navigator.clipboard.writeText(link.value);
      el('auth-copy').textContent = 'Copied';
    } catch {
      // No clipboard permission: the field is selectable, so select it for them.
      link.select();
      el('auth-copy').textContent = 'Press Ctrl+C';
    }
    setTimeout(() => { if (el('auth-copy')) el('auth-copy').textContent = 'Copy link'; }, 2500);
  });
}

if (el('auth-cancel')) {
  el('auth-cancel').addEventListener('click', async () => {
    if (window.taskSupport.cancelSignIn) {
      const answer = await window.taskSupport.cancelSignIn();
      if (answer && answer.state) render(answer.state);
    }
    authStalled = false;
    authError = '';
    renderAuthGate();
  });
}

if (el('auth-signin')) {
  el('auth-signin').addEventListener('click', async () => {
    if (el('auth-signin').disabled) return;
    authError = '';
    authBusy = true;
    renderAuthGate();
    const result = await window.taskSupport.signIn();
    authBusy = false;
    if (result && result.state) render(result.state);
    if (result && !result.ok) {
      authStalled = false;
      if (authStallTimer) { clearTimeout(authStallTimer); authStallTimer = null; }
      authError = result.error || 'The sign-in did not complete.';
      renderAuthGate();
      // No sheet, no app: the window says why and then closes itself.
      if (result.denied) {
        const closing = el('auth-closing');
        if (closing) closing.classList.remove('hidden');
        if (el('auth-signin')) el('auth-signin').disabled = true;
        setTimeout(() => { if (window.taskSupport.quit) window.taskSupport.quit(); }, 12000);
      }
    }
  });
}

if (el('reb-pick')) {
  el('reb-pick').addEventListener('click', async () => {
    const button = el('reb-pick');
    button.disabled = true;
    const result = await window.taskSupport.pickRebutbalsFile();
    button.disabled = false;
    if (result && result.state) render(result.state);
    if (result && result.error) {
      const copy = el('reb-setup-copy');
      if (copy) copy.textContent = result.error;
    }
  });
}

if (ui.sessionSignOut) {
  ui.sessionSignOut.addEventListener('click', async () => {
    if (ui.sessionSignOut.disabled) return;
    ui.sessionSignOut.disabled = true;
    ui.sessionSignOut.textContent = 'Signing out…';
    const result = await window.taskSupport.signOut();
    if (result && result.state) render(result.state);
    else renderSession();
  });
}

if (ui.logDay) {
  ui.logDay.addEventListener('change', () => {
    logDayChoice = ui.logDay.value;
    renderBand();
    renderLog();
  });
}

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

if (ui.openProfile) ui.openProfile.addEventListener('click', () => showView('profile'));
if (ui.profileBack) ui.profileBack.addEventListener('click', () => showView('dashboard'));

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
// Rebuttals: the search box and the category chips drive the list; both are cheap
// enough at this size to re-render on every keystroke.
(function wireRebuttals() {
  const input = el('reb-query');
  if (input) {
    input.addEventListener('input', () => {
      rebQuery = input.value;
      renderRebuttals();
    });
  }
  const cats = el('reb-categories');
  if (cats) {
    cats.addEventListener('click', (event) => {
      const chip = event.target.closest('.reb-chip');
      if (!chip) return;
      rebCategory = String(chip.dataset.category || '');
      renderRebuttals();
    });
  }
})();

function applyBrandLogo() {
  const loaded = ui.brandLogo.complete && ui.brandLogo.naturalWidth > 0;
  ui.brandLogo.hidden = !loaded;
  ui.brandWordmark.hidden = loaded;
}
ui.brandLogo.addEventListener('load', applyBrandLogo);
ui.brandLogo.addEventListener('error', applyBrandLogo);
applyBrandLogo();

(async function init() {
  // First paint is the one moment the app can have nothing to draw: no sheet, no
  // account, no saved numbers. Say what it is doing instead of failing silently.
  try {
    render(await api.getState());
  } catch (error) {
    const why = error && error.message ? error.message : String(error);
    console.error('STATE INIT FAILED', why);
    if (ui.status) ui.status.textContent = 'Reading the sheet…';
  }
})();

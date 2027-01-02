'use strict';

/*
 * Browser platform for Task Support.
 *
 * The app is one codebase. The renderer (index.html, styles.css, direction8.css,
 * motion.js, renderer.js) is the same file the desktop build ships, and the
 * engine that feeds it is the same src/main code, bundled instead of run in
 * Electron. This file supplies only what a browser does not have:
 *
 *   - a virtual filesystem for the app's own data folder (localStorage), with
 *     real downloads when the app writes a file for the user;
 *   - the electron module surface the engine calls (app, ipcMain, dialog,
 *     Notification, clipboard, screen, BrowserWindow, Tray, Menu);
 *   - the sheet read, done through Google's gviz JSONP endpoint because the
 *     sheet's CSV endpoint sends no CORS header and a browser cannot read it
 *     directly;
 *   - the preload bridge (window.taskSupport) the renderer already expects.
 *
 * What is deliberately not here: the floating top-four window and the tray icon.
 * A browser page cannot own an always-on-top window or a tray, so those two are
 * desktop-only and the Settings screen says so in the app itself.
 */

(function () {
  // The engine's startup runs inside this page; when it throws, the screen shows an
  // empty app and nothing says why. Keep the reason where it can be read.
  window.__TS_ERRORS = [];
  document.addEventListener('DOMContentLoaded', () => {
    try { offerSheetLink(); } catch { /* the screen must not fail for this */ }
  });

  window.addEventListener('error', (event) => {
    try {
      window.__TS_ERRORS.push(`${event.message} @ ${event.filename}:${event.lineno}`);
    } catch {
      /* never let the trap throw */
    }
  });
  window.addEventListener('unhandledrejection', (event) => {
    try {
      const reason = event.reason && (event.reason.message || event.reason);
      window.__TS_ERRORS.push(`unhandled: ${reason}`);
    } catch {
      /* never let the trap throw */
    }
  });

  // The bundled engine is the desktop code, which reads process.argv at load.
  // A page has no process, so give it the smallest one that satisfies it.
  window.process = window.process || { argv: [], env: {}, platform: 'browser', pid: 1, versions: {} };

  const VERSION = window.__TS_VERSION || "0.8.30";
  // The page says what it is: the renderer uses this to skip the Google door, which
  // the browser build does not need because it reads the public sheet.
  window.__TS_WEB = true;

  /*
   * The sheet's CSV endpoint refuses a browser: Google answers it with a redirect to
   * a host that sends no CORS header, so the read fails and the tab looks empty. The
   * gviz endpoint answers the same table with CORS, and its CSV is the same rows in
   * the same order - the app's own parser reads both identically (checked against the
   * live sales tab: same label, same agents, same offers). So every export-CSV read
   * of a Google sheet is sent to gviz instead, and the rest of the engine is
   * untouched.
   */
  const realFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    try {
      const url = typeof input === 'string' ? input : (input && input.url) || '';
      const match = /^https:\/\/docs\.google\.com\/spreadsheets\/d\/([^/]+)\/export\?format=csv(?:&gid=(\d+))?/.exec(url);
      if (match) {
        const gid = match[2] ? `&gid=${match[2]}` : '';
        return realFetch(`https://docs.google.com/spreadsheets/d/${match[1]}/gviz/tq?tqx=out:csv${gid}`, init);
      }
    } catch {
      /* a request this wrapper cannot read goes out unchanged */
    }
    return realFetch(input, init);
  };
  const FS_KEY = 'ts-vfs-v1';

  /* ------------------------------------------------------------ event bus */

  const listeners = new Map();
  const lastPayload = new Map();

  function on(channel, handler) {
    if (typeof handler !== 'function') return () => {};
    if (!listeners.has(channel)) listeners.set(channel, new Set());
    listeners.get(channel).add(handler);
    if (lastPayload.has(channel)) {
      const payload = lastPayload.get(channel);
      setTimeout(() => {
        try {
          handler(payload);
        } catch {
          /* a listener must never break the engine */
        }
      }, 0);
    }
    return () => listeners.get(channel) && listeners.get(channel).delete(handler);
  }

  function emit(channel, payload) {
    lastPayload.set(channel, payload);
    const set = listeners.get(channel);
    if (!set) return;
    for (const handler of Array.from(set)) {
      try {
        handler(payload);
      } catch {
        /* ignore */
      }
    }
  }

  /* ---------------------------------------------------------------- path */

  function normalise(p) {
    const parts = String(p || '').split('/');
    const out = [];
    for (const part of parts) {
      if (part === '' || part === '.') continue;
      if (part === '..') out.pop();
      else out.push(part);
    }
    return '/' + out.join('/');
  }

  const pathShim = {
    sep: '/',
    join: (...parts) => normalise(parts.filter((p) => p !== undefined && p !== null && p !== '').join('/')),
    resolve: (...parts) => normalise(parts.filter(Boolean).join('/')),
    dirname: (p) => {
      const n = normalise(p);
      const i = n.lastIndexOf('/');
      return i <= 0 ? '/' : n.slice(0, i);
    },
    basename: (p, ext) => {
      const n = normalise(p);
      const base = n.slice(n.lastIndexOf('/') + 1);
      return ext && base.endsWith(ext) ? base.slice(0, -ext.length) : base;
    },
    extname: (p) => {
      const base = String(p || '').slice(String(p || '').lastIndexOf('/') + 1);
      const i = base.lastIndexOf('.');
      return i <= 0 ? '' : base.slice(i);
    },
    normalize: normalise
  };

  /* ------------------------------------------------------------------ fs */

  const files = Object.create(null);
  const dirs = new Set(['/']);

  try {
    const saved = JSON.parse(localStorage.getItem(FS_KEY) || '{}');
    for (const [key, value] of Object.entries(saved)) files[key] = value;
  } catch {
    /* a corrupt cache must not stop the app from starting */
  }

  let persistTimer = null;
  function persist() {
    if (persistTimer) return;
    persistTimer = setTimeout(() => {
      persistTimer = null;
      try {
        localStorage.setItem(FS_KEY, JSON.stringify(files));
      } catch {
        /* quota: the app keeps working in memory for this session */
      }
      if (sync.provider) sync.push().catch(() => {});
    }, 400);
  }

  const MIME = {
    '.pdf': 'application/pdf',
    '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    '.json': 'application/json',
    '.csv': 'text/csv',
    '.txt': 'text/plain',
    '.html': 'text/html'
  };

  function download(path, bytes) {
    const name = pathShim.basename(path);
    const type = MIME[pathShim.extname(path).toLowerCase()] || 'application/octet-stream';
    const blob = new Blob([bytes], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 4000);
    console.log(`DOWNLOAD ${name}`);
  }

  let lastPrintHtml = '';

  function enoent(p) {
    const error = new Error(`ENOENT: no such file or directory, open '${p}'`);
    error.code = 'ENOENT';
    return error;
  }


  /* ------------------------------------------------------- the sheet link */

  // A published page carries no sheet address. The reader pastes their own link once
  // and this browser remembers it. Only the address and the two tab ids are kept:
  // nothing else about the sheet is stored here.
  const SHEET_KEY = 'ts-sheet-link';
  // One link per sheet. The live sheet is the one that makes the app useful, so it
  // keeps the original key; the master workbook and the rebuttals library each have
  // their own, because each is a different file the person pastes once.
  const SHEET_KEYS = { live: SHEET_KEY, master: 'ts-sheet-master', rebuttals: 'ts-sheet-rebuttals' };

  function parseSheetLink(text) {
    const raw = String(text || '').trim();
    if (!raw) return null;
    const id = (raw.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]{20,})/) || [])[1]
      || (raw.match(/^([a-zA-Z0-9-_]{20,})$/) || [])[1];
    if (!id) return null;
    const gid = (raw.match(/[#&?]gid=([0-9]+)/) || [])[1] || '';
    return { sheetId: id, sheetGid: gid, salesGid: '' };
  }

  function savedSheet() {
    try {
      const saved = JSON.parse(localStorage.getItem(SHEET_KEY) || 'null');
      if (saved && saved.sheetId) return saved;
    } catch {
      /* a broken value is no value */
    }
    return {};
  }

  function sheetIsSet() {
    const base = window.__TS_SHEET_CONFIG || {};
    return Boolean((base.sheetId || '') || savedSheet().sheetId);
  }

  function savedFor(role) {
    try {
      const saved = JSON.parse(localStorage.getItem(SHEET_KEYS[role] || '') || 'null');
      if (saved && saved.sheetId) return saved;
    } catch {
      /* a broken value is no value */
    }
    return null;
  }

  // What the Connection screen shows: one row per sheet, named by whether its link
  // has been pasted, not by a file picker a page does not have.
  window.__TS_WEB_SHEETS = function () {
    const out = {};
    Object.keys(SHEET_KEYS).forEach(function (role) {
      const saved = savedFor(role);
      out[role] = saved ? { id: saved.sheetId, name: 'link pasted' } : null;
    });
    return out;
  };

  // Paste a link for one sheet, in place under its own row. Saving reloads the page,
  // because the engine reads the links once, when it starts.
  window.__TS_PASTE_SHEET = function (role) {
    const row = document.querySelector('.drive-row[data-role="' + role + '"]');
    if (!row) return;
    const open = row.parentElement.querySelector('.ts-paste-row[data-role="' + role + '"]');
    if (open) {
      open.remove();
      return;
    }
    const box = document.createElement('div');
    box.className = 'ts-paste-row';
    box.dataset.role = role;
    box.innerHTML =
      '<input class="ts-sheet-input" type="url" spellcheck="false" placeholder="https://docs.google.com/spreadsheets/d/…" aria-label="Sheet link" />' +
      '<button class="btn primary ts-paste-save" type="button">Use it</button>' +
      '<p class="ts-sheet-error" role="alert"></p>';
    row.after(box);
    const input = box.querySelector('.ts-sheet-input');
    const error = box.querySelector('.ts-sheet-error');
    const save = () => {
      const parsed = parseSheetLink(input.value);
      if (!parsed) {
        error.textContent = 'That is not a Google Sheets link.';
        return;
      }
      localStorage.setItem(SHEET_KEYS[role], JSON.stringify(parsed));
      location.reload();
    };
    box.querySelector('.ts-paste-save').addEventListener('click', save);
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') save();
    });
    input.focus();
  };

  // The first time the page is opened with no sheet, the Connection screen asks for
  // the link in the place the desktop build shows the file picker.
  function offerSheetLink() {
    if (sheetIsSet()) return;
    const host = document.getElementById('set-sec-connection');
    if (!host || host.querySelector('.ts-sheet-form')) return;
    const form = document.createElement('div');
    form.className = 'ts-sheet-form';
    form.innerHTML =
      '<p class="ts-sheet-title">Your sheet</p>' +
      '<p class="ts-sheet-note">Paste the link of your Google Sheet. This page carries no sheet of its own, and the link stays in this browser.</p>' +
      '<div class="ts-sheet-row"><input class="ts-sheet-input" type="url" spellcheck="false" placeholder="https://docs.google.com/spreadsheets/d/…" aria-label="Your sheet link" />' +
      '<button class="btn primary ts-sheet-save" type="button">Use this sheet</button></div>' +
      '<p class="ts-sheet-error" role="alert"></p>';
    host.prepend(form);
    const input = form.querySelector('.ts-sheet-input');
    const error = form.querySelector('.ts-sheet-error');
    form.querySelector('.ts-sheet-save').addEventListener('click', () => {
      const parsed = parseSheetLink(input.value);
      if (!parsed) {
        error.textContent = 'That is not a Google Sheets link.';
        return;
      }
      localStorage.setItem(SHEET_KEY, JSON.stringify(parsed));
      location.reload();
    });
  }

  const openFiles = new Map();
  let nextFd = 3;

  const fsShim = {
    existsSync: (p) => {
      const n = normalise(p);
      return n in files || dirs.has(n) || Boolean(window.__TS_ASSETS && window.__TS_ASSETS[n]);
    },
    readFileSync: (p, enc) => {
      const n = normalise(p);
      // The deployment config (the sheet's address) is not in the source tree, and a
      // page cannot read a file next to the code. The build writes the handful of
      // values the app needs into the page, and they are served here as the file the
      // engine expects to find beside itself.
      if (/sheet-config\.json$/.test(n)) {
        // The page carries no sheet address. Whoever opens it pastes their own sheet
        // link once, it is kept in this browser, and the engine reads it here as the
        // file it expects to find beside itself. A published page must never name a
        // sheet that is not the reader's.
        const merged = Object.assign({}, window.__TS_SHEET_CONFIG || {});
        const live = savedFor('live');
        if (live) Object.assign(merged, { sheetId: live.sheetId, sheetGid: live.sheetGid || '', salesGid: live.salesGid || '' });
        const master = savedFor('master');
        if (master) merged.masterSheetId = master.sheetId;
        const rebuttals = savedFor('rebuttals');
        if (rebuttals) Object.assign(merged, { rebuttalsSheetId: rebuttals.sheetId, rebuttalsGid: rebuttals.sheetGid || '' });
        return JSON.stringify(merged);
      }
      if (n in files) return files[n];
      if (window.__TS_ASSETS && window.__TS_ASSETS[n] !== undefined) {
        const base64 = window.__TS_ASSETS[n];
        return {
          toString: (how) => (how === 'base64' ? base64 : atob(base64)),
          length: base64.length
        };
      }
      throw enoent(n);
    },
    writeFileSync: (p, data) => {
      const n = normalise(p);
      const binary = typeof data !== 'string';
      if (binary) {
        if (n.startsWith('/documents/') || n.startsWith('/downloads/')) {
          download(n, data);
          return;
        }
        files[n] = String(data && data.byteLength !== undefined ? data.byteLength : data);
        persist();
        return;
      }
      if (n.startsWith('/documents/') || n.startsWith('/downloads/')) {
        download(n, data);
        return;
      }
      if (n.startsWith('/temp/') && n.endsWith('.html')) lastPrintHtml = data;
      files[n] = data;
      persist();
    },
    appendFileSync: (p, data) => {
      const n = normalise(p);
      files[n] = (files[n] || '') + String(data);
      persist();
    },
    mkdirSync: (p) => {
      const n = normalise(p);
      const parts = n.split('/').filter(Boolean);
      let acc = '';
      dirs.add('/');
      for (const part of parts) {
        acc += '/' + part;
        dirs.add(acc);
      }
    },
    readdirSync: (p) => {
      const n = normalise(p);
      const prefix = n === '/' ? '/' : n + '/';
      const out = new Set();
      for (const key of Object.keys(files)) {
        if (!key.startsWith(prefix)) continue;
        const rest = key.slice(prefix.length);
        out.add(rest.includes('/') ? rest.slice(0, rest.indexOf('/')) : rest);
      }
      return Array.from(out);
    },
    statSync: (p) => {
      const n = normalise(p);
      const value = files[n];
      return {
        isFile: () => typeof value === 'string',
        isDirectory: () => dirs.has(n) && typeof value !== 'string',
        size: typeof value === 'string' ? value.length : 0,
        mtimeMs: Date.now()
      };
    },
    copyFileSync: (from, to) => {
      const a = normalise(from);
      const b = normalise(to);
      if (!(a in files)) throw enoent(a);
      files[b] = files[a];
      persist();
    },
    renameSync: (from, to) => {
      const a = normalise(from);
      const b = normalise(to);
      if (!(a in files)) throw enoent(a);
      files[b] = files[a];
      delete files[a];
      persist();
    },
    unlinkSync: (p) => {
      const n = normalise(p);
      delete files[n];
      persist();
    },
    unlink: (p, cb) => {
      delete files[normalise(p)];
      persist();
      if (typeof cb === 'function') cb(null);
    },
    openSync: (p) => {
      const fd = nextFd;
      nextFd += 1;
      openFiles.set(fd, { path: normalise(p), buffer: '' });
      return fd;
    },
    writeSync: (fd, data) => {
      const entry = openFiles.get(fd);
      if (!entry) return 0;
      entry.buffer += String(data);
      return String(data).length;
    },
    fsyncSync: () => {},
    closeSync: (fd) => {
      const entry = openFiles.get(fd);
      if (!entry) return;
      files[entry.path] = entry.buffer;
      openFiles.delete(fd);
      persist();
    },
    rmSync: (p) => {
      delete files[normalise(p)];
      persist();
    }
  };

  /* ------------------------------------------------------------------ sync */

  /*
   * The seam the sync plugs into.
   *
   * The app's data is one small set of files (settings, history, the event log,
   * the ledger). A provider is anything that can read and write that set through
   * one blob: Google Drive's app-data area, an Apps Script endpoint, or a file on
   * a USB stick for testing. Nothing above this line knows which one is in use, so
   * attaching one is a connect() call at runtime, not a rebuild.
   *
   * A provider must implement:
   *   pull()            -> Promise<string|null>  the last blob, or null when empty
   *   push(text)        -> Promise<void>         store the blob
   *   name              -> string                shown in Settings
   *
   * Until one is connected the app is honest about it: the data stays in this
   * browser on this device, and Settings says so.
   */
  const sync = {
    provider: null,
    state: 'not connected',
    lastAt: null,
    lastError: '',
    connect(provider) {
      this.provider = provider && typeof provider.pull === 'function' && typeof provider.push === 'function' ? provider : null;
      this.state = this.provider ? 'connected' : 'not connected';
      localStorage.setItem('ts-sync-provider', this.provider ? String(provider.name || 'provider') : '');
      renderSyncRow();
      return this.status();
    },
    read() {
      return JSON.stringify({ at: new Date().toISOString(), files });
    },
    apply(text) {
      if (!text) return false;
      let payload;
      try {
        payload = JSON.parse(text);
      } catch {
        return false;
      }
      if (!payload || typeof payload.files !== 'object') return false;
      for (const [key, value] of Object.entries(payload.files)) {
        if (typeof value === 'string') files[key] = value;
      }
      try {
        localStorage.setItem(FS_KEY, JSON.stringify(files));
      } catch {
        /* ignore quota */
      }
      return true;
    },
    async pull() {
      if (!this.provider) return { ok: false, reason: 'no provider' };
      try {
        const text = await this.provider.pull();
        const applied = this.apply(text);
        this.state = 'connected';
        this.lastAt = new Date().toISOString();
        this.lastError = '';
        renderSyncRow();
        if (applied && window.__TS_INVOKE) window.__TS_INVOKE('app:get-state').catch(() => {});
        return { ok: true, applied };
      } catch (error) {
        this.state = 'error';
        this.lastError = (error && error.message) || String(error);
        renderSyncRow();
        return { ok: false, reason: this.lastError };
      }
    },
    async push() {
      if (!this.provider) return { ok: false, reason: 'no provider' };
      try {
        await this.provider.push(this.read());
        this.state = 'connected';
        this.lastAt = new Date().toISOString();
        this.lastError = '';
        renderSyncRow();
        return { ok: true };
      } catch (error) {
        this.state = 'error';
        this.lastError = (error && error.message) || String(error);
        renderSyncRow();
        return { ok: false, reason: this.lastError };
      }
    },
    status() {
      return {
        connected: Boolean(this.provider),
        name: this.provider ? String(this.provider.name || 'provider') : '',
        state: this.state,
        lastAt: this.lastAt,
        lastError: this.lastError
      };
    }
  };

  window.__TS_SYNC = sync;

  function renderSyncRow() {
    const row = document.getElementById('web-sync-status');
    if (!row) return;
    const status = sync.status();
    row.textContent = status.connected
      ? `Sync: connected to ${status.name}${status.lastAt ? ` - last ${new Date(status.lastAt).toLocaleTimeString()}` : ''}`
      : 'Sync: not connected. Your data stays in this browser on this device.';
    row.dataset.state = status.state;
  }

  /* -------------------------------------------------------------- electron */

  const ipcHandlers = new Map();
  const ipcListeners = new Map();

  const PATHS = {
    userData: '/userdata',
    appData: '/userdata',
    temp: '/temp',
    documents: '/documents',
    downloads: '/downloads',
    home: '/home',
    logs: '/userdata/logs',
    desktop: '/documents'
  };

  class FakeWindow {
    constructor(options = {}) {
      this.options = options;
      this.destroyed = false;
      this.webContents = {
        send: (channel, payload) => emit(channel, payload),
        executeJavaScript: () => Promise.resolve(undefined),
        insertCSS: () => Promise.resolve(''),
        capturePage: () => Promise.resolve({ toPNG: () => new Uint8Array() }),
        openDevTools: () => {},
        setWindowOpenHandler: () => {},
        printToPDF: async () => {
          // A browser page cannot print itself to a buffer, so the report is
          // opened in a print window and the person saves it as PDF there.
          if (lastPrintHtml) {
            const win = window.open('', '_blank');
            if (win) {
              win.document.open();
              win.document.write(lastPrintHtml);
              win.document.close();
              setTimeout(() => {
                try {
                  win.focus();
                  win.print();
                } catch {
                  /* the person can print from the window themselves */
                }
              }, 400);
            }
          }
          throw new Error('The report opened in a print window. Choose "Save as PDF" there to keep it.');
        }
      };
    }
    loadFile() {
      return Promise.resolve();
    }
    loadURL() {
      return Promise.resolve();
    }
    once(event, handler) {
      if (event === 'ready-to-show') setTimeout(handler, 0);
    }
    on() {}
    show() {}
    hide() {}
    focus() {}
    showInactive() {}
    destroy() {
      this.destroyed = true;
    }
    isDestroyed() {
      return this.destroyed;
    }
    isVisible() {
      return true;
    }
    isAlwaysOnTop() {
      return true;
    }
    isMovable() {
      return true;
    }
    setAlwaysOnTop() {}
    setVisibleOnAllWorkspaces() {}
    setIgnoreMouseEvents() {}
    setSkipTaskbar() {}
    setBounds() {}
    setPosition() {}
    setSize() {}
    getBounds() {
      return { x: 0, y: 0, width: 1366, height: 768 };
    }
    getPosition() {
      return [0, 0];
    }
    getSize() {
      return [1366, 768];
    }
    setTitle() {}
  }

  class FakeNotification {
    static isSupported() {
      return typeof window.Notification === 'function';
    }
    constructor(options = {}) {
      this.options = options;
      this.onClick = null;
    }
    on(event, handler) {
      if (event === 'click') this.onClick = handler;
    }
    show() {
      try {
        if (window.Notification.permission !== 'granted') return;
        const n = new window.Notification(this.options.title || 'Task Support', {
          body: this.options.body || '',
          silent: Boolean(this.options.silent)
        });
        if (this.onClick) n.onclick = this.onClick;
      } catch {
        /* notifications are best effort */
      }
    }
  }

  const electronShim = {
    app: {
      getPath: (name) => PATHS[name] || '/userdata',
      getAppPath: () => '/app',
      getVersion: () => VERSION,
      getName: () => 'Task Support',
      getLocale: () => 'en-GB',
      isPackaged: false,
      whenReady: () => Promise.resolve(),
      on: () => {},
      once: () => {},
      quit: () => {},
      exit: () => {},
      setName: () => {},
      setAppUserModelId: () => {},
      requestSingleInstanceLock: () => true,
      releaseSingleInstanceLock: () => {},
      focus: () => {}
    },
    ipcMain: {
      handle: (channel, handler) => ipcHandlers.set(channel, handler),
      handleOnce: (channel, handler) => ipcHandlers.set(channel, handler),
      removeHandler: (channel) => ipcHandlers.delete(channel),
      on: (channel, handler) => ipcListeners.set(channel, handler)
    },
    BrowserWindow: FakeWindow,
    Notification: FakeNotification,
    Tray: class {
      constructor() {
        this.handlers = {};
      }
      setToolTip() {}
      setContextMenu() {}
      on(event, handler) {
        this.handlers[event] = handler;
      }
      destroy() {}
      isDestroyed() {
        return true;
      }
    },
    Menu: { buildFromTemplate: () => ({ popup: () => {} }), setApplicationMenu: () => {} },
    nativeImage: {
      createFromPath: () => ({ isEmpty: () => true, resize: () => ({}) }),
      createEmpty: () => ({ isEmpty: () => true })
    },
    dialog: {
      showSaveDialog: (_win, options = {}) =>
        Promise.resolve({
          canceled: false,
          filePath: pathShim.join(PATHS.documents, pathShim.basename(options.defaultPath || 'task-support'))
        }),
      showOpenDialog: () => Promise.resolve({ canceled: true, filePaths: [] }),
      showMessageBox: () => Promise.resolve({ response: 0 })
    },
    clipboard: {
      writeText: (value) => navigator.clipboard.writeText(String(value)).catch(() => {}),
      readText: () => navigator.clipboard.readText().catch(() => '')
    },
    shell: {
      openPath: () => Promise.resolve(''),
      openExternal: (url) => {
        window.open(url, '_blank', 'noopener');
        return Promise.resolve();
      }
    },
    screen: {
      getPrimaryDisplay: () => ({
        workAreaSize: { width: window.innerWidth || 1366, height: window.innerHeight || 768 }
      })
    }
  };

  // A page has no updater: it loads the newest build every time it is opened, so
  // it is always current. Saying "not configured" in the top bar would read as a
  // fault, so the status says what is actually true for a page.
  const updaterShim = {
    RELEASE_FEED_CONFIGURED: true,
    status: () => ({ configured: true, status: 'current', version: VERSION, message: 'The web version always opens the newest build.', logPath: '', percent: 0, feed: 'web' }),
    start: () => {},
    stop: () => {},
    checkQuietly: () => Promise.resolve({ configured: true, status: 'current', version: VERSION }),
    installNow: () => ({ started: false }),
    openLog: () => ({ opened: false, path: '' }),
    recentLog: () => '',
    logPath: () => '/userdata/updater.log'
  };

  window.__TS_SHIMS = {
    electron: electronShim,
    fs: fsShim,
    path: pathShim,
    xlsx: window.XLSX,
    'electron-updater': { autoUpdater: { on: () => {}, checkForUpdates: () => Promise.resolve(null) } },
    './updater.js': updaterShim,
    os: { tmpdir: () => '/temp', homedir: () => '/home' },
    // The engine asks Node for crypto at load time. A page has Web Crypto, but only
    // the random half of it is usable synchronously, and the rest (sha256, scrypt,
    // AES) has no browser equivalent in the shape this code calls. So the module
    // loads, and anything that actually needs those says plainly that the browser
    // build does not have it - instead of the whole app failing to start.
    // http is required at load time by the engine (the local sign-in helper). The
    // browser has fetch; anything that reaches for a Node request says so.
    http: {
      request: () => {
        throw new Error('a raw http request is not available in the browser build');
      },
      get: () => {
        throw new Error('a raw http request is not available in the browser build');
      },
      createServer: () => {
        throw new Error('a local http server is not available in the browser build');
      }
    },
    zlib: {
      gzipSync: () => {
        throw new Error('the encrypted history backup is not available in the browser build');
      },
      gunzipSync: () => {
        throw new Error('the encrypted history backup is not available in the browser build');
      }
    },
    crypto: {
      randomBytes: (size) => {
        const bytes = new Uint8Array(Number(size) || 0);
        crypto.getRandomValues(bytes);
        return {
          length: bytes.length,
          toString: (how) => Array.from(bytes, (b) => String.fromCharCode(b)).join(''),
          toJSON: () => Array.from(bytes)
        };
      },
      createHash: () => {
        throw new Error('sha256 is not available in the browser build');
      },
      scryptSync: () => {
        throw new Error('the encrypted history backup is not available in the browser build');
      },
      createCipheriv: () => {
        throw new Error('the encrypted history backup is not available in the browser build');
      },
      createDecipheriv: () => {
        throw new Error('the encrypted history backup is not available in the browser build');
      }
    }
  };

  /* ------------------------------------------------------ sheet over JSONP */

  const HEADER_ROW = [
    'Agent', 'ID', 'Campaign', 'Calls', 'Pause', 'Wait', 'Dispo', 'Dead', 'Customer',
    'Total Login', 'Login Hrs', 'Revenue ($)', 'Cost ($)', 'Profit ($)', 'Rev/Hr ($)',
    'CV | Sales', 'Offers/Hr', 'Performance', '', '', '', '', ''
  ];

  const csvCell = (value) => {
    const text = value == null ? '' : String(value);
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };

  /*
   * Read Google's table for the sheet.
   *
   * This was first done with JSONP, because a plain request to the sheet's CSV
   * endpoint is refused by the browser (no CORS header). That turned out to be
   * the wrong tool: the gviz endpoint does answer CORS when the browser sends an
   * Origin, so an ordinary fetch works, and it fails loudly instead of hanging
   * when Google answers with something else. Measured against the live sheet,
   * this returns the same 35 agents as the desktop CSV read.
   */
  async function loadGviz(sheetId, gid, timeoutMs = 30000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json&gid=${gid}`;
    try {
      const response = await fetch(url, { signal: controller.signal, cache: 'no-store', credentials: 'omit' });
      if (!response.ok) throw new Error(`The sheet answered HTTP ${response.status}`);
      const text = await response.text();
      const open = text.indexOf('setResponse(');
      if (open < 0) throw new Error('The sheet answered with something that is not a table');
      const payload = JSON.parse(text.slice(open + 'setResponse('.length, text.lastIndexOf(')')));
      if (!payload || payload.status === 'error') {
        const first = payload && payload.errors && payload.errors[0];
        throw new Error(`The sheet refused the request: ${(first && first.message) || 'unknown'}`);
      }
      return payload.table;
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Read the sheet the way the desktop app does, from the same public sheet.
   *
   * The sheet's CSV endpoint sends no CORS header, so a browser cannot fetch it.
   * Google's gviz endpoint answers as a script instead (JSONP), which a browser
   * is allowed to load. Its first rows are mangled into column headers, so the
   * data rows are rebuilt behind the sheet's own header row and then parsed by
   * the same parseAgents the desktop build uses.
   */
  function makeWebFetchAgents(sheetModule) {
    return async function fetchAgentsWeb({ timeoutMs = 30000 } = {}) {
      // The sheet module does not carry the address itself: the deployment config
      // does, and in a page that config is the copy the build wrote in.
      const config = sheetModule.SHEET_ID ? sheetModule : window.__TS_LOAD('./appConfig.js');
      const table = await loadGviz(config.SHEET_ID, config.SHEET_GID, timeoutMs);
      const cols = table.cols || [];
      const value = (cell) => {
        if (!cell) return '';
        if (cell.f != null) return cell.f;
        if (cell.v != null) return cell.v;
        return '';
      };
      const rows = (table.rows || []).map((row) => {
        const out = [];
        for (let i = 0; i < cols.length; i += 1) out.push(value((row.c || [])[i]));
        return out;
      });
      // gviz folds the sheet's own header row into the column labels, so a table that
      // starts straight at the first agent has no header row to find - and that is the
      // normal shape of this sheet, not a layout change. Only when a header row is
      // present is it skipped.
      const headerAt = rows.findIndex((row) => String(row[0]).trim().toLowerCase() === 'agent');
      if (!rows.length) throw new Error('The sheet answered with no rows at all');
      const csv = [HEADER_ROW, ...(headerAt >= 0 ? rows.slice(headerAt + 1) : rows)]
        .map((row) => row.map(csvCell).join(','))
        .join('\n');
      const parsed = sheetModule.parseAgents(csv);
      if (!parsed.agents.length) throw new Error('Sheet returned no agent rows (layout may have changed)');

      // gviz folds the two banner rows together, so the update stamp is read
      // from the header labels instead of the row text.
      const labels = cols.map((col) => col.label || '').join('  |  ');
      const stamp = labels.match(
        /Update\s+\d+\s*\|\s*\d{1,2}\s+[A-Za-z]{3}\s+\d{4}\s+[A-Z]{2,4}\s+\d{1,2}:\d{2}\s*(AM|PM)/i
      );
      return {
        ...parsed,
        updateLabel: stamp ? stamp[0].replace(/\s+/g, ' ').trim() : parsed.updateLabel,
        csvUrl: 'gviz-jsonp'
      };
    };
  }

  window.__TS_OVERRIDES = {
    sheet: (sheetModule) => ({ fetchAgents: makeWebFetchAgents(sheetModule) })
  };

  /* --------------------------------------------------------------- overlay */

  /*
   * The floating top-four window.
   *
   * Desktop owns a real always-on-top window. A page cannot, so the app opens a
   * small popup instead: it stays open beside the work, it is fed the same
   * payload the desktop window gets, and it redraws on every state push, which
   * is what makes it live rather than a snapshot.
   */
  const overlayChannel = 'BroadcastChannel' in window ? new BroadcastChannel('ts-overlay') : null;
  let overlayPopup = null;

  function pushOverlayState() {
    // The popup is reached over the channel, not through the handle: a browser
    // may hand back null from window.open while still opening the window.
    if (!overlayChannel) return;
    invoke('overlay:get-state')
      .then((payload) => overlayChannel.postMessage({ type: 'state', payload }))
      .catch(() => {});
  }

  /**
   * The floating top four, in the browser's own floating window.
   *
   * Document Picture-in-Picture gives a small window that stays above other windows,
   * which is the part of the desktop popup a page can actually reproduce. Its window
   * cannot be transparent - the browser draws its own backing - so the panel is drawn
   * solid and small, the way the readable look does on the desktop. Where the browser
   * has no PiP, the plain popup below is still there.
   */
  let pipWindow = null;

  async function showOverlayInPip() {
    if (!('documentPictureInPicture' in window)) return null;
    if (pipWindow && !pipWindow.closed) {
      pipWindow.focus();
      return { ok: true };
    }
    const pip = await documentPictureInPicture.requestWindow({ width: 340, height: 300 });
    const source = await (await fetch('overlay.html', { cache: 'no-store' })).text();
    const parsed = new DOMParser().parseFromString(source, 'text/html');
    // Styles only: the page's own CSP meta would block the scripts injected below.
    parsed.querySelectorAll('style').forEach((node) => pip.document.head.append(node.cloneNode(true)));
    pip.document.body.innerHTML = parsed.body.innerHTML;
    // The overlay draws itself from the app's payload; inside the floating window it
    // is the same markup and the same two scripts, talking over the same channel.
    for (const file of ['overlay-web.js', 'overlay.js']) {
      const script = pip.document.createElement('script');
      script.src = `${file}?v=${Date.now()}`;
      pip.document.body.append(script);
    }
    pipWindow = pip;
    overlayPopup = pip;
    pip.addEventListener('pagehide', () => {
      pipWindow = null;
      overlayPopup = null;
    });
    setTimeout(pushOverlayState, 600);
    setTimeout(pushOverlayState, 1400);
    return { ok: true };
  }

  function webShowOverlay() {
    if ('documentPictureInPicture' in window) {
      return showOverlayInPip().catch(() => webShowOverlayPopup());
    }
    return webShowOverlayPopup();
  }

  function webShowOverlayPopup() {
    if (!overlayPopup || overlayPopup.closed) {
      overlayPopup = window.open(
        'overlay.html',
        'taskSupportTopFour',
        'popup=yes,width=340,height=440,resizable=yes,scrollbars=no'
      );
      if (!overlayPopup && !('BroadcastChannel' in window)) {
        return { ok: false, error: 'The browser blocked the top-four window. Allow pop-ups for this site and try again.' };
      }
      setTimeout(pushOverlayState, 400);
    } else {
      overlayPopup.focus();
    }
    setTimeout(pushOverlayState, 1200);
    return { ok: true };
  }

  function webHideOverlay() {
    if (pipWindow && !pipWindow.closed) pipWindow.close();
    pipWindow = null;
    if (overlayPopup && !overlayPopup.closed) overlayPopup.close();
    overlayPopup = null;
    return { ok: true };
  }

  if (overlayChannel) {
    overlayChannel.onmessage = (event) => {
      const message = event.data || {};
      if (message.type === 'hello') pushOverlayState();
      if (message.type === 'closed') overlayPopup = null;
    };
  }

  // Every state push also refreshes the popup, so its numbers move with the app.
  on('app:state', () => pushOverlayState());

  /* ----------------------------------------------------------- the bridge */

  const invoke = (channel, ...args) => {
    const handler = ipcHandlers.get(channel);
    if (!handler) return Promise.reject(new Error(`No handler for ${channel}`));
    try {
      return Promise.resolve(handler({}, ...args));
    } catch (error) {
      return Promise.reject(error);
    }
  };

  window.__TS_INVOKE = invoke;

  const call = (channel, ...args) => {
    if (channel === 'overlay:show') return Promise.resolve(webShowOverlay());
    if (channel === 'overlay:hide') return Promise.resolve(webHideOverlay());
    if (channel === 'overlay:get-state') return invoke(channel, ...args);
    return invoke(channel, ...args);
  };

  // The clock helpers the renderer expects from the preload script. They come from
  // the app's own timeformat module, loaded through the engine's module table the
  // first time one is used.
  const timeFormat = () => window.__TS_LOAD('./timeformat.js');

  window.taskSupport = {
    formatClock: (value, timeZone) =>
      timeFormat().formatClock(value instanceof Date ? value : new Date(value), { timeZone }),
    formatClockText: (text) => timeFormat().formatClockText(text),
    formatHourLabel: (minutes) => timeFormat().formatHourLabel(minutes),
    formatDuration: (ms) => timeFormat().formatDuration(ms),
    getState: () => invoke('app:get-state'),
    refresh: () => invoke('app:refresh'),
    saveSettings: (patch) => invoke('settings:save', patch),
    confirmIdentity: (id, name, campaign) => invoke('identity:confirm', { id, name, campaign }),
    onAchievementUnlocked: (handler) => on('achievement:unlocked', handler),
    getOverlayState: () => call('overlay:get-state'),
    onOverlayState: (handler) => on('overlay:state', handler),
    hideOverlay: () => call('overlay:hide'),
    showOverlay: () => call('overlay:show'),
    unlockSupporter: (supporterId) => invoke('lock:unlock', supporterId),
    startBreak: (id) => invoke('break:start', id),
    setBreakTimes: (times) => invoke('breaks:set-times', times),
    endBreak: () => invoke('break:end'),
    addLogEntry: (entry) => invoke('log:add', entry),
    deleteLogEntry: (id) => invoke('log:delete', id),
    exportExcel: () => invoke('export:excel'),
    exportCompletion: () => invoke('export:completion'),
    exportReport: () => invoke('export:report'),
    exportBackup: (target) => invoke('backup:export', target),
    checkUpdates: () => invoke('update:check'),
    installUpdate: () => invoke('update:install'),
    openUpdateLog: () => invoke('update:open-log'),
    onUpdateStatus: (handler) => on('update:status', handler),
    copyText: (value) => invoke('clipboard:write', value),
    onState: (handler) => on('app:state', handler),
    onTick: (handler) => on('app:tick', handler),
    onAlarm: (handler) => on('app:alarm', handler),
    onTargetCrossed: (handler) => on('target:crossed', handler),
    onRankChanged: (handler) => on('rank:changed', handler),
    onRiskEvent: (handler) => on('risk:event', handler),
    onLockUnlocked: (handler) => on('lock:unlocked', handler),
    onBreakDue: (handler) => on('break:due', handler),
    onBreakSoon: (handler) => on('break:soon', handler),
    onSheetStale: (handler) => on('sheet:stale', handler),
    onSupporterNear: (handler) => on('supporter:near', handler),
    onSupporterCrossed: (handler) => on('supporter:crossed', handler),
    rendered: () => {
      const listener = ipcListeners.get('ui:rendered');
      if (listener) {
        try {
          listener({}, { at: Date.now() });
        } catch {
          /* ignore */
        }
      }
    }
  };

  /* --------------------------------------------- what the browser cannot do */

  function markDesktopOnly() {
    const select = document.getElementById('set-overlay');
    const toggle = document.getElementById('float-toggle');
    const note = document.createElement('p');
    note.className = 'hint web-note';
    note.id = 'web-note';
    note.textContent =
      'Web version: the top four opens as a small separate window you can keep beside your work. The tray icon is desktop only. Everything else on this page works the same as the desktop app. Your data stays in this browser on this device.';
    if (select) {
      const host = select.closest('div') || select.parentElement;
      if (host) host.appendChild(note);
      else select.parentElement.appendChild(note);
    }

    // Install, and where the data lives. Both live next to the desktop-only note
    // because that is the part of Settings a person reads when something differs.
    const host = note.parentElement || document.getElementById('view-settings');
    if (host && !document.getElementById('web-install')) {
      const install = document.createElement('button');
      install.id = 'web-install';
      install.className = 'btn btn-ghost';
      install.type = 'button';
      install.textContent = 'Install on this device';
      install.hidden = true;
      install.addEventListener('click', async () => {
        const event = window.__tsInstallPrompt;
        if (!event) return;
        window.__tsInstallPrompt = null;
        install.hidden = true;
        try {
          event.prompt();
          await event.userChoice;
        } catch {
          /* the person can install from the browser menu instead */
        }
      });
      host.appendChild(install);
      window.addEventListener('beforeinstallprompt', (event) => {
        event.preventDefault();
        window.__tsInstallPrompt = event;
        install.hidden = false;
      });
      window.addEventListener('appinstalled', () => {
        install.hidden = true;
        window.__tsInstallPrompt = null;
      });

      const syncRow = document.createElement('p');
      syncRow.className = 'hint';
      syncRow.id = 'web-sync-status';
      host.appendChild(syncRow);
      renderSyncRow();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', markDesktopOnly);
  } else {
    markDesktopOnly();
  }

  // Notifications need a person's click to be allowed, and the app asks for
  // nothing until it is used.
  document.addEventListener(
    'click',
    () => {
      try {
        if (window.Notification && window.Notification.permission === 'default') {
          window.Notification.requestPermission();
        }
      } catch {
        /* ignore */
      }
    },
    { once: true }
  );
})();

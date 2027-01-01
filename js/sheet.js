'use strict';

/*
 * Reading the sheet from a page.
 *
 * The same tab the desktop app reads: TANIS / AGENT STATS. It is published so that
 * anyone with the link can read it as CSV, which is what makes a page able to show
 * it at all. Google answers this endpoint with the calling origin in
 * Access-Control-Allow-Origin, so the browser can read it directly - no proxy, no
 * server of ours in the middle.
 *
 * Only what the ranking needs is taken out of it: name, agent number, campaign,
 * profit and whether the sheet marks the agent as off shift. Revenue and login
 * hours are never read into the page.
 */

(function () {
  const SHEET_ID = '1MJ8kfRek257mifxmST8RZ1cEolcea6nr7QJyMK-sFhs';
  const STATS_GID = '1624212130';
  const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&gid=${STATS_GID}`;
  const TARGET = 50;

  /** One CSV row, with quotes honoured: a name can carry a comma. */
  function parseLine(line) {
    const out = [];
    let cell = '';
    let quoted = false;
    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (quoted) {
        if (ch === '"' && line[i + 1] === '"') {
          cell += '"';
          i += 1;
        } else if (ch === '"') {
          quoted = false;
        } else {
          cell += ch;
        }
        continue;
      }
      if (ch === '"') {
        quoted = true;
      } else if (ch === ',') {
        out.push(cell);
        cell = '';
      } else {
        cell += ch;
      }
    }
    out.push(cell);
    return out;
  }

  /** "$1,234.56", "-$12.00" or "($12.00)" all come back as a number. */
  function money(text) {
    const raw = String(text == null ? '' : text).trim();
    if (!raw || raw === '-' || raw === '—') return null;
    const negative = /^\(.*\)$/.test(raw) || raw.includes('-');
    const digits = raw.replace(/[^0-9.]/g, '');
    if (!digits) return null;
    const value = Number(digits);
    if (!Number.isFinite(value)) return null;
    return negative ? -value : value;
  }

  function agentsFromCsv(text) {
    const lines = String(text || '').split(/\r?\n/);
    const label = (() => {
      const first = lines[0] ? parseLine(lines[0]) : [];
      return String(first[3] || first[0] || '').trim();
    })();
    let headerAt = -1;
    for (let i = 0; i < lines.length; i += 1) {
      const cells = parseLine(lines[i]);
      if (String(cells[0] || '').trim() === 'Agent') {
        headerAt = i;
        break;
      }
    }
    if (headerAt < 0) throw new Error('the sheet has no Agent header row');
    const agents = [];
    for (let i = headerAt + 1; i < lines.length; i += 1) {
      const cells = parseLine(lines[i]);
      const id = String(cells[1] || '').trim();
      const name = String(cells[0] || '').trim();
      if (!/^\d{3,}$/.test(id)) continue;
      const profit = money(cells[13]);
      const performance = String(cells[17] || '').trim();
      agents.push({
        id,
        name: name || id,
        campaign: String(cells[2] || '').trim(),
        profit: profit == null ? 0 : profit,
        hasProfit: profit != null,
        offShift: /no shift/i.test(performance),
        performance
      });
    }
    // Ranked by profit, and an agent with no profit figure sorts last rather than
    // counting as zero: a missing number is not a zero.
    agents.sort((a, b) => {
      if (a.hasProfit !== b.hasProfit) return a.hasProfit ? -1 : 1;
      return Number(b.profit) - Number(a.profit);
    });
    return { agents, label };
  }

  async function loadAgents() {
    const res = await fetch(`${SHEET_URL}&_=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const { agents, label } = agentsFromCsv(text);
    return { agents, label, at: new Date() };
  }

  window.TanisSheet = { SHEET_URL, TARGET, loadAgents, agentsFromCsv, parseLine, money };
})();

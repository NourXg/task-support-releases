'use strict';

// The floating top-four window. It reads the same ranking as the Floor, and it
// never takes focus: it is there to be glanced at.

const api = window.taskSupport;
const rows = document.getElementById('rows');

function money(value) {
  const n = Number(value) || 0;
  return `$${n.toFixed(2)}`;
}

function row(agent, { place = '', own = false, meta = '' } = {}) {
  const node = document.createElement('div');
  node.className = `row${own ? ' own' : ''}`;
  const p = document.createElement('span');
  p.className = 'place';
  p.textContent = place;
  const who = document.createElement('span');
  who.className = 'who';
  const name = document.createElement('b');
  name.textContent = agent.name || agent.id;
  if (own) {
    const you = document.createElement('span');
    you.className = 'you';
    you.textContent = 'You';
    name.append(you);
  }
  const small = document.createElement('small');
  small.textContent = meta || `#${agent.id}`;
  who.append(name, small);
  const profit = document.createElement('span');
  profit.className = 'profit';
  profit.textContent = money(agent.profit);
  node.append(p, who, profit);
  return node;
}

function render(payload) {
  rows.textContent = '';
  const top = (payload && payload.top ? payload.top : []).slice(0, 4);
  const own = payload && payload.own;
  const ownId = own ? String(own.id) : '';
  const inside = top.some((agent) => String(agent.id) === ownId);

  if (!top.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'Waiting for the sheet…';
    rows.append(empty);
    return;
  }

  top.forEach((agent, index) => {
    rows.append(row(agent, { place: String(index + 1), own: String(agent.id) === ownId }));
  });

  if (own && !inside) {
    const sep = document.createElement('div');
    sep.className = 'sep';
    rows.append(sep);
    const place = payload.rank && payload.rank.position ? `#${own.id} · place ${payload.rank.position}` : `#${own.id}`;
    rows.append(row(own, { place: '—', own: true, meta: place }));
  }
}

document.getElementById('hide').addEventListener('click', () => api.hideOverlay());
api.onOverlayState((payload) => render(payload));
api.getOverlayState().then((payload) => render(payload)).catch(() => {});

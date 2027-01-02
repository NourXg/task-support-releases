'use strict';

// The floating top-four window. It reads the same ranking as the Floor, and it
// never takes focus: it is there to be glanced at.

const api = window.taskSupport;
const rows = document.getElementById('rows');
const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

const PODIUM = { 1: 'gold', 2: 'silver', 3: 'bronze' };

function money(value) {
  const n = Number(value) || 0;
  return `${n < 0 ? '−' : ''}$${Math.abs(n).toFixed(2)}`;
}

function reducedMotion(payload) {
  if (payload && payload.motion === 'reduced') return true;
  if (document.documentElement.dataset.motion === 'reduced') return true;
  return reduceQuery.matches;
}

/** The little crown that only first place wears. */
function crown() {
  const span = document.createElement('span');
  span.className = 'crown';
  span.setAttribute('aria-hidden', 'true');
  span.innerHTML =
    '<svg viewBox="0 0 24 16" width="15" height="10"><path d="M2 13.5h20l-1.4-9-5.1 3.4L12 1.5 8.5 7.9 3.4 4.5 2 13.5z" fill="currentColor"/></svg>';
  return span;
}

function row(agent, { place = '', own = false, meta = '', tone = '' } = {}) {
  const node = document.createElement('div');
  node.className = `row${own ? ' own' : ''}${tone ? ` tone-${tone}` : ''}`;
  node.dataset.id = String(agent.id);

  const medal = document.createElement('span');
  medal.className = `medal${tone ? ` m-${tone}` : ''}`;
  medal.textContent = place;

  const who = document.createElement('span');
  who.className = 'who';
  const name = document.createElement('b');
  const plate = document.createElement('span');
  plate.className = `name-plate${tone ? ` p-${tone}` : ''}`;
  if (tone === 'gold') plate.append(crown());
  plate.append(document.createTextNode(agent.name || agent.id));
  name.append(plate);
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
  profit.className = `profit${Number(agent.profit) < 0 ? ' down' : ''}`;
  profit.textContent = money(agent.profit);

  node.append(medal, who, profit);
  if (tone) {
    // One slow pass of light across podium rows. It never moves the text.
    const sheen = document.createElement('span');
    sheen.className = 'sheen';
    node.append(sheen);
  }
  return node;
}

/**
 * One place on the podium: the rank tag above, and the name and the money inside a
 * block whose height carries the place. The heights are the whole point - the order
 * reads before a single word is read - so they live here and not in the data.
 */
function podiumCol(agent, place, own) {
  const col = document.createElement('div');
  col.className = `col p${place}${own ? ' own' : ''}`;
  col.dataset.id = String(agent.id);

  const tag = document.createElement('div');
  tag.className = 'place';
  tag.textContent = place === 1 ? '1st' : place === 2 ? '2nd' : '3rd';

  const pedestal = document.createElement('div');
  pedestal.className = 'pedestal';

  const name = document.createElement('div');
  name.className = 'name';
  name.append(document.createTextNode(agent.name || agent.id));
  if (own) {
    const you = document.createElement('span');
    you.className = 'you';
    you.textContent = 'you';
    name.append(you);
  }

  const cash = document.createElement('div');
  cash.className = `money${Number(agent.profit) < 0 ? ' down' : ''}`;
  cash.textContent = money(agent.profit);

  pedestal.append(name, cash);
  col.append(tag, pedestal);
  return col;
}

/** Where each row sits right now, keyed by agent, so a re-render can animate the move. */
function positions() {
  const map = new Map();
  for (const node of rows.children) {
    const id = node.dataset && node.dataset.id;
    if (!id) continue;
    map.set(id, node.getBoundingClientRect().top);
  }
  return map;
}

function render(payload) {
  const before = positions();
  const reduced = reducedMotion(payload);
  document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
  document.documentElement.dataset.look = (payload && payload.look) || 'solid';
  document.documentElement.dataset.theme = (payload && payload.theme) || 'black';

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

  // The podium is the first three places, drawn second-first-third so the winner
  // stands in the middle; the fourth place and his own row sit under it as lines.
  const podium = document.createElement('div');
  podium.className = 'podium';
  [
    { agent: top[1], place: 2 },
    { agent: top[0], place: 1 },
    { agent: top[2], place: 3 }
  ].forEach(({ agent, place }) => {
    if (!agent) return;
    podium.append(podiumCol(agent, place, String(agent.id) === ownId));
  });
  rows.append(podium);

  const tail = document.createElement('div');
  tail.className = 'tail';
  if (top[3]) {
    tail.append(row(top[3], { place: '4', own: String(top[3].id) === ownId }));
  }
  if (own && !inside) {
    // His place belongs in the place column, where every other row keeps it, and the
    // number under the name is written the same way the fourth place's is.
    const position = payload.rank && payload.rank.position ? String(payload.rank.position) : '';
    tail.append(row(own, { place: position || '—', own: true }));
  }
  if (tail.children.length) rows.append(tail);

  // FLIP: a row that moved slides from where it was to where it is now, and gets
  // one gold pass. Rows that did not move are untouched, so the numbers never
  // twitch on a refresh that changed nothing.
  if (!reduced && before.size) {
    for (const node of rows.children) {
      const id = node.dataset && node.dataset.id;
      if (!id || !before.has(id)) continue;
      const delta = before.get(id) - node.getBoundingClientRect().top;
      if (Math.abs(delta) < 0.5) continue;
      node.classList.add('moved');
      node.animate(
        [{ transform: `translateY(${delta}px)` }, { transform: 'translateY(0)' }],
        { duration: 420, easing: 'cubic-bezier(.22,.8,.25,1)' }
      );
      setTimeout(() => node.classList.remove('moved'), 950);
    }
  }
}

document.getElementById('hide').addEventListener('click', () => api.hideOverlay());
api.onOverlayState((payload) => render(payload));
api.getOverlayState().then((payload) => render(payload)).catch(() => {});

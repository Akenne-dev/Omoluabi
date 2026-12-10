export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* Safe DOM builder: strings always become text nodes, never markup. */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs || {})) {
    if (val === false || val === null || val === undefined) continue;
    if (key.startsWith('on')) el.addEventListener(key.slice(2), val);
    else if (key === 'class') el.className = val;
    else if (key === 'dataset') Object.assign(el.dataset, val);
    else el.setAttribute(key, val === true ? '' : val);
  }
  el.append(...children.flat(Infinity).filter((c) => c !== null && c !== undefined && c !== false));
  return el;
}

export const icon = (name, style = 'solid') => h('i', { class: `fa-${style} ${name}`, 'aria-hidden': 'true' });

export const store = {
  get(key, fallback = null, area = localStorage) {
    try {
      const raw = area.getItem(key);
      return raw === null ? fallback : JSON.parse(raw);
    } catch { return fallback; }
  },
  set(key, value, area = localStorage) {
    try { area.setItem(key, JSON.stringify(value)); return true; }
    catch { toast('Your browser storage is full or blocked, so this was not saved.'); return false; }
  },
  remove(key, area = localStorage) {
    try { area.removeItem(key); } catch { /* storage blocked */ }
  },
};

export function toast(message, iconName = 'fa-circle-check') {
  let wrap = $('.toasts');
  if (!wrap) {
    wrap = h('div', { class: 'toasts', role: 'status', 'aria-live': 'polite' });
    document.body.append(wrap);
  }
  const item = h('div', { class: 'toast' }, icon(iconName), h('span', {}, message));
  // A toast fired from inside an open dialog must live in the top layer to be seen.
  const dialog = $('dialog[open]');
  if (dialog) dialog.append(wrap);
  else document.body.append(wrap);
  wrap.append(item);
  setTimeout(() => item.remove(), 3800);
}

export function openModal({ title, image, imageAlt = '', body = [], actions = [] }) {
  const opener = document.activeElement;
  const titleId = `m-${Date.now()}`;
  const dialog = h('dialog', { class: 'modal', 'aria-labelledby': titleId });
  const close = () => dialog.close();
  dialog.append(
    h('button', { class: 'icon-btn modal-close', type: 'button', 'aria-label': 'Close dialog', onclick: close }, icon('fa-xmark')),
    image ? h('img', { class: 'modal-hero', src: image, alt: imageAlt }) : '',
    h('div', { class: 'modal-body' }, h('h2', { id: titleId }, title), body,
      actions.length ? h('div', { class: 'modal-actions' }, actions) : null),
  );
  dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
  dialog.addEventListener('close', () => {
    const toasts = $('.toasts', dialog);
    if (toasts) document.body.append(toasts);
    dialog.remove();
    if (opener?.isConnected) opener.focus();
  });
  document.body.append(dialog);
  dialog.showModal();
  return { close, dialog };
}

export function empty(iconName, title, text, action) {
  return h('div', { class: 'empty' }, icon(iconName), h('h3', {}, title), h('p', {}, text), action);
}

const AVATARS = [['#176B50', '#fff'], ['#103F32', '#E7D3A8'], ['#A8BDA7', '#103F32'], ['#C6A66B', '#1d2421'], ['#42685A', '#fff']];
export function avatar(name = '?', size = '') {
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?';
  const [bg, fg] = AVATARS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATARS.length];
  return h('span', { class: `avatar ${size}`, style: `--av-bg:${bg};--av-fg:${fg}`, 'aria-hidden': 'true' }, initials);
}

export const img = (name) => `assets/images/${name}.jpg`;
export function photo(name, alt, attrs = {}) {
  return h('img', { src: img(name), alt, loading: 'lazy', decoding: 'async', ...attrs });
}

export const formatDate = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', opts);

export function relativeTime(ts) {
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} day${days > 1 ? 's' : ''} ago`;
  return new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export function fillSelect(select, values, allLabel) {
  const current = select.value;
  select.replaceChildren(
    ...(allLabel ? [h('option', { value: '' }, allLabel)] : []),
    ...values.map((v) => h('option', { value: v }, v)),
  );
  if (values.includes(current)) select.value = current;
}

export const matches = (query, ...fields) => {
  const q = query.trim().toLowerCase();
  return !q || fields.flat().join(' ').toLowerCase().includes(q);
};

/* A row of single-select chips. onPick receives '' for "All". */
export function chipFilter(root, values, onPick, allLabel = 'All') {
  const make = (value, label) => h('button', {
    class: 'chip', type: 'button', 'aria-pressed': value === '' ? 'true' : 'false',
    onclick: (e) => {
      $$('.chip', root).forEach((c) => c.setAttribute('aria-pressed', String(c === e.currentTarget)));
      onPick(value);
    },
  }, label);
  root.replaceChildren(make('', allLabel), ...values.map((v) => make(v, v)));
}

export const unique = (list) => [...new Set(list)].sort();

export function countLine(el, n, noun, plural = `${noun}s`) {
  el.textContent = `${n} ${n === 1 ? noun : plural}`;
}
